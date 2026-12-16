//! Schema v31: media canvas documents.
//!
//! A canvas is a small JSON document that references media-library outputs by
//! id/path/url. Keeping the document in one text column avoids a second asset
//! store and makes canvas load/save a single-row operation. The table is
//! idempotent so an interrupted upgrade can retry safely.

use std::path::Path;

use anyhow::{Context, Result};
use rusqlite::{Connection, Transaction};

use super::create_migration_backup;

pub(crate) const SCHEMA: &str = r#"
CREATE TABLE IF NOT EXISTS media_canvases (
  id            TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  document_json TEXT NOT NULL,
  revision      INTEGER NOT NULL DEFAULT 0 CHECK (revision >= 0),
  created_at    INTEGER NOT NULL,
  updated_at    INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_media_canvases_updated
  ON media_canvases(updated_at DESC);
"#;

pub(crate) fn migrate_v30_to_v31_tx(tx: &Transaction<'_>) -> Result<()> {
    tx.execute_batch(SCHEMA)?;
    tx.pragma_update(None, "user_version", 31i64)?;
    Ok(())
}

pub(crate) fn migrate_v30_to_v31(conn: &Connection, path: &Path) -> Result<()> {
    let backup = create_migration_backup(conn, path, 30)?;
    let tx = conn.unchecked_transaction()?;
    migrate_v30_to_v31_tx(&tx)?;
    tx.commit().with_context(|| {
        format!(
            "commit schema v30 to v31 migration; backup {} remains",
            backup.display()
        )
    })?;
    Ok(())
}
