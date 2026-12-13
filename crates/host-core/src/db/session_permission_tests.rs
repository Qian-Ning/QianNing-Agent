//! Upgrade test for schema v30's per-turn permission ceiling.

use super::*;
use crate::sessions;

#[test]
fn v30_database_migrates_and_adds_the_turn_permission_column() {
    let dir = tempfile::tempdir().unwrap();
    let path = dir.path().join("pi.sqlite");
    let existing_id = "session-before-v30";
    let turn_id;
    {
        let db = Database::open(&path).unwrap();
        db.conn()
            .execute(
                "INSERT INTO sessions (id, title, created_at, updated_at) VALUES (?1, 'older', 1, 1)",
                [existing_id],
            )
            .unwrap();
        turn_id = sessions::begin_turn(&db, existing_id, None, None).unwrap();
        db.conn()
            .execute_batch("ALTER TABLE turns DROP COLUMN permission_mode;")
            .unwrap();
        db.conn().pragma_update(None, "user_version", 29).unwrap();
    }

    let db = Database::open(&path).unwrap();
    assert_eq!(schema_version(db.conn()), SCHEMA_VERSION);
    assert!(
        migration_backup_path(&path, 29).exists(),
        "the upgrade leaves a backup"
    );
    let has_column: bool = db
        .conn()
        .query_row(
            "SELECT EXISTS(SELECT 1 FROM pragma_table_info('turns') WHERE name = 'permission_mode')",
            [],
            |row| row.get(0),
        )
        .unwrap();
    assert!(has_column, "the ceiling column is created");
    let existing: Option<String> = db
        .conn()
        .query_row(
            "SELECT permission_mode FROM turns WHERE id = ?1",
            [&turn_id],
            |row| row.get(0),
        )
        .unwrap();
    assert_eq!(existing, None, "an older running turn keeps no ceiling");
}
