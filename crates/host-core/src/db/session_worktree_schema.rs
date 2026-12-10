//! Schema v28: per-conversation worktree metadata (ADR 0353); v29: the Codex
//! thread bound to a first-class session (ADR 0354).
//!
//! The migrations live beside the schema they describe; `migrations.rs` keeps
//! only the dispatch order and re-exports these version steps.

use std::path::Path;

use anyhow::{Context, Result};
use rusqlite::Connection;

use super::create_migration_backup;

pub(crate) fn migrate_v27_to_v28_tx(tx: &rusqlite::Transaction<'_>) -> Result<()> {
    let has_table: bool = tx.query_row(
        "SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'session_worktrees')",
        [],
        |row| row.get(0),
    )?;
    if !has_table {
        tx.execute_batch(
            "CREATE TABLE session_worktrees (
                session_id  TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,
                root        TEXT NOT NULL,
                path        TEXT NOT NULL,
                branch      TEXT NOT NULL,
                base_branch TEXT NOT NULL,
                base_commit TEXT NOT NULL,
                state       TEXT NOT NULL DEFAULT 'active',
                created_at  INTEGER NOT NULL,
                merged_at   INTEGER
            );
            CREATE INDEX idx_session_worktrees_path ON session_worktrees(path);",
        )?;
    }
    tx.pragma_update(None, "user_version", 28i64)?;
    Ok(())
}

pub(crate) fn migrate_v27_to_v28(conn: &Connection, path: &Path) -> Result<()> {
    let backup = create_migration_backup(conn, path, 27)?;
    let tx = conn.unchecked_transaction()?;
    migrate_v27_to_v28_tx(&tx)?;
    tx.commit().with_context(|| {
        format!(
            "commit schema v27 to v28 migration; backup {} remains",
            backup.display()
        )
    })?;
    Ok(())
}

pub(crate) fn migrate_v28_to_v29_tx(tx: &rusqlite::Transaction<'_>) -> Result<()> {
    let has_table: bool = tx.query_row(
        "SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'session_codex_threads')",
        [],
        |row| row.get(0),
    )?;
    if !has_table {
        tx.execute_batch(
            "CREATE TABLE session_codex_threads (
                session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,
                thread_id  TEXT NOT NULL,
                created_at INTEGER NOT NULL,
                updated_at INTEGER NOT NULL
            );",
        )?;
    }
    tx.pragma_update(None, "user_version", 29i64)?;
    Ok(())
}

pub(crate) fn migrate_v28_to_v29(conn: &Connection, path: &Path) -> Result<()> {
    let backup = create_migration_backup(conn, path, 28)?;
    let tx = conn.unchecked_transaction()?;
    migrate_v28_to_v29_tx(&tx)?;
    tx.commit().with_context(|| {
        format!(
            "commit schema v28 to v29 migration; backup {} remains",
            backup.display()
        )
    })?;
    Ok(())
}
