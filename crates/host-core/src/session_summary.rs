//! Wire format for a session summary.
//!
//! Kept apart from `sessions.rs` so the session lifecycle module stays within
//! its architecture budget; the shape itself is unchanged. `projectPath` is
//! resolved from the projects table, timestamps are RFC3339, and tool fields
//! stay flat on messages.

use serde::{Deserialize, Serialize};

use crate::db::ms_to_ts;
use crate::sessions::{default_permission_mode, default_thinking_level};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SessionSummary {
    pub id: String,
    pub title: String,
    /// Number of messages in the current canonical transcript. This is the
    /// current value of the session's last_seq allocator after rewrites.
    #[serde(default)]
    pub message_count: i64,
    pub project_path: Option<String>,
    pub model_id: Option<String>,
    pub provider_id: Option<String>,
    pub mode: String,
    #[serde(default = "default_thinking_level")]
    pub thinking_level: String,
    #[serde(default = "default_permission_mode")]
    pub permission_mode: String,
    /// Per-conversation system prompt. `None` keeps the built-in persona (or a
    /// project/global `SYSTEM.md`); a value replaces the persona for this
    /// session's turns only.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub system_prompt: Option<String>,
    /// The owning principal's `subject` (ADR 0325). `None` means the row has no
    /// recorded owner — it predates the column or a path created it without
    /// naming a principal — and is admitted only to a principal holding the
    /// `owner` role.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub owner: Option<String>,
    /// Opt-in git checkout this conversation runs in (ADR 0353). `None` means
    /// the session runs directly in `project_path`.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub worktree: Option<crate::worktree::SessionWorktree>,
    /// `desktop` is omitted by older hosts; `codex` marks a first-class
    /// external-runtime session driven by the Codex CLI (ADR 0354).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub source: Option<String>,
    pub updated_at: String,
    pub created_at: String,
}

pub(crate) fn summary_from_row(row: &rusqlite::Row<'_>) -> rusqlite::Result<SessionSummary> {
    let worktree = crate::worktree::from_summary_row(row)?;
    Ok(SessionSummary {
        id: row.get(0)?,
        title: row.get(1)?,
        message_count: row.get(2)?,
        project_path: row.get(3)?,
        model_id: row.get(4)?,
        provider_id: row.get(5)?,
        mode: row.get(6)?,
        thinking_level: row.get(7)?,
        permission_mode: row.get(8)?,
        system_prompt: row.get(9)?,
        updated_at: ms_to_ts(row.get(10)?),
        created_at: ms_to_ts(row.get(11)?),
        owner: row.get(12)?,
        worktree,
        source: row.get(21)?,
    })
}
