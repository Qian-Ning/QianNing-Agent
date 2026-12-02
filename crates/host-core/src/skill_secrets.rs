//! Reject credential-shaped values before a skill becomes local state.
//!
//! The provenance check covers what ships in the repository. This module
//! covers the other entry point: a skill imported, created, or edited on the
//! user's machine. A document is prompt content, so a secret in it is read by
//! the model the next time the skill loads. Failing the write is cheaper than
//! redacting a value and leaving a misleading example behind.
//!
//! The error names the credential kind and line/path, never the value.

use anyhow::{bail, Context, Result};
use regex::Regex;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::LazyLock;

const MAX_SCAN_FILES: usize = 256;
const MAX_SCAN_BYTES: usize = 16 * 1024 * 1024;

struct CredentialPattern {
    name: &'static str,
    regex: Regex,
}

static PATTERNS: LazyLock<Vec<CredentialPattern>> = LazyLock::new(|| {
    [
        ("AWS access key", r"\bAKIA[0-9A-Z]{16}\b"),
        (
            "GitHub token",
            r"\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b",
        ),
        ("API key", r"\bsk-[A-Za-z0-9]{20,}\b"),
        ("Slack token", r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b"),
        ("Google API key", r"\bAIza[0-9A-Za-z_-]{20,}\b"),
        (
            "private key",
            r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----",
        ),
        (
            "quoted secret assignment",
            r#"(?i)\b(?:api[_-]?key|secret|token|password)\s*[:=]\s*["'][A-Za-z0-9_\-]{20,}["']"#,
        ),
    ]
    .into_iter()
    .map(|(name, pattern)| CredentialPattern {
        name,
        regex: Regex::new(pattern).expect("credential pattern is a static regex"),
    })
    .collect()
});

fn first_hit(text: &str) -> Option<(&'static str, usize)> {
    for (index, line) in text.lines().enumerate() {
        for pattern in PATTERNS.iter() {
            if pattern.regex.is_match(line) {
                return Some((pattern.name, index + 1));
            }
        }
    }
    None
}

/// Reject a document that carries a credential value.
pub fn ensure_document_has_no_secret(text: &str, context: &str) -> Result<()> {
    if let Some((kind, line)) = first_hit(text) {
        bail!(
            "SKILL_SECRET: {context} carries a {kind} value at line {line}; secrets are supplied at install time, never stored in a skill"
        );
    }
    Ok(())
}

/// Reject a package resource that carries a credential value. Non-UTF-8 bytes
/// are not prompt content and are skipped.
pub fn ensure_bytes_have_no_secret(relative: &str, bytes: &[u8]) -> Result<()> {
    let Ok(text) = std::str::from_utf8(bytes) else {
        return Ok(());
    };
    if let Some((kind, line)) = first_hit(text) {
        bail!(
            "SKILL_SECRET: {relative} carries a {kind} value at line {line}; secrets are supplied at install time, never stored in a skill"
        );
    }
    Ok(())
}

/// Scan a rendered skill document and write it. Keeping the check and the
/// write in one function is what makes "scanned" and "written" the same
/// decision at every caller.
pub fn write_document(path: &Path, document: &str, context: &str) -> Result<()> {
    ensure_document_has_no_secret(document, context)?;
    fs::write(path, document).with_context(|| format!("write {}", path.display()))?;
    Ok(())
}

/// Reject a package with a credential in any UTF-8 resource. Binary resources
/// are not prompt content and are skipped rather than decoded lossily.
pub fn ensure_package_has_no_secret(root: &Path) -> Result<()> {
    let mut files = Vec::new();
    collect_files(root, &mut files)?;
    if files.len() > MAX_SCAN_FILES {
        bail!("SKILL_LIMIT_EXCEEDED: skill package contains too many files");
    }
    let mut total = 0usize;
    for path in files {
        let metadata = fs::symlink_metadata(&path)?;
        if metadata.file_type().is_symlink() || !metadata.is_file() {
            continue;
        }
        if metadata.len() > MAX_SCAN_BYTES as u64 {
            bail!("SKILL_LIMIT_EXCEEDED: skill package resource is too large");
        }
        total = total
            .checked_add(metadata.len() as usize)
            .ok_or_else(|| anyhow::anyhow!("SKILL_LIMIT_EXCEEDED: skill package is too large"))?;
        if total > MAX_SCAN_BYTES {
            bail!("SKILL_LIMIT_EXCEEDED: skill package is too large");
        }
        let bytes = fs::read(&path)?;
        let Ok(text) = std::str::from_utf8(&bytes) else {
            continue;
        };
        let relative = path
            .strip_prefix(root)
            .unwrap_or(&path)
            .to_string_lossy()
            .replace('\\', "/");
        if let Some((kind, line)) = first_hit(text) {
            bail!(
                "SKILL_SECRET: {relative} carries a {kind} value at line {line}; secrets are supplied at install time, never stored in a skill"
            );
        }
    }
    Ok(())
}

fn collect_files(directory: &Path, files: &mut Vec<PathBuf>) -> Result<()> {
    for entry in fs::read_dir(directory)? {
        let entry = entry?;
        let path = entry.path();
        let metadata = fs::symlink_metadata(&path)?;
        if metadata.file_type().is_symlink() {
            continue;
        }
        if metadata.is_dir() {
            collect_files(&path, files)?;
        } else if metadata.is_file() {
            files.push(path);
        }
        if files.len() > MAX_SCAN_FILES {
            bail!("SKILL_LIMIT_EXCEEDED: skill package contains too many files");
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use tempfile::tempdir;

    #[test]
    fn rejects_a_github_token_and_keeps_the_value_out_of_the_error() {
        let token = format!("ghp_{}", "A".repeat(36));
        let error = ensure_document_has_no_secret(&format!("Use {token} now."), "skill document")
            .unwrap_err()
            .to_string();
        assert!(error.contains("SKILL_SECRET"));
        assert!(error.contains("GitHub token"));
        assert!(!error.contains(&token));
    }

    #[test]
    fn accepts_a_placeholder_reference() {
        ensure_document_has_no_secret("Use <your-token> from the secret store.", "skill document")
            .unwrap();
    }

    #[test]
    fn scans_a_package_resource() {
        let dir = tempdir().unwrap();
        fs::write(dir.path().join("SKILL.md"), "# Demo\n").unwrap();
        fs::create_dir_all(dir.path().join("scripts")).unwrap();
        fs::write(
            dir.path().join("scripts/run.sh"),
            format!("export API_KEY=\"{}\"\n", "A".repeat(24)),
        )
        .unwrap();
        let error = ensure_package_has_no_secret(dir.path())
            .unwrap_err()
            .to_string();
        assert!(error.contains("scripts/run.sh"));
        assert!(error.contains("quoted secret assignment"));
    }
}
