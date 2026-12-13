//! Freeze a turn's effective permission ceiling onto its durable row.

use anyhow::{anyhow, Result};
use rusqlite::{params, OptionalExtension};
use uuid::Uuid;

use crate::db::{now_ms, Database};
use crate::sessions::validate_permission_mode;

/// Open a durable turn and freeze the effective permission ceiling onto it.
/// The tool gate resolves a call under this value when it is narrower than the
/// session's stored mode, so a remote ceiling survives the whole turn even if
/// the session mode is later changed. `inherit` stores no override.
pub fn begin_turn_with_permission(
    db: &Database,
    session_id: &str,
    provider_id: Option<&str>,
    model_id: Option<&str>,
    permission_mode: Option<&str>,
) -> Result<String> {
    let permission_mode = permission_mode.filter(|mode| *mode != "inherit");
    if let Some(mode) = permission_mode {
        validate_permission_mode(mode)?;
    }
    let id = Uuid::new_v4().to_string();
    let inserted = db
        .conn()
        .prepare_cached(
            "INSERT INTO turns (id, session_id, provider_id, model_id, permission_mode, started_at)
             SELECT ?1, ?2, ?3, ?4, ?5, ?6
             WHERE EXISTS (SELECT 1 FROM sessions WHERE id = ?2)
               AND NOT EXISTS (
                 SELECT 1 FROM turns WHERE session_id = ?2 AND status = 'running'
               )",
        )?
        .execute(params![
            id,
            session_id,
            provider_id,
            model_id,
            permission_mode,
            now_ms()
        ])
        .map_err(|error| {
            let message = error.to_string();
            if message.contains("turns.session_id")
                || message.contains("idx_turns_one_running_session")
            {
                anyhow!("AGENT_BUSY")
            } else {
                error.into()
            }
        })?;
    if inserted == 0 {
        let session_exists: bool = db.conn().query_row(
            "SELECT EXISTS(SELECT 1 FROM sessions WHERE id = ?1)",
            params![session_id],
            |row| row.get(0),
        )?;
        if !session_exists {
            return Err(anyhow!("session not found: {session_id}"));
        }
        return Err(anyhow!("AGENT_BUSY"));
    }
    Ok(id)
}

/// The ceiling frozen onto a turn, if one was recorded.
pub fn turn_permission_mode(db: &Database, turn_id: &str) -> Result<Option<String>> {
    Ok(db
        .conn()
        .prepare_cached("SELECT permission_mode FROM turns WHERE id = ?1")?
        .query_row(params![turn_id], |row| row.get(0))
        .optional()?
        .flatten())
}
