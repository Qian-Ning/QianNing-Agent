//! Schema v27: session-scoped tool grants.
//!
//! Separated from `migrations.rs` to keep that dispatcher within its
//! architecture budget; the migration is unchanged.

use std::path::Path;

use anyhow::{Context, Result};
use rusqlite::Connection;

use super::create_migration_backup;

pub(crate) fn migrate_v26_to_v27_tx(tx: &rusqlite::Transaction<'_>) -> Result<()> {
    let has_table: bool = tx.query_row(
        "SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'session_grants')",
        [],
        |row| row.get(0),
    )?;
    if !has_table {
        tx.execute_batch(
            "CREATE TABLE session_grants (
                session_id  TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
                tool_name   TEXT NOT NULL,
                origin      TEXT NOT NULL DEFAULT 'user',
                granted_at  INTEGER NOT NULL,
                PRIMARY KEY (session_id, tool_name)
            );",
        )?;
    }
    tx.pragma_update(None, "user_version", 27i64)?;
    Ok(())
}

pub(crate) fn migrate_v26_to_v27(conn: &Connection, path: &Path) -> Result<()> {
    let backup = create_migration_backup(conn, path, 26)?;
    let tx = conn.unchecked_transaction()?;
    migrate_v26_to_v27_tx(&tx)?;
    tx.commit().with_context(|| {
        format!(
            "commit schema v26 to v27 migration; backup {} remains",
            backup.display()
        )
    })?;
    Ok(())
}
