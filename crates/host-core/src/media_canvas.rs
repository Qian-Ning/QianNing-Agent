//! Media canvas persistence.
//!
//! Canvas documents are opaque to the host except for their envelope: the
//! shared TypeScript model owns node/edge semantics, while the host owns row
//! identity, optimistic revision checks, and timestamps. The document never
//! contains image or video bytes; it only references media-library entries.

use anyhow::{anyhow, Context, Result};
use rusqlite::{params, Connection, OptionalExtension};
use serde_json::{json, Value};
use uuid::Uuid;

use crate::db::{ms_to_ts, now_ms};

pub const MAX_CANVAS_TITLE_CHARS: usize = 200;
const MAX_CANVAS_NODES: usize = 500;
const MAX_CANVAS_EDGES: usize = 1000;
const DOCUMENT_SCHEMA_VERSION: u64 = 1;

#[derive(Debug)]
pub enum SaveCanvasOutcome {
    Saved(Value),
    Conflict(Value),
}

fn clean_title(title: &str) -> Result<String> {
    let title = title.trim();
    if title.is_empty() || title.chars().count() > MAX_CANVAS_TITLE_CHARS {
        return Err(anyhow!(
            "canvas title must be 1..={MAX_CANVAS_TITLE_CHARS} characters"
        ));
    }
    Ok(title.to_string())
}

fn validate_document(value: &Value, id: &str) -> Result<String> {
    let object = value
        .as_object()
        .ok_or_else(|| anyhow!("MEDIA_CANVAS_INVALID: document must be an object"))?;
    if object.get("schemaVersion").and_then(Value::as_u64) != Some(DOCUMENT_SCHEMA_VERSION) {
        return Err(anyhow!("MEDIA_CANVAS_INVALID: unsupported schemaVersion"));
    }
    if object.get("id").and_then(Value::as_str) != Some(id) {
        return Err(anyhow!("MEDIA_CANVAS_INVALID: document id mismatch"));
    }
    let title = object
        .get("title")
        .and_then(Value::as_str)
        .ok_or_else(|| anyhow!("MEDIA_CANVAS_INVALID: title is required"))?;
    let title = clean_title(title)?;
    let nodes = object
        .get("nodes")
        .and_then(Value::as_array)
        .ok_or_else(|| anyhow!("MEDIA_CANVAS_INVALID: nodes must be an array"))?;
    let edges = object
        .get("edges")
        .and_then(Value::as_array)
        .ok_or_else(|| anyhow!("MEDIA_CANVAS_INVALID: edges must be an array"))?;
    if nodes.len() > MAX_CANVAS_NODES || edges.len() > MAX_CANVAS_EDGES {
        return Err(anyhow!("MEDIA_CANVAS_LIMIT: document is too large"));
    }
    for field in ["createdAt", "updatedAt"] {
        if !object.get(field).is_some_and(Value::is_string) {
            return Err(anyhow!("MEDIA_CANVAS_INVALID: {field} is required"));
        }
    }
    Ok(title)
}

fn parse_document(raw: &str, id: &str) -> Result<Value> {
    let value: Value =
        serde_json::from_str(raw).with_context(|| format!("parse media canvas document {id}"))?;
    Ok(value)
}

pub fn list_canvases(conn: &Connection) -> Result<Vec<Value>> {
    let mut statement = conn.prepare(
        "SELECT id, title, document_json, revision, created_at, updated_at
           FROM media_canvases
          ORDER BY updated_at DESC, id ASC",
    )?;
    let rows = statement.query_map([], |row| {
        Ok((
            row.get::<_, String>(0)?,
            row.get::<_, String>(1)?,
            row.get::<_, String>(2)?,
            row.get::<_, i64>(3)?,
            row.get::<_, i64>(4)?,
            row.get::<_, i64>(5)?,
        ))
    })?;
    let mut canvases = Vec::new();
    for row in rows {
        let (id, title, raw, revision, created_at, updated_at) = row?;
        let document = parse_document(&raw, &id)?;
        let node_count = document
            .get("nodes")
            .and_then(Value::as_array)
            .map_or(0, Vec::len);
        canvases.push(json!({
            "id": id,
            "title": title,
            "nodeCount": node_count,
            "createdAt": ms_to_ts(created_at),
            "updatedAt": ms_to_ts(updated_at),
            "revision": revision,
        }));
    }
    Ok(canvases)
}

pub fn get_canvas(conn: &Connection, id: &str) -> Result<Option<Value>> {
    let raw: Option<String> = conn
        .query_row(
            "SELECT document_json FROM media_canvases WHERE id = ?1",
            params![id],
            |row| row.get(0),
        )
        .optional()?;
    match raw {
        Some(raw) => Ok(Some(parse_document(&raw, id)?)),
        None => Ok(None),
    }
}

pub fn create_canvas(conn: &Connection, title: &str) -> Result<Value> {
    let title = clean_title(title)?;
    let id = Uuid::new_v4().to_string();
    let timestamp = now_ms();
    let stamp = ms_to_ts(timestamp);
    let document = json!({
        "schemaVersion": DOCUMENT_SCHEMA_VERSION,
        "id": id,
        "title": title,
        "viewport": { "x": 0, "y": 0, "k": 1 },
        "nodes": [],
        "edges": [],
        "createdAt": stamp,
        "updatedAt": stamp,
        "revision": 0,
    });
    conn.execute(
        "INSERT INTO media_canvases (id, title, document_json, revision, created_at, updated_at)
         VALUES (?1, ?2, ?3, 0, ?4, ?4)",
        params![id, title, document.to_string(), timestamp],
    )?;
    Ok(document)
}

fn fetch_revision(conn: &Connection, id: &str) -> Result<Option<(String, i64)>> {
    Ok(conn
        .query_row(
            "SELECT document_json, revision FROM media_canvases WHERE id = ?1",
            params![id],
            |row| Ok((row.get::<_, String>(0)?, row.get::<_, i64>(1)?)),
        )
        .optional()?)
}

fn write_canvas(
    conn: &Connection,
    id: &str,
    base_revision: i64,
    title: &str,
    document: &Value,
) -> Result<bool> {
    let timestamp = now_ms();
    let changed = conn.execute(
        "UPDATE media_canvases
            SET title = ?1, document_json = ?2, revision = ?3, updated_at = ?4
          WHERE id = ?5 AND revision = ?6",
        params![
            title,
            document.to_string(),
            base_revision + 1,
            timestamp,
            id,
            base_revision
        ],
    )?;
    Ok(changed == 1)
}

pub fn save_canvas(
    conn: &Connection,
    id: &str,
    base_revision: i64,
    document: &Value,
) -> Result<SaveCanvasOutcome> {
    if base_revision < 0 {
        return Err(anyhow!("MEDIA_CANVAS_INVALID: baseRevision must be >= 0"));
    }
    let Some((raw, current_revision)) = fetch_revision(conn, id)? else {
        return Err(anyhow!("MEDIA_CANVAS_NOT_FOUND"));
    };
    let current = parse_document(&raw, id)?;
    if base_revision != current_revision {
        return Ok(SaveCanvasOutcome::Conflict(current));
    }
    let title = validate_document(document, id)?;
    let mut next = document.clone();
    next["title"] = json!(title);
    next["updatedAt"] = json!(ms_to_ts(now_ms()));
    next["revision"] = json!(current_revision + 1);
    if write_canvas(conn, id, base_revision, &title, &next)? {
        return Ok(SaveCanvasOutcome::Saved(next));
    }
    let Some((raw, _)) = fetch_revision(conn, id)? else {
        return Err(anyhow!("MEDIA_CANVAS_NOT_FOUND"));
    };
    Ok(SaveCanvasOutcome::Conflict(parse_document(&raw, id)?))
}

pub fn rename_canvas(conn: &Connection, id: &str, title: &str) -> Result<Value> {
    let title = clean_title(title)?;
    let Some((raw, revision)) = fetch_revision(conn, id)? else {
        return Err(anyhow!("MEDIA_CANVAS_NOT_FOUND"));
    };
    let mut document = parse_document(&raw, id)?;
    document["title"] = json!(title);
    document["updatedAt"] = json!(ms_to_ts(now_ms()));
    document["revision"] = json!(revision + 1);
    if !write_canvas(conn, id, revision, &title, &document)? {
        return Err(anyhow!("MEDIA_CANVAS_CONFLICT"));
    }
    Ok(document)
}

pub fn delete_canvas(conn: &Connection, id: &str) -> Result<()> {
    let deleted = conn.execute("DELETE FROM media_canvases WHERE id = ?1", params![id])?;
    if deleted == 0 {
        return Err(anyhow!("MEDIA_CANVAS_NOT_FOUND"));
    }
    Ok(())
}

#[cfg(test)]
#[path = "media_canvas_tests.rs"]
mod tests;
