//! Upgrade test for schema v28's per-conversation worktree metadata.

use super::*;

/// v28 adds the per-conversation worktree metadata table (ADR 0353). The
/// upgrade must create it without touching existing sessions.
#[test]
fn v28_database_migrates_and_adds_the_session_worktrees_table() {
    let dir = tempfile::tempdir().unwrap();
    let path = dir.path().join("pi.sqlite");
    let existing_id = "session-before-v28";
    {
        let db = Database::open(&path).unwrap();
        db.conn()
            .execute(
                "INSERT INTO sessions (id, title, created_at, updated_at) VALUES (?1, 'older', 1, 1)",
                [existing_id],
            )
            .unwrap();
        // Force the pre-v28 shape the way a shipped v27 database looks.
        db.conn()
            .execute_batch("DROP TABLE IF EXISTS session_worktrees;")
            .unwrap();
        db.conn().pragma_update(None, "user_version", 27).unwrap();
    }

    let db = Database::open(&path).unwrap();
    assert_eq!(schema_version(db.conn()), SCHEMA_VERSION);
    assert!(
        migration_backup_path(&path, 27).exists(),
        "the upgrade leaves a backup"
    );

    let has_table: bool = db
        .conn()
        .query_row(
            "SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'session_worktrees')",
            [],
            |row| row.get(0),
        )
        .unwrap();
    assert!(has_table, "the table is created");

    let sessions: i64 = db
        .conn()
        .query_row("SELECT COUNT(*) FROM sessions", [], |row| row.get(0))
        .unwrap();
    assert_eq!(sessions, 1, "existing rows are untouched");
}

/// v27 adds the table that keeps session-scoped tool grants across restarts.
/// The upgrade must create it without touching anything already stored.
#[test]
fn v27_database_migrates_and_adds_the_session_grants_table() {
    let dir = tempfile::tempdir().unwrap();
    let path = dir.path().join("pi.sqlite");
    let existing_id = "session-before-v27";
    {
        let db = Database::open(&path).unwrap();
        db.conn()
            .execute(
                "INSERT INTO sessions (id, title, created_at, updated_at) VALUES (?1, 'older', 1, 1)",
                [existing_id],
            )
            .unwrap();
        // Force the pre-v27 shape the way a shipped v26 database looks.
        db.conn()
            .execute_batch("DROP TABLE IF EXISTS session_grants;")
            .unwrap();
        db.conn().pragma_update(None, "user_version", 26).unwrap();
    }

    let db = Database::open(&path).unwrap();
    assert_eq!(schema_version(db.conn()), SCHEMA_VERSION);
    assert!(
        migration_backup_path(&path, 26).exists(),
        "the upgrade leaves a backup"
    );

    let has_table: bool = db
        .conn()
        .query_row(
            "SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'session_grants')",
            [],
            |row| row.get(0),
        )
        .unwrap();
    assert!(has_table, "the table is created");

    let sessions: i64 = db
        .conn()
        .query_row("SELECT COUNT(*) FROM sessions", [], |row| row.get(0))
        .unwrap();
    assert_eq!(sessions, 1, "existing rows are untouched");
}
