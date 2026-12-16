use anyhow::Error;
use serde_json::{json, Value};
use std::sync::Arc;
use tokio::sync::Mutex;

use super::{rpc_err, AppState, JsonRpcError};
use crate::media_canvas::{
    create_canvas, delete_canvas, get_canvas, list_canvases, rename_canvas, save_canvas,
    SaveCanvasOutcome,
};

fn string_param(params: &Value, key: &str) -> Result<String, JsonRpcError> {
    params
        .get(key)
        .and_then(Value::as_str)
        .map(str::to_string)
        .ok_or_else(|| rpc_err(1005, format!("{key} is required"), "INVALID_PARAMS"))
}

fn canvas_err(error: Error) -> JsonRpcError {
    let message = error.to_string();
    if message.starts_with("MEDIA_CANVAS_NOT_FOUND") {
        return rpc_err(1007, message, "NOT_FOUND");
    }
    if message.starts_with("MEDIA_CANVAS_CONFLICT") {
        return rpc_err(1008, message, "CONFLICT");
    }
    if message.starts_with("MEDIA_CANVAS_") || message.contains("canvas title") {
        return rpc_err(1001, message, "INVALID_ARGUMENT");
    }
    rpc_err(1000, message, "INTERNAL")
}

/// Handles the `mediaCanvas*` family.
pub(super) async fn handle(
    state: &Arc<Mutex<AppState>>,
    method: &str,
    params: Value,
) -> Result<Value, JsonRpcError> {
    match method {
        "mediaCanvas.list" => {
            let st = state.lock().await;
            let canvases = list_canvases(st.db.conn()).map_err(canvas_err)?;
            Ok(json!({ "canvases": canvases }))
        }
        "mediaCanvas.create" => {
            let title = string_param(&params, "title")?;
            let st = state.lock().await;
            let canvas = create_canvas(st.db.conn(), &title).map_err(canvas_err)?;
            Ok(json!({ "canvas": canvas }))
        }
        "mediaCanvas.get" => {
            let id = string_param(&params, "id")?;
            let st = state.lock().await;
            let canvas = get_canvas(st.db.conn(), &id).map_err(canvas_err)?;
            Ok(json!({ "canvas": canvas }))
        }
        "mediaCanvas.save" => {
            let id = string_param(&params, "id")?;
            let base_revision = params
                .get("baseRevision")
                .and_then(Value::as_i64)
                .ok_or_else(|| rpc_err(1005, "baseRevision is required", "INVALID_PARAMS"))?;
            let document = params
                .get("document")
                .ok_or_else(|| rpc_err(1005, "document is required", "INVALID_PARAMS"))?;
            let st = state.lock().await;
            match save_canvas(st.db.conn(), &id, base_revision, document).map_err(canvas_err)? {
                SaveCanvasOutcome::Saved(canvas) => Ok(json!({ "canvas": canvas })),
                SaveCanvasOutcome::Conflict(canvas) => {
                    Ok(json!({ "canvas": canvas, "conflict": true }))
                }
            }
        }
        "mediaCanvas.rename" => {
            let id = string_param(&params, "id")?;
            let title = string_param(&params, "title")?;
            let st = state.lock().await;
            let canvas = rename_canvas(st.db.conn(), &id, &title).map_err(canvas_err)?;
            Ok(json!({ "canvas": canvas }))
        }
        "mediaCanvas.delete" => {
            let id = string_param(&params, "id")?;
            let st = state.lock().await;
            delete_canvas(st.db.conn(), &id).map_err(canvas_err)?;
            Ok(json!({ "ok": true }))
        }
        _ => Err(rpc_err(
            1004,
            format!("unknown media canvas method: {method}"),
            "METHOD_NOT_FOUND",
        )),
    }
}

#[cfg(test)]
mod tests {
    use super::super::handle_request;
    use super::*;
    use crate::state::AppState;
    use std::sync::Arc;
    use tokio::sync::{mpsc, Mutex};

    #[tokio::test]
    async fn media_canvas_methods_reach_the_canvas_layer() {
        let dir = tempfile::tempdir().unwrap();
        let mut app_state = AppState::open(dir.path()).unwrap();
        app_state.handshook = true;
        let state = Arc::new(Mutex::new(app_state));
        let (tx, _rx) = mpsc::unbounded_channel();

        let created = handle_request(
            state.clone(),
            "mediaCanvas.create",
            json!({ "title": "Board" }),
            tx.clone(),
        )
        .await
        .unwrap();
        assert_eq!(created["canvas"]["title"], "Board");
        let id = created["canvas"]["id"].as_str().unwrap();

        let list = handle_request(state.clone(), "mediaCanvas.list", json!({}), tx.clone())
            .await
            .unwrap();
        assert_eq!(list["canvases"][0]["id"], id);
        assert_eq!(list["canvases"][0]["nodeCount"], 0);

        let missing = handle_request(
            state.clone(),
            "mediaCanvas.get",
            json!({ "id": "missing-canvas" }),
            tx.clone(),
        )
        .await
        .unwrap();
        assert!(missing["canvas"].is_null());

        let deleted = handle_request(state.clone(), "mediaCanvas.delete", json!({ "id": id }), tx)
            .await
            .unwrap();
        assert_eq!(deleted["ok"], true);
    }
}
