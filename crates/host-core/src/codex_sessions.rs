//! First-class external Codex sessions (ADR 0354).
//!
//! The session row and transcript stay in the normal host tables/files. This
//! module owns only the runtime marker on the session and the opaque Codex
//! thread id, plus the write of one completed external turn.

use anyhow::{anyhow, Result};
use rusqlite::{params, OptionalExtension};
use uuid::Uuid;

use crate::db::{ms_to_ts, now_ms, Database};
use crate::sessions::{append_message, get_session, MessageUsage, SessionDetail, UiMessage};

pub const EXTERNAL_SOURCES: &[&str] = &["codex", "claude-code", "opencode"];

/// Mark a session as driven by an external runtime. Omitting the source keeps
/// the normal desktop/Pi path.
pub fn set_session_source(db: &Database, session_id: &str, source: &str) -> Result<()> {
    if !EXTERNAL_SOURCES.contains(&source) {
        return Err(anyhow!("unsupported session runtime: {source}"));
    }
    db.conn().execute(
        "UPDATE sessions SET source = ?2, updated_at = ?3 WHERE id = ?1",
        params![session_id, source, now_ms()],
    )?;
    Ok(())
}

/// The opaque Codex thread id bound to a first-class session, if any.
pub fn codex_thread_id(db: &Database, session_id: &str) -> Result<Option<String>> {
    Ok(db
        .conn()
        .query_row(
            "SELECT thread_id FROM session_codex_threads WHERE session_id = ?1",
            params![session_id],
            |row| row.get(0),
        )
        .optional()?)
}

pub fn set_codex_thread(db: &Database, session_id: &str, thread_id: &str) -> Result<()> {
    if thread_id.is_empty()
        || thread_id.len() > 128
        || !thread_id
            .chars()
            .all(|value| value.is_ascii_alphanumeric() || value == '_' || value == '-')
    {
        return Err(anyhow!("invalid Codex thread id"));
    }
    let now = now_ms();
    db.conn().execute(
        "INSERT INTO session_codex_threads (session_id, thread_id, created_at, updated_at)
         VALUES (?1, ?2, ?3, ?3)
         ON CONFLICT(session_id) DO UPDATE SET thread_id = excluded.thread_id, updated_at = excluded.updated_at",
        params![session_id, thread_id, now],
    )?;
    Ok(())
}

fn codex_message(
    id: String,
    role: &str,
    content: &str,
    created_at: &str,
    usage: Option<MessageUsage>,
) -> UiMessage {
    UiMessage {
        id,
        role: role.into(),
        content: content.into(),
        command: None,
        skill_mentions: None,
        session_message: None,
        attachments: None,
        steering: None,
        created_at: created_at.into(),
        thinking: None,
        status: Some("complete".into()),
        model_id: None,
        provider_id: None,
        usage,
        response_duration_ms: None,
        response_output_tokens: None,
        error: None,
        revision_root_id: None,
        revision_count: None,
        active_revision: None,
        tool_name: None,
        tool_call_id: None,
        tool_status: None,
        tool_args: None,
        tool_result: None,
        tool_completed_at: None,
        tool_duration_ms: None,
        is_error: None,
        parent_tool_call_id: None,
        agent_name: None,
        hosted_search: None,
        model_system: None,
    }
}

/// Persist one completed external Codex turn into the session's normal
/// transcript. Both rows are ordinary `UiMessage`s, so search, export, and the
/// renderer need no external-runtime special case after the write.
pub fn append_codex_turn(
    db: &Database,
    session_id: &str,
    user_content: &str,
    assistant_content: &str,
    user_message_id: Option<&str>,
    assistant_message_id: Option<&str>,
    thread_id: Option<&str>,
    usage: Option<MessageUsage>,
) -> Result<SessionDetail> {
    let source: Option<String> = db
        .conn()
        .query_row(
            "SELECT source FROM sessions WHERE id = ?1 AND deleted_at IS NULL",
            params![session_id],
            |row| row.get(0),
        )
        .optional()?
        .flatten();
    if !source
        .as_deref()
        .is_some_and(|source| EXTERNAL_SOURCES.contains(&source))
    {
        return Err(anyhow!("session is not an external runtime session"));
    }
    let user_content = user_content.trim();
    let assistant_content = assistant_content.trim();
    if user_content.is_empty() || assistant_content.is_empty() {
        return Err(anyhow!("an external turn needs both prompts and an answer"));
    }
    if user_content.chars().count() > 8_000 {
        return Err(anyhow!("external prompt is too long"));
    }
    let now = ms_to_ts(now_ms());
    let user_id = user_message_id
        .map(str::to_string)
        .unwrap_or_else(|| Uuid::new_v4().to_string());
    append_message(
        db,
        session_id,
        &codex_message(user_id, "user", user_content, &now, None),
        None,
    )?;
    let assistant_id = assistant_message_id
        .map(str::to_string)
        .unwrap_or_else(|| Uuid::new_v4().to_string());
    append_message(
        db,
        session_id,
        &codex_message(assistant_id, "assistant", assistant_content, &now, usage),
        None,
    )?;
    if let Some(thread_id) = thread_id.filter(|id| !id.is_empty()) {
        set_codex_thread(db, session_id, thread_id)?;
    }
    get_session(db, session_id)?.ok_or_else(|| anyhow!("session not found after external turn"))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::sessions::create_session;

    fn test_db() -> Database {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.keep().join("test.sqlite");
        Database::open(&path).unwrap()
    }

    #[test]
    fn codex_turn_persists_messages_and_thread() {
        let db = test_db();
        let session = create_session(&db, Some("Codex".into()), None, None, None, None).unwrap();
        set_session_source(&db, &session.id, "codex").unwrap();
        let detail = append_codex_turn(
            &db,
            &session.id,
            "Explain the diff",
            "The diff adds a field.",
            Some("user-fixed-id"),
            Some("assistant-fixed-id"),
            Some("thread-1"),
            Some(MessageUsage {
                input_tokens: 100,
                output_tokens: 20,
                cache_read_tokens: Some(40),
                cache_write_tokens: None,
                reasoning_tokens: Some(5),
                total_tokens: 120,
            }),
        )
        .unwrap();
        assert_eq!(detail.summary.source.as_deref(), Some("codex"));
        assert_eq!(detail.messages.len(), 2);
        assert_eq!(detail.messages[0].id, "user-fixed-id");
        assert_eq!(detail.messages[0].content, "Explain the diff");
        assert_eq!(detail.messages[1].id, "assistant-fixed-id");
        assert_eq!(detail.messages[1].role, "assistant");
        assert_eq!(detail.messages[1].content, "The diff adds a field.");
        assert_eq!(
            detail.messages[1]
                .usage
                .as_ref()
                .map(|usage| usage.total_tokens),
            Some(120)
        );
        assert_eq!(
            codex_thread_id(&db, &session.id).unwrap().as_deref(),
            Some("thread-1")
        );
    }

    #[test]
    fn claude_turn_persists_without_a_thread() {
        let db = test_db();
        let session = create_session(&db, Some("Claude".into()), None, None, None, None).unwrap();
        set_session_source(&db, &session.id, "claude-code").unwrap();
        let detail =
            append_codex_turn(&db, &session.id, "Review", "Done.", None, None, None, None).unwrap();
        assert_eq!(detail.messages.len(), 2);
        assert!(codex_thread_id(&db, &session.id).unwrap().is_none());
    }

    #[test]
    fn codex_turn_rejects_a_non_codex_session() {
        let db = test_db();
        let session = create_session(&db, None, None, None, None, None).unwrap();
        assert!(append_codex_turn(
            &db,
            &session.id,
            "q",
            "a",
            None,
            None,
            Some("thread-1"),
            None
        )
        .is_err());
    }
}
