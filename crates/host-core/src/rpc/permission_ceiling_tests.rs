//! Tool-gate enforcement of the per-turn permission ceiling.

use super::*;

#[tokio::test]
async fn turn_permission_ceiling_narrows_an_auto_session() {
    let data_dir = tempfile::tempdir().unwrap();
    let project = data_dir.path().join("project");
    fs::create_dir_all(&project).unwrap();
    let mut app_state = AppState::open(data_dir.path()).unwrap();
    app_state.handshook = true;
    let session = sessions::create_session(
        &app_state.db,
        Some("Turn ceiling".into()),
        Some("agent".into()),
        None,
        None,
        Some(project.to_string_lossy().into_owned()),
    )
    .unwrap();
    sessions::configure_session_with_thinking(
        &app_state.db,
        &session.id,
        "agent",
        None,
        None,
        None,
        Some("auto"),
    )
    .unwrap();
    let turn =
        sessions::begin_turn_with_permission(&app_state.db, &session.id, None, None, Some("ask"))
            .unwrap();
    let state = Arc::new(Mutex::new(app_state));
    let session_id = session.id.clone();
    let (notify_tx, mut notify_rx) = mpsc::unbounded_channel();
    let pending_state = state.clone();
    let pending = tokio::spawn(async move {
        handle_request(
            pending_state,
            "tools.execute",
            json!({
                "sessionId": session_id,
                "turnId": turn,
                "toolCallId": "ceiling-write",
                "toolName": "Write",
                "args": { "path": "ceiling.txt", "content": "narrowed" },
                "mode": "agent"
            }),
            notify_tx,
        )
        .await
    });
    let notification = notify_rx.recv().await.unwrap();
    let notification: Value = serde_json::from_str(&notification).unwrap();
    assert_eq!(notification["method"], "permissions.request");
    assert_eq!(
        notification["params"]["reason"],
        "Modifies files in your workspace"
    );
    let request_id = notification["params"]["requestId"].as_str().unwrap();
    handle_request(
        state.clone(),
        "permissions.resolve",
        json!({ "requestId": request_id, "decision": "allow-once" }),
        mpsc::unbounded_channel().0,
    )
    .await
    .unwrap();
    let allowed = pending.await.unwrap().unwrap();
    assert_eq!(allowed["ok"], true);
}
