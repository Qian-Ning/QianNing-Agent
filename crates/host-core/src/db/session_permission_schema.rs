//! Schema v30: the permission ceiling frozen onto a turn.

use std::path::Path;

use anyhow::{Context, Result};
use rusqlite::Connection;

use super::create_migration_backup;

pub(crate) fn migrate_v29_to_v30_tx(tx: &rusqlite::Transaction<'_>) -> Result<()> {
    let has_column: bool = tx.query_row(
        "SELECT EXISTS(SELECT 1 FROM pragma_table_info('turns') WHERE name = 'permission_mode')",
        [],
        |row| row.get(0),
    )?;
    if !has_column {
        tx.execute_batch(
            "ALTER TABLE turns ADD COLUMN permission_mode TEXT
                CHECK (permission_mode IS NULL OR permission_mode IN ('ask', 'accept-edits', 'auto'));",
        )?;
    }
    tx.pragma_update(None, "user_version", 30i64)?;
    Ok(())
}

pub(crate) fn migrate_v29_to_v30(conn: &Connection, path: &Path) -> Result<()> {
    let backup = create_migration_backup(conn, path, 29)?;
    let tx = conn.unchecked_transaction()?;
    migrate_v29_to_v30_tx(&tx)?;
    tx.commit().with_context(|| {
        format!(
            "commit schema v29 to v30 migration; backup {} remains",
            backup.display()
        )
    })?;
    Ok(())
}
