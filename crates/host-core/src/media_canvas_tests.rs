use super::*;
use crate::db::Database;
use serde_json::json;

fn open_db() -> (tempfile::TempDir, Database) {
    let dir = tempfile::tempdir().unwrap();
    let db = Database::open(&dir.path().join("pi.sqlite")).unwrap();
    (dir, db)
}

#[test]
fn canvas_crud_preserves_revisions_and_conflicts() {
    let (_dir, db) = open_db();
    let created = create_canvas(db.conn(), "  Night studies  ").unwrap();
    assert_eq!(created["title"], "Night studies");
    assert_eq!(created["revision"], 0);
    let id = created["id"].as_str().unwrap().to_string();

    let list = list_canvases(db.conn()).unwrap();
    assert_eq!(list.len(), 1);
    assert_eq!(list[0]["nodeCount"], 0);

    let mut document = created.clone();
    document["nodes"] = json!([{
        "id": "node-1",
        "type": "image",
        "x": 0,
        "y": 0,
        "width": 320,
        "height": 320,
        "prompt": "a quiet room",
        "params": {},
        "outputs": [],
        "status": "draft",
        "createdAt": "2026-12-15T00:00:00.000Z",
        "updatedAt": "2026-12-15T00:00:00.000Z"
    }]);
    let saved = match save_canvas(db.conn(), &id, 0, &document).unwrap() {
        SaveCanvasOutcome::Saved(value) => value,
        SaveCanvasOutcome::Conflict(_) => panic!("first save must win"),
    };
    assert_eq!(saved["revision"], 1);
    assert_eq!(saved["nodes"][0]["id"], "node-1");

    let stale = match save_canvas(db.conn(), &id, 0, &document).unwrap() {
        SaveCanvasOutcome::Conflict(value) => value,
        SaveCanvasOutcome::Saved(_) => panic!("stale revision must conflict"),
    };
    assert_eq!(stale["revision"], 1);

    let renamed = rename_canvas(db.conn(), &id, "Renamed").unwrap();
    assert_eq!(renamed["title"], "Renamed");
    assert_eq!(renamed["revision"], 2);
    assert_eq!(get_canvas(db.conn(), &id).unwrap().unwrap()["revision"], 2);

    delete_canvas(db.conn(), &id).unwrap();
    assert!(get_canvas(db.conn(), &id).unwrap().is_none());
    assert!(delete_canvas(db.conn(), &id).is_err());
}

#[test]
fn canvas_save_rejects_a_mismatched_or_unsupported_document() {
    let (_dir, db) = open_db();
    let created = create_canvas(db.conn(), "Draft").unwrap();
    let id = created["id"].as_str().unwrap();
    let mut wrong_id = created.clone();
    wrong_id["id"] = json!("someone-else");
    assert!(matches!(
        save_canvas(db.conn(), id, 0, &wrong_id),
        Err(error) if error.to_string().contains("MEDIA_CANVAS_INVALID")
    ));

    let mut future = created.clone();
    future["schemaVersion"] = json!(99);
    assert!(save_canvas(db.conn(), id, 0, &future).is_err());
    assert_eq!(get_canvas(db.conn(), id).unwrap().unwrap()["revision"], 0);
}

#[test]
fn canvas_create_validates_the_title() {
    let (_dir, db) = open_db();
    assert!(create_canvas(db.conn(), "   ").is_err());
    assert!(create_canvas(db.conn(), &"x".repeat(MAX_CANVAS_TITLE_CHARS + 1)).is_err());
    assert!(create_canvas(db.conn(), &"画".repeat(MAX_CANVAS_TITLE_CHARS)).is_ok());
}
