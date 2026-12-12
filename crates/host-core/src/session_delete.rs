//! Delete one transcript row or one user turn inside host-core.

use anyhow::{anyhow, Result};
use serde::{Deserialize, Serialize};

use crate::db::Database;
use crate::sessions::{
    abort_running_turn, archive_discarded_regenerate_branch, get_session, rewrite_transcript,
    session_has_running_turn, TruncateRevisionMeta,
};
use crate::transcripts;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DeleteMessageResult {
    pub ok: bool,
    pub deleted_count: i64,
}

/// Delete one message, or one user turn and its assistant/tool tail, inside
/// host-core. The renderer used to send the whole remaining transcript back
/// through `session.replaceMessages`; on a large session that single NDJSON
/// line exceeds the 64 MiB stdin cap before the delete can happen.
pub fn delete_message(
    db: &Database,
    session_id: &str,
    message_id: &str,
) -> Result<DeleteMessageResult> {
    if session_has_running_turn(db, session_id)? {
        return Err(anyhow!(
            "CONFLICT: stop the running turn before deleting a message"
        ));
    }
    let Some(detail) = get_session(db, session_id)? else {
        return Err(anyhow!("NOT_FOUND: session not found"));
    };
    let messages = detail.messages;
    let index = messages
        .iter()
        .position(|message| message.id == message_id)
        .ok_or_else(|| anyhow!("NOT_FOUND: message is not in this session"))?;
    let mut end = index + 1;
    if messages[index].role == "user" {
        while end < messages.len() && messages[end].role != "user" {
            end += 1;
        }
    }
    if messages[index..end]
        .iter()
        .any(|message| message.session_message.is_some())
    {
        return Err(anyhow!(
            "PERMISSION_DENIED: session messages cannot be deleted"
        ));
    }
    let mut next = Vec::with_capacity(messages.len() - (end - index));
    next.extend_from_slice(&messages[..index]);
    next.extend_from_slice(&messages[end..]);
    rewrite_transcript(db, session_id, &next, &[])?;
    let _ = transcripts::remove_inflight(db.data_dir(), session_id);
    Ok(DeleteMessageResult {
        ok: true,
        deleted_count: (end - index) as i64,
    })
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TruncateFromResult {
    pub ok: bool,
    pub kept_count: i64,
    pub discarded_count: i64,
    pub aborted_turn_id: Option<String>,
    pub revision: Option<TruncateRevisionMeta>,
}

/// Cut the live transcript at a named message (or a count) under the RPC lock.
///
/// Regenerating from Electron used to ship the kept prefix back through
/// `session.replaceMessages`. That JSON-RPC line is one NDJSON record, so an
/// 80 MB transcript both exceeds the 64 MiB stdin cap and races the 130 s
/// client deadline. This call reads, archives the discarded tail, and rewrites
/// the prefix inside host-core. No transcript snapshot crosses the process
/// boundary.
pub fn truncate_from(
    db: &Database,
    session_id: &str,
    from_message_id: Option<&str>,
    truncate_before: Option<i64>,
) -> Result<TruncateFromResult> {
    let Some(detail) = get_session(db, session_id)? else {
        return Err(anyhow!("NOT_FOUND: session not found"));
    };
    let messages = detail.messages;
    let cut = match from_message_id.map(str::trim).filter(|id| !id.is_empty()) {
        Some(message_id) => messages
            .iter()
            .position(|message| message.id == message_id)
            .ok_or_else(|| anyhow!("NOT_FOUND: truncateFromMessageId is not in this session"))?,
        None => match truncate_before {
            Some(count) if count >= 0 => (count as usize).min(messages.len()),
            Some(_) => {
                return Err(anyhow!(
                    "INVALID_PARAMS: truncateBefore must be non-negative"
                ));
            }
            None => {
                return Err(anyhow!(
                    "INVALID_PARAMS: fromMessageId or truncateBefore required"
                ));
            }
        },
    };
    let discarded = &messages[cut..];
    if discarded
        .first()
        .is_some_and(|message| message.session_message.is_some())
    {
        return Err(anyhow!(
            "PERMISSION_DENIED: session messages cannot be edited or regenerated"
        ));
    }
    let kept = &messages[..cut];

    let aborted_turn_id = abort_running_turn(db, session_id)?;
    let revision = archive_discarded_regenerate_branch(db, session_id, discarded)?;
    // The regenerate root's branch is already stored above; every OTHER family
    // the cut takes away is not, and the guard in `rewrite_transcript` stores
    // those. Skipping the one that is done keeps it from being written twice.
    let already_stored: Vec<String> = revision
        .iter()
        .map(|meta| meta.root_user_id.clone())
        .collect();
    rewrite_transcript(db, session_id, kept, &already_stored)?;
    let _ = transcripts::remove_inflight(db.data_dir(), session_id);
    Ok(TruncateFromResult {
        ok: true,
        kept_count: kept.len() as i64,
        discarded_count: discarded.len() as i64,
        aborted_turn_id,
        revision,
    })
}
