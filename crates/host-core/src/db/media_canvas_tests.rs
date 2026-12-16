//! Upgrade test for schema v31's media canvas table.

use super::*;

#[test]
fn v30_database_migrates_and_adds_the_media_canvas_table() {
    let dir = tempfile::tempdir().unwrap();
    let path = dir.path().join("pi.sqlite");
    {
        let db = Database::open(&path).unwrap();
        db.conn()
            .execute_batch("DROP TABLE media_canvases;")
            .unwrap();
        db.conn().pragma_update(None, "user_version", 30).unwrap();
    }

    let db = Database::open(&path).unwrap();
    assert_eq!(schema_version(db.conn()), SCHEMA_VERSION);
    assert!(
        migration_backup_path(&path, 30).exists(),
        "the upgrade leaves a backup"
    );
    let exists: bool = db
        .conn()
        .query_row(
            "SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'media_canvases')",
            [],
            |row| row.get(0),
        )
        .unwrap();
    assert!(exists, "the canvas table is created");
    db.conn()
        .execute(
            "INSERT INTO media_canvases (id, title, document_json, revision, created_at, updated_at)
             VALUES ('c1', 'old', '{}', 0, 1, 1)",
            [],
        )
        .unwrap();
    let count: i64 = db
        .conn()
        .query_row("SELECT COUNT(*) FROM media_canvases", [], |row| row.get(0))
        .unwrap();
    assert_eq!(count, 1, "existing rows survive the migration");
}
