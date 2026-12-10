//! Upgrade test for schema v29's Codex thread table.

use super::*;

#[test]
fn v29_database_migrates_and_adds_the_codex_thread_table() {
    let dir = tempfile::tempdir().unwrap();
    let path = dir.path().join("pi.sqlite");
    let existing_id = "session-before-v29";
    {
        let db = Database::open(&path).unwrap();
        db.conn()
            .execute(
                "INSERT INTO sessions (id, title, created_at, updated_at) VALUES (?1, 'older', 1, 1)",
                [existing_id],
            )
            .unwrap();
        db.conn()
            .execute_batch("DROP TABLE IF EXISTS session_codex_threads;")
            .unwrap();
        db.conn().pragma_update(None, "user_version", 28).unwrap();
    }

    let db = Database::open(&path).unwrap();
    assert_eq!(schema_version(db.conn()), SCHEMA_VERSION);
    assert!(
        migration_backup_path(&path, 28).exists(),
        "the upgrade leaves a backup"
    );
    let has_table: bool = db
        .conn()
        .query_row(
            "SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'session_codex_threads')",
            [],
            |row| row.get(0),
        )
        .unwrap();
    assert!(has_table, "the thread table is created");
    let sessions: i64 = db
        .conn()
        .query_row("SELECT COUNT(*) FROM sessions", [], |row| row.get(0))
        .unwrap();
    assert_eq!(sessions, 1, "existing rows are untouched");
}
