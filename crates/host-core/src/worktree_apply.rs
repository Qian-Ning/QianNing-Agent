//! Apply a worktree's working-tree delta without committing (ADR 0353).

use std::path::Path;
use std::process::Command;

use anyhow::{anyhow, Context, Result};
use serde::Serialize;

use crate::db::Database;
use crate::worktree::status;

pub(crate) fn conflict_suffix(files: &str) -> String {
    let list = files
        .lines()
        .map(str::trim)
        .filter(|line| !line.is_empty())
        .collect::<Vec<_>>()
        .join(", ");
    if list.is_empty() {
        String::new()
    } else {
        format!(" (conflicts: {list})")
    }
}

#[cfg(test)]
pub(crate) fn apply_conflict_files(stderr: &str) -> String {
    let mut files = Vec::new();
    for line in stderr.lines() {
        let path = line
            .strip_prefix("error: patch failed: ")
            .and_then(|rest| rest.split(':').next())
            .or_else(|| {
                line.strip_prefix("error: ")
                    .and_then(|rest| rest.strip_suffix(": patch does not apply"))
            });
        if let Some(path) = path.map(str::trim).filter(|path| !path.is_empty()) {
            if !files.iter().any(|seen| *seen == path) {
                files.push(path);
            }
        }
    }
    files.join(", ")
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
            let stderr = String::from_utf8_lossy(&output.stderr).into_owned();
            let files = apply_conflict_files(&stderr);
            return Err(anyhow!(
                "project changed under the worktree; apply stopped: {}{}",
                stderr.trim(),
                conflict_suffix(&files)
            ));
        }
    }
    let _ = std::fs::remove_file(&patch_path);
    Ok(WorktreeApply { files })
}
