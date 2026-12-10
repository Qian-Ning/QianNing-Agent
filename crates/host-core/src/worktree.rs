//! Opt-in per-conversation git worktrees (ADR 0353).
//!
//! A worktree is a real checkout of the project at a committed base. The
//! conversation keeps the project root for grouping and project context, but
//! the agent runs in this checkout. The module owns the whole lifecycle:
//! create, status, merge, discard, and cleanup after session deletion.
//!
//! This is path-level isolation, not a sandbox. Bash can still write outside
//! the checkout with an absolute path; the merge path is the only operation
//! that touches the real project.

use std::path::{Path, PathBuf};
use std::process::Command;

use anyhow::{anyhow, Context, Result};
use rusqlite::{params, OptionalExtension};
use serde::{Deserialize, Serialize};

use crate::db::{ms_to_ts, now_ms, Database};

pub const STATE_ACTIVE: &str = "active";
pub const STATE_MERGED: &str = "merged";
pub const STATE_DISCARDED: &str = "discarded";
pub const STATE_ORPHANED: &str = "orphaned";
pub const MERGE_SQUASH: &str = "squash";
pub const MERGE_NO_FF: &str = "no-ff";

/// Validate that a project can host a worktree before the session row and its
/// project row are written. This prevents a non-git folder from leaving an
/// empty project entry behind when creation fails later.
pub fn preflight(project_path: &str, base: Option<&str>) -> Result<()> {
    let root = git_stdout(Path::new(project_path), &["rev-parse", "--show-toplevel"])?;
    resolve_base(Path::new(&root), base)?;
    Ok(())
}

/// Resolve an explicit base branch, or use the checked-out branch when none is
/// requested. An explicit base must be a local branch; a detached checkout is
/// still rejected when falling back to the current branch.
fn resolve_base(root: &Path, requested: Option<&str>) -> Result<String> {
    if let Some(base) = requested.map(str::trim).filter(|base| !base.is_empty()) {
        // A local branch wins; `origin/<branch>` covers the common case where
        // the base exists only as a remote-tracking ref.
        let local = format!("refs/heads/{base}");
        if git_ok(root, &["rev-parse", "--verify", "--quiet", &local])? {
            return Ok(base.to_string());
        }
        let remote = format!("refs/remotes/{base}");
        if git_ok(root, &["rev-parse", "--verify", "--quiet", &remote])? {
            return Ok(base.to_string());
        }
        return Err(anyhow!("base branch {base} does not exist"));
    }
    let branch = git_stdout(root, &["rev-parse", "--abbrev-ref", "HEAD"])?;
    if branch == "HEAD" {
        return Err(anyhow!(
            "cannot create a worktree from a detached HEAD; check out a branch first"
        ));
    }
    git_stdout(root, &["rev-parse", "HEAD"])?;
    Ok(branch)
}

/// Create the checkout after the session row exists. A failure deletes the
/// just-created session so a failed launch does not leave an empty task.
pub fn attach_session(
    db: &Database,
    session_id: &str,
    project_path: &str,
    base: Option<&str>,
) -> Result<SessionWorktree> {
    match create(db, session_id, project_path, base) {
        Ok(worktree) => Ok(worktree),
        Err(error) => {
            let _ = db
                .conn()
                .execute("DELETE FROM sessions WHERE id = ?1", params![session_id]);
            Err(error)
        }
    }
}

/// Map the joined summary columns to the optional worktree metadata.
pub fn from_summary_row(row: &rusqlite::Row<'_>) -> rusqlite::Result<Option<SessionWorktree>> {
    let root: Option<String> = row.get(13)?;
    Ok(root.map(|root| SessionWorktree {
        root,
        path: row.get(14).unwrap_or_default(),
        branch: row.get(15).unwrap_or_default(),
        base_branch: row.get(16).unwrap_or_default(),
        base_commit: row.get(17).unwrap_or_default(),
        state: row.get(18).unwrap_or_default(),
        created_at: ms_to_ts(row.get::<_, i64>(19).unwrap_or_default()),
        merged_at: row
            .get::<_, Option<i64>>(20)
            .unwrap_or_default()
            .map(ms_to_ts),
    }))
}

/// A session with a live checkout has a root bound to that checkout's base
/// repository, so changing projects would leave the worktree detached.
pub fn blocks_project_move(db: &Database, session_id: &str) -> Result<bool> {
    Ok(find(db, session_id)?.is_some_and(|worktree| worktree.state == STATE_ACTIVE))
}

/// Metadata stored for a conversation's checkout. The checkout itself is not
/// part of SQLite; a missing directory is reported as `orphaned` rather than
/// silently treated as a normal session.
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SessionWorktree {
    pub root: String,
    pub path: String,
    pub branch: String,
    pub base_branch: String,
    pub base_commit: String,
    pub state: String,
    pub created_at: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub merged_at: Option<String>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WorktreeDiff {
    pub diff: String,
    pub truncated: bool,
}

/// Unified diff of the checkout against its base commit, capped for the UI.
/// Untracked files are listed by `status` but are not part of `git diff`; the
/// dialog says so instead of pretending the checkout has no such changes.
pub fn diff(db: &Database, session_id: &str, max_bytes: usize) -> Result<Option<WorktreeDiff>> {
    let Some(worktree) = find(db, session_id)? else {
        return Ok(None);
    };
    if worktree.state != STATE_ACTIVE {
        return Err(anyhow!("worktree is {}", worktree.state));
    }
    if !Path::new(&worktree.path).is_dir() {
        return Err(anyhow!("worktree checkout is missing"));
    }
    let output = Command::new("git")
        .current_dir(Path::new(&worktree.path))
        .args([
            "diff",
            "--no-color",
            "--no-ext-diff",
            "--unified=3",
            &worktree.base_commit,
        ])
        .output()
        .with_context(|| format!("run git diff in {}", worktree.path))?;
    if !output.status.success() {
        return Err(anyhow!(
            "git diff failed in {}: {}",
            worktree.path,
            String::from_utf8_lossy(&output.stderr).trim()
        ));
    }
    let tracked = String::from_utf8_lossy(&output.stdout).into_owned();
    let mut text = tracked;
    text.push_str(&untracked_diff(Path::new(&worktree.path))?);
    let truncated = text.len() > max_bytes;
    let diff = if truncated {
        let mut cut = max_bytes.min(text.len());
        while cut > 0 && !text.is_char_boundary(cut) {
            cut -= 1;
        }
        let mut head = text[..cut].to_string();
        head.push_str("\n… diff truncated; open the checkout to inspect the rest …\n");
        head
    } else {
        text
    };
    Ok(Some(WorktreeDiff { diff, truncated }))
}

/// Read-only status shown before merge or discard.
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WorktreeStatus {
    pub worktree: SessionWorktree,
    /// Files changed relative to the base commit, including uncommitted work.
    pub files: Vec<String>,
    /// Commits on the worktree branch that are not on the base commit.
    pub ahead: i64,
    /// The user's real project has uncommitted changes.
    pub project_dirty: bool,
    /// The project is not on the branch the worktree was based on.
    pub project_branch_mismatch: bool,
    /// The session has a running turn and must not be merged or discarded.
    pub session_running: bool,
    pub can_merge: bool,
    /// Human-readable reason when `can_merge` is false.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub blocked_reason: Option<String>,
}

/// Create a checkout for `session_id` and persist its metadata.
///
/// The session row may not exist yet. On any failure the checkout is removed
/// and the metadata row is not written; a half-created worktree must never
/// survive a failed session creation.
pub fn create(
    db: &Database,
    session_id: &str,
    project_path: &str,
    base: Option<&str>,
) -> Result<SessionWorktree> {
    let root = git_stdout(Path::new(project_path), &["rev-parse", "--show-toplevel"])?;
    let base_branch = resolve_base(Path::new(&root), base)?;
    let base_commit = git_stdout(Path::new(&root), &["rev-parse", &base_branch])?;
    let branch = branch_name(&root, session_id);
    let path = db.data_dir.join("worktrees").join(session_id);
    if path.exists() {
        return Err(anyhow!("worktree path already exists: {}", path.display()));
    }
    std::fs::create_dir_all(db.data_dir.join("worktrees")).with_context(|| {
        format!(
            "create worktree parent {}",
            db.data_dir.join("worktrees").display()
        )
    })?;

    let created = (|| -> Result<SessionWorktree> {
        git_stdout(
            Path::new(&root),
            &[
                "worktree",
                "add",
                "-b",
                &branch,
                path.to_str()
                    .ok_or_else(|| anyhow!("non-UTF-8 worktree path"))?,
                &base_commit,
            ],
        )?;
        let worktree = SessionWorktree {
            root: root.clone(),
            path: path.to_string_lossy().into_owned(),
            branch,
            base_branch,
            base_commit,
            state: STATE_ACTIVE.to_string(),
            created_at: ms_to_ts(now_ms()),
            merged_at: None,
        };
        insert_row(db, session_id, &worktree)?;
        Ok(worktree)
    })();

    if created.is_err() {
        let _ = remove_checkout(
            Path::new(&root),
            Path::new(&path),
            Some(&branch_name(&root, session_id)),
        );
    }
    created
}

/// Load the worktree row for a session. The row is kept after cleanup as an
/// audit trail, so callers must check `state` before acting.
pub fn find(db: &Database, session_id: &str) -> Result<Option<SessionWorktree>> {
    db.conn()
        .prepare_cached(
            "SELECT root, path, branch, base_branch, base_commit, state, created_at, merged_at
             FROM session_worktrees WHERE session_id = ?1",
        )?
        .query_row(params![session_id], row_to_worktree)
        .optional()
        .map_err(Into::into)
}

/// Status for the worktree panel and merge preflight.
pub fn status(db: &Database, session_id: &str) -> Result<Option<WorktreeStatus>> {
    let Some(mut worktree) = find(db, session_id)? else {
        return Ok(None);
    };
    let checkout = Path::new(&worktree.path);
    if worktree.state == STATE_ACTIVE && !checkout.is_dir() {
        mark_state(db, session_id, STATE_ORPHANED)?;
        worktree.state = STATE_ORPHANED.to_string();
    }

    let files = changed_files(checkout, &worktree.base_commit).unwrap_or_default();
    let ahead = checkout_ahead(checkout, &worktree.base_commit).unwrap_or(0);
    let project_dirty = project_dirty(Path::new(&worktree.root)).unwrap_or(false);
    let project_branch = git_stdout(
        Path::new(&worktree.root),
        &["rev-parse", "--abbrev-ref", "HEAD"],
    )
    .unwrap_or_default();
    let base_branch = worktree
        .base_branch
        .strip_prefix("origin/")
        .unwrap_or(&worktree.base_branch);
    let project_branch_mismatch = project_branch != base_branch;
    let session_running = crate::sessions::session_has_running_turn(db, session_id)?;

    let blocked_reason = if worktree.state != STATE_ACTIVE {
        Some(format!("worktree is {}", worktree.state))
    } else if !checkout.is_dir() {
        Some("worktree checkout is missing".to_string())
    } else if session_running {
        Some("stop the running turn before merging".to_string())
    } else if project_dirty {
        Some("the project has uncommitted changes".to_string())
    } else if project_branch_mismatch {
        Some(format!(
            "project is on {}; worktree was based on {}",
            project_branch, worktree.base_branch
        ))
    } else {
        None
    };

    Ok(Some(WorktreeStatus {
        files,
        ahead,
        project_dirty,
        project_branch_mismatch,
        session_running,
        can_merge: blocked_reason.is_none(),
        blocked_reason,
        worktree,
    }))
}

/// Merge the checkout into the real project using the default squash commit.
pub fn merge(db: &Database, session_id: &str, message: &str) -> Result<SessionWorktree> {
    merge_with_mode(db, session_id, message, MERGE_SQUASH)
}

/// Merge the checkout into the real project, either as one squash commit or as
/// a `--no-ff` merge commit.
///
/// Preconditions are checked before the project is touched. The base branch is
/// merged into the worktree first; a conflict there leaves the project alone.
/// On a project conflict the merge is aborted and the worktree is preserved.
pub fn merge_with_mode(
    db: &Database,
    session_id: &str,
    message: &str,
    mode: &str,
) -> Result<SessionWorktree> {
    if mode != MERGE_SQUASH && mode != MERGE_NO_FF {
        return Err(anyhow!("unknown worktree merge mode: {mode}"));
    }
    let status = status(db, session_id)?.ok_or_else(|| anyhow!("session has no worktree"))?;
    if let Some(reason) = status.blocked_reason {
        return Err(anyhow!(reason));
    }
    let worktree = status.worktree;

    // Checkpoint uncommitted work so the merge has a commit to reason about.
    checkpoint(Path::new(&worktree.path), message)?;

    // Bring the worktree up to the current base first. Conflicts stay in the
    // worktree and the real project is not touched yet.
    let merge_base = git_stdout(
        Path::new(&worktree.path),
        &[
            "-c",
            "user.name=QianNing Agent",
            "-c",
            "user.email=worktree@qianning.local",
            "merge",
            "--no-edit",
            &worktree.base_branch,
        ],
    );
    if let Err(error) = merge_base {
        let conflicts = git_stdout(
            Path::new(&worktree.path),
            &["diff", "--name-only", "--diff-filter=U"],
        )
        .unwrap_or_default();
        return Err(anyhow!(
            "worktree could not absorb the latest base branch: {error}{}",
            if conflicts.is_empty() {
                String::new()
            } else {
                format!(" (conflicts: {conflicts})")
            }
        ));
    }

    let commit_message = if message.trim().is_empty() {
        format!("merge worktree {}", worktree.branch)
    } else {
        message.trim().to_string()
    };

    if mode == MERGE_NO_FF {
        let merge = git_stdout(
            Path::new(&worktree.root),
            &[
                "-c",
                "user.name=QianNing Agent",
                "-c",
                "user.email=worktree@qianning.local",
                "merge",
                "--no-ff",
                &worktree.branch,
                "-m",
                &commit_message,
            ],
        );
        if let Err(error) = merge {
            let _ = git_stdout(Path::new(&worktree.root), &["merge", "--abort"]);
            let _ = git_stdout(Path::new(&worktree.root), &["reset", "--merge"]);
            return Err(anyhow!("project merge failed: {error}"));
        }
    } else {
        // Squash the worktree into the project. This is the only write to the
        // real project, and a conflict is aborted before any commit is created.
        let squash = git_stdout(
            Path::new(&worktree.root),
            &["merge", "--squash", &worktree.branch],
        );
        if let Err(error) = squash {
            let _ = git_stdout(Path::new(&worktree.root), &["merge", "--abort"]);
            let _ = git_stdout(Path::new(&worktree.root), &["reset", "--merge"]);
            return Err(anyhow!("project merge failed: {error}"));
        }

        // A base merge with no file changes is already a no-op for the project.
        if git_ok(Path::new(&worktree.root), &["diff", "--cached", "--quiet"])? {
            remove_checkout(
                Path::new(&worktree.root),
                Path::new(&worktree.path),
                Some(&worktree.branch),
            )?;
            mark_state_with_merge_time(db, session_id, STATE_MERGED)?;
            let mut merged = worktree;
            merged.state = STATE_MERGED.to_string();
            merged.merged_at = Some(ms_to_ts(now_ms()));
            return Ok(merged);
        }
        let commit = git_stdout(
            Path::new(&worktree.root),
            &[
                "-c",
                "user.name=QianNing Agent",
                "-c",
                "user.email=worktree@qianning.local",
                "commit",
                "-m",
                &commit_message,
            ],
        );
        if let Err(error) = commit {
            let _ = git_stdout(Path::new(&worktree.root), &["reset", "--merge"]);
            return Err(anyhow!("project commit failed: {error}"));
        }
    }

    remove_checkout(
        Path::new(&worktree.root),
        Path::new(&worktree.path),
        Some(&worktree.branch),
    )?;
    mark_state_with_merge_time(db, session_id, STATE_MERGED)?;
    let mut merged = worktree;
    merged.state = STATE_MERGED.to_string();
    merged.merged_at = Some(ms_to_ts(now_ms()));
    Ok(merged)
}

/// Result of applying a checkout into the project without committing.
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WorktreeApply {
    pub files: usize,
}

/// Apply the checkout's working-tree delta to the real project and leave it
/// uncommitted. The worktree stays active so the user can keep iterating.
///
/// The patch is produced through a temporary index, so the checkout's real
/// index is untouched. `git apply --check` runs first; a project that moved
/// under the worktree fails before any file is written.
pub fn apply(db: &Database, session_id: &str) -> Result<WorktreeApply> {
    let status = status(db, session_id)?.ok_or_else(|| anyhow!("session has no worktree"))?;
    if let Some(reason) = status.blocked_reason {
        return Err(anyhow!(reason));
    }
    let worktree = status.worktree;
    let index = db
        .data_dir
        .join("worktrees")
        .join(format!(".apply-{session_id}.index"));
    let _ = std::fs::remove_file(&index);
    let checkout = Path::new(&worktree.path);
    let root = Path::new(&worktree.root);

    let patch = (|| -> Result<String> {
        let index_arg = index
            .to_str()
            .ok_or_else(|| anyhow!("non-UTF-8 temporary index path"))?;
        for args in [["read-tree", "HEAD"].as_slice(), ["add", "-A"].as_slice()] {
            let output = Command::new("git")
                .current_dir(checkout)
                .env("GIT_INDEX_FILE", index_arg)
                .args(args)
                .output()
                .with_context(|| format!("run git {} in {}", args[0], worktree.path))?;
            if !output.status.success() {
                return Err(anyhow!(
                    "git {} failed in {}: {}",
                    args[0],
                    worktree.path,
                    String::from_utf8_lossy(&output.stderr).trim()
                ));
            }
        }
        let output = Command::new("git")
            .current_dir(checkout)
            .env("GIT_INDEX_FILE", index_arg)
            .args(["diff", "--cached", "--binary", "--no-color", "HEAD"])
            .output()
            .with_context(|| format!("diff worktree {}", worktree.path))?;
        if !output.status.success() {
            return Err(anyhow!(
                "git diff failed in {}: {}",
                worktree.path,
                String::from_utf8_lossy(&output.stderr).trim()
            ));
        }
        Ok(String::from_utf8_lossy(&output.stdout).into_owned())
    })();
    let _ = std::fs::remove_file(&index);
    let patch = patch?;
    if patch.trim().is_empty() {
        return Err(anyhow!("worktree has no changes to apply"));
    }
    let files = patch
        .lines()
        .filter(|line| line.starts_with("diff --git "))
        .count();
    let patch_path = index.with_extension("patch");
    std::fs::write(&patch_path, &patch)
        .with_context(|| format!("write worktree patch {}", patch_path.display()))?;
    for check in [true, false] {
        let mut command = Command::new("git");
        command
            .current_dir(root)
            .args(["apply", "--binary", "--whitespace=nowarn"]);
        if check {
            command.arg("--check");
        }
        command.arg(&patch_path);
        let output = command
            .output()
            .with_context(|| format!("apply worktree patch in {}", worktree.root))?;
        if !output.status.success() {
            let _ = std::fs::remove_file(&patch_path);
            return Err(anyhow!(
                "project changed under the worktree; apply stopped: {}",
                String::from_utf8_lossy(&output.stderr).trim()
            ));
        }
    }
    let _ = std::fs::remove_file(&patch_path);
    Ok(WorktreeApply { files })
}

/// Remove the checkout and branch. Refuses while a turn is running.
pub fn discard(db: &Database, session_id: &str) -> Result<SessionWorktree> {
    let worktree = find(db, session_id)?.ok_or_else(|| anyhow!("session has no worktree"))?;
    if worktree.state != STATE_ACTIVE && worktree.state != STATE_ORPHANED {
        return Ok(worktree);
    }
    if crate::sessions::session_has_running_turn(db, session_id)? {
        return Err(anyhow!("stop the running turn before discarding"));
    }
    remove_checkout(
        Path::new(&worktree.root),
        Path::new(&worktree.path),
        Some(&worktree.branch),
    )?;
    mark_state(db, session_id, STATE_DISCARDED)?;
    let mut discarded = worktree;
    discarded.state = STATE_DISCARDED.to_string();
    Ok(discarded)
}

/// Copy the project's local environment files into a live checkout on explicit
/// request. The allowlist is fixed, symlinks are refused, and the action never
/// overwrites a file the checkout already has.
pub fn copy_env_files(db: &Database, session_id: &str) -> Result<Vec<String>> {
    const MAX_ENV_BYTES: u64 = 256 * 1024;
    const ENV_FILES: &[&str] = &[".env", ".env.local"];

    let worktree = find(db, session_id)?.ok_or_else(|| anyhow!("session has no worktree"))?;
    if worktree.state != STATE_ACTIVE {
        return Err(anyhow!("worktree is {}", worktree.state));
    }
    let root = Path::new(&worktree.root);
    let checkout = Path::new(&worktree.path);
    if !checkout.is_dir() {
        return Err(anyhow!("worktree checkout is missing"));
    }

    let mut copied = Vec::new();
    for name in ENV_FILES {
        let source = root.join(name);
        let target = checkout.join(name);
        if std::fs::symlink_metadata(&target).is_ok() {
            continue;
        }
        let Ok(metadata) = std::fs::symlink_metadata(&source) else {
            continue;
        };
        if !metadata.file_type().is_file() || metadata.len() > MAX_ENV_BYTES {
            continue;
        }
        std::fs::copy(&source, &target)
            .with_context(|| format!("copy {} into the worktree", name))?;
        if let Err(error) = exclude_from_git(checkout, name) {
            let _ = std::fs::remove_file(&target);
            return Err(error);
        }
        copied.push((*name).to_string());
    }
    Ok(copied)
}

/// Keep a copied environment file out of the checkpoint and squash merge.
/// A checkpoint runs `git add -A`, so an unignored `.env` would otherwise
/// become part of the project commit. The common exclude file is shared with
/// the primary checkout, which is harmless because the file is already ignored
/// there or never copied over a tracked one.
fn exclude_from_git(checkout: &Path, name: &str) -> Result<()> {
    let raw = git_stdout(checkout, &["rev-parse", "--git-path", "info/exclude"])?;
    let exclude = if Path::new(&raw).is_absolute() {
        PathBuf::from(raw)
    } else {
        checkout.join(raw)
    };
    let current = std::fs::read_to_string(&exclude).unwrap_or_default();
    if current.lines().any(|line| line.trim() == name) {
        return Ok(());
    }
    if let Some(parent) = exclude.parent() {
        std::fs::create_dir_all(parent).with_context(|| format!("create {}", parent.display()))?;
    }
    let mut file = std::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(&exclude)
        .with_context(|| format!("open {}", exclude.display()))?;
    use std::io::Write;
    writeln!(file, "{name}").with_context(|| format!("write {}", exclude.display()))?;
    Ok(())
}

/// Best-effort cleanup used when a session is deleted. Errors are logged by
/// the caller; they must not prevent the session row from being removed.
/// Forget metadata for a checkout that is already marked orphaned and whose
/// directory is still missing. This never deletes a directory; if the path
/// reappears, the row is left alone so a reconnected drive is not lost.
pub fn forget_orphaned(db: &Database, session_id: &str) -> Result<()> {
    let worktree = find(db, session_id)?.ok_or_else(|| anyhow!("session has no worktree"))?;
    if worktree.state != STATE_ORPHANED {
        return Err(anyhow!("worktree is {}", worktree.state));
    }
    if Path::new(&worktree.path).exists() {
        return Err(anyhow!(
            "worktree checkout exists again; refusing to forget its metadata"
        ));
    }
    db.conn()
        .execute(
            "DELETE FROM session_worktrees WHERE session_id = ?1",
            params![session_id],
        )
        .context("delete orphaned worktree metadata")?;
    Ok(())
}

pub fn remove_for_session(db: &Database, session_id: &str) {
    let Ok(Some(worktree)) = find(db, session_id) else {
        return;
    };
    if worktree.state == STATE_ACTIVE || worktree.state == STATE_ORPHANED {
        let _ = remove_checkout(
            Path::new(&worktree.root),
            Path::new(&worktree.path),
            Some(&worktree.branch),
        );
    }
}

/// Mark active rows whose checkout disappeared as orphaned. This is a boot
/// repair, so it never deletes a branch: a path can be temporarily unavailable
/// (an unmounted drive or a moved data directory), and guessing would destroy
/// work the user still expects to find.
pub fn sweep_orphans(db: &Database) -> Result<()> {
    let mut stmt = db
        .conn()
        .prepare_cached("SELECT session_id, path FROM session_worktrees WHERE state = ?1")?;
    let rows = stmt.query_map(params![STATE_ACTIVE], |row| {
        Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?))
    })?;
    for row in rows {
        let (session_id, path) = row?;
        if !Path::new(&path).is_dir() {
            mark_state(db, &session_id, STATE_ORPHANED)?;
        }
    }
    Ok(())
}

fn insert_row(db: &Database, session_id: &str, worktree: &SessionWorktree) -> Result<()> {
    db.conn()
        .prepare_cached(
            "INSERT INTO session_worktrees
                (session_id, root, path, branch, base_branch, base_commit, state, created_at, merged_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, NULL)",
        )?
        .execute(params![
            session_id,
            worktree.root,
            worktree.path,
            worktree.branch,
            worktree.base_branch,
            worktree.base_commit,
            worktree.state,
            now_ms(),
        ])?;
    Ok(())
}

fn mark_state(db: &Database, session_id: &str, state: &str) -> Result<()> {
    db.conn()
        .prepare_cached("UPDATE session_worktrees SET state = ?1 WHERE session_id = ?2")?
        .execute(params![state, session_id])?;
    Ok(())
}

fn mark_state_with_merge_time(db: &Database, session_id: &str, state: &str) -> Result<()> {
    db.conn()
        .prepare_cached(
            "UPDATE session_worktrees SET state = ?1, merged_at = ?2 WHERE session_id = ?3",
        )?
        .execute(params![state, now_ms(), session_id])?;
    Ok(())
}

fn row_to_worktree(row: &rusqlite::Row<'_>) -> rusqlite::Result<SessionWorktree> {
    let created_at: i64 = row.get(6)?;
    let merged_at: Option<i64> = row.get(7)?;
    Ok(SessionWorktree {
        root: row.get(0)?,
        path: row.get(1)?,
        branch: row.get(2)?,
        base_branch: row.get(3)?,
        base_commit: row.get(4)?,
        state: row.get(5)?,
        created_at: ms_to_ts(created_at),
        merged_at: merged_at.map(ms_to_ts),
    })
}

fn checkpoint(checkout: &Path, message: &str) -> Result<()> {
    git_stdout(checkout, &["add", "-A"])?;
    let has_staged = !git_ok(checkout, &["diff", "--cached", "--quiet"])?;
    if has_staged {
        let commit_message = if message.trim().is_empty() {
            "checkpoint before merge"
        } else {
            message.trim()
        };
        git_stdout(
            checkout,
            &[
                "-c",
                "user.name=QianNing Agent",
                "-c",
                "user.email=worktree@qianning.local",
                "commit",
                "-m",
                commit_message,
            ],
        )?;
    }
    Ok(())
}

fn changed_files(checkout: &Path, base_commit: &str) -> Result<Vec<String>> {
    let mut files = git_stdout(checkout, &["diff", "--name-only", base_commit])?
        .lines()
        .map(str::trim)
        .filter(|line| !line.is_empty())
        .map(ToOwned::to_owned)
        .collect::<Vec<_>>();
    files.extend(
        git_stdout(checkout, &["ls-files", "--others", "--exclude-standard"])?
            .lines()
            .map(str::trim)
            .filter(|line| !line.is_empty())
            .map(ToOwned::to_owned),
    );
    files.sort();
    files.dedup();
    Ok(files)
}

fn checkout_ahead(checkout: &Path, base_commit: &str) -> Result<i64> {
    let output = git_stdout(
        checkout,
        &["rev-list", "--count", &format!("{base_commit}..HEAD")],
    )?;
    output
        .trim()
        .parse::<i64>()
        .context("parse worktree ahead count")
}

fn project_dirty(root: &Path) -> Result<bool> {
    Ok(
        !git_stdout(root, &["status", "--porcelain", "--untracked-files=all"])?
            .trim()
            .is_empty(),
    )
}

fn branch_name(root: &str, session_id: &str) -> String {
    let project_slug = Path::new(root)
        .file_name()
        .and_then(|name| name.to_str())
        .map(slug)
        .map(|slug| slug.chars().take(40).collect::<String>())
        .filter(|slug| !slug.is_empty())
        .unwrap_or_else(|| "task".to_string());
    let short = session_id.get(..8).unwrap_or(session_id);
    format!("qianning/worktree-{project_slug}-{short}")
}

fn slug(value: &str) -> String {
    value
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() {
                c.to_ascii_lowercase()
            } else {
                '-'
            }
        })
        .collect::<String>()
        .trim_matches('-')
        .to_string()
}

fn remove_checkout(root: &Path, path: &Path, branch: Option<&str>) -> Result<()> {
    let removed = if path.exists() {
        git_stdout(
            root,
            &[
                "worktree",
                "remove",
                "--force",
                path.to_string_lossy().as_ref(),
            ],
        )
    } else {
        git_stdout(root, &["worktree", "prune"])
    };
    removed?;
    if let Some(branch) = branch {
        let _ = git_ok(root, &["branch", "-D", branch]);
    }
    Ok(())
}

fn untracked_diff(checkout: &Path) -> Result<String> {
    let output = git_stdout(checkout, &["ls-files", "--others", "--exclude-standard"])?;
    let mut diff = String::new();
    for file in output.lines().filter(|file| !file.trim().is_empty()) {
        let path = checkout.join(file);
        if std::fs::metadata(&path)
            .map(|metadata| metadata.len() > 200_000)
            .unwrap_or(true)
        {
            continue;
        }
        let bytes = match std::fs::read(&path) {
            Ok(bytes) => bytes,
            Err(_) => continue,
        };
        if bytes.contains(&0) {
            continue;
        }
        if diff.len() > 1_000_000 {
            break;
        }
        let text = String::from_utf8_lossy(&bytes);
        let lines = text.lines().count().max(1);
        diff.push_str(&format!(
            "diff --git a/{file} b/{file}\nnew file mode 100644\n--- /dev/null\n+++ b/{file}\n@@ -0,0 +1,{lines} @@\n"
        ));
        for line in text.lines() {
            diff.push('+');
            diff.push_str(line);
            diff.push('\n');
        }
        if text.is_empty() {
            diff.push_str("+\n");
        }
    }
    Ok(diff)
}

fn git_stdout(cwd: &Path, args: &[&str]) -> Result<String> {
    let output = Command::new("git")
        .current_dir(cwd)
        .args(args)
        .output()
        .with_context(|| format!("run git {} in {}", args.join(" "), cwd.display()))?;
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        let stdout = String::from_utf8_lossy(&output.stdout);
        return Err(anyhow!(
            "git {} failed in {}: {}{}{}",
            args.join(" "),
            cwd.display(),
            stderr.trim(),
            if stderr.trim().is_empty() { "" } else { " " },
            stdout.trim()
        ));
    }
    Ok(String::from_utf8_lossy(&output.stdout).trim().to_string())
}

fn git_ok(cwd: &Path, args: &[&str]) -> Result<bool> {
    let output = Command::new("git")
        .current_dir(cwd)
        .args(args)
        .output()
        .with_context(|| format!("run git {} in {}", args.join(" "), cwd.display()))?;
    Ok(output.status.success())
}

#[cfg(test)]
#[path = "worktree_tests.rs"]
mod tests;
