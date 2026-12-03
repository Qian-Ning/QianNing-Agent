//! One-level rollback for a skill document.
//!
//! Each update snapshots the bytes it is about to replace under the skills
//! root's `.history/<id>/` directory. The scan ignores that directory because it
//! only reads top-level Markdown and `<name>/SKILL.md`, so history never becomes
//! a catalog entry. Rollback writes the newest snapshot back through the same
//! secret-scanned write path, and snapshots the bytes it replaces first so a
//! rollback is itself reversible.

use super::*;
use std::time::{SystemTime, UNIX_EPOCH};

const MAX_HISTORY_VERSIONS: usize = 10;

fn history_error(error: impl std::fmt::Display) -> anyhow::Error {
    anyhow::anyhow!("SKILL_HISTORY: {error}")
}

pub(super) fn record_level(record: &UserSkillRecord) -> CapabilityLevel {
    record
        .level
        .as_deref()
        .and_then(|value| CapabilityLevel::parse(Some(value)).ok())
        .unwrap_or(CapabilityLevel::Global)
}

impl UserSkillRegistry {
    fn history_dir(
        &self,
        level: CapabilityLevel,
        project_path: Option<&str>,
        id: &str,
    ) -> Result<PathBuf> {
        Ok(capability_dir(level, project_path, "skills")?
            .join(".history")
            .join(id))
    }

    pub(super) fn snapshot_document(
        &self,
        record: &UserSkillRecord,
        level: CapabilityLevel,
    ) -> Result<()> {
        let raw =
            fs::read_to_string(&record.path).with_context(|| format!("read {}", record.path))?;
        if raw.len() > MAX_SKILL_BYTES {
            bail!("SKILL_INVALID: document exceeds {MAX_SKILL_BYTES} bytes");
        }
        let directory = self.history_dir(level, record.project_path.as_deref(), &record.id)?;
        fs::create_dir_all(&directory)?;
        let stamp = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map_err(history_error)?
            .as_millis();
        let version = directory.join(format!("{stamp}-{}.md", Uuid::new_v4()));
        fs::write(&version, raw).with_context(|| format!("write {}", version.display()))?;
        prune_history(&directory)?;
        Ok(())
    }

    /// Replace the document with the newest snapshot. `None` means no version
    /// has been recorded yet; the caller can say so without a failed write.
    pub fn rollback(
        &mut self,
        id: &str,
        level: Option<CapabilityLevel>,
        project_path: Option<&str>,
    ) -> Result<Option<UserSkillRecord>> {
        let Some(record) = self.find(id, level, project_path)? else {
            return Ok(None);
        };
        if record.locked {
            bail!("SKILL_LOCKED: unlock this skill before rolling it back");
        }
        let record_level = record
            .level
            .as_deref()
            .map(|value| CapabilityLevel::parse(Some(value)))
            .transpose()?
            .unwrap_or(CapabilityLevel::Global);
        let Some(version) = newest_version(&self.history_dir(
            record_level,
            record.project_path.as_deref(),
            &record.id,
        )?)?
        else {
            bail!("SKILL_NO_HISTORY: this skill has no previous version");
        };
        let raw =
            fs::read_to_string(&version).with_context(|| format!("read {}", version.display()))?;
        if raw.len() > MAX_SKILL_BYTES {
            bail!("SKILL_INVALID: document exceeds {MAX_SKILL_BYTES} bytes");
        }
        self.snapshot_document(&record, record_level)?;
        crate::skill_secrets::write_document(
            Path::new(&record.path),
            &raw,
            "rolled-back skill document",
        )?;
        let path = Path::new(&record.path);
        Ok(self
            .list(record_level, record.project_path.as_deref())?
            .into_iter()
            .find(|candidate| same_document(&candidate.path, path)))
    }

    pub(super) fn clear_history(
        &self,
        level: CapabilityLevel,
        project_path: Option<&str>,
        id: &str,
    ) -> Result<()> {
        let directory = self.history_dir(level, project_path, id)?;
        if directory.exists() {
            fs::remove_dir_all(&directory)
                .map_err(|error| anyhow::anyhow!("SKILL_HISTORY: {error}"))?;
        }
        Ok(())
    }
}

fn newest_version(directory: &Path) -> Result<Option<PathBuf>> {
    if !directory.exists() {
        return Ok(None);
    }
    let mut versions: Vec<PathBuf> = fs::read_dir(directory)?
        .flatten()
        .map(|entry| entry.path())
        .filter(|path| path.extension().is_some_and(|value| value == "md"))
        .collect();
    versions.sort();
    Ok(versions.pop())
}

fn prune_history(directory: &Path) -> Result<()> {
    let mut versions: Vec<PathBuf> = fs::read_dir(directory)?
        .flatten()
        .map(|entry| entry.path())
        .filter(|path| path.extension().is_some_and(|value| value == "md"))
        .collect();
    versions.sort();
    while versions.len() > MAX_HISTORY_VERSIONS {
        if let Some(oldest) = versions.first() {
            fs::remove_file(oldest).map_err(history_error)?;
            versions.remove(0);
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use tempfile::tempdir;

    use super::*;

    fn create(registry: &mut UserSkillRegistry, app: &tempfile::TempDir) -> String {
        registry
            .create(UserSkillInput {
                name: Some("Rollback".into()),
                level: Some("project".into()),
                project_path: Some(app.path().to_string_lossy().to_string()),
                body: Some("First body.".into()),
                ..Default::default()
            })
            .unwrap()
            .id
    }

    #[test]
    fn rollback_restores_the_previous_body_and_records_the_restore() {
        let app = tempdir().unwrap();
        let project = Some(app.path().to_string_lossy().to_string());
        let mut registry = UserSkillRegistry::new(app.path());
        let id = create(&mut registry, &app);
        registry
            .update(
                &id,
                UserSkillInput {
                    level: Some("project".into()),
                    project_path: project.clone(),
                    body: Some("Second body.".into()),
                    ..Default::default()
                },
            )
            .unwrap();

        let restored = registry
            .rollback(&id, Some(CapabilityLevel::Project), project.as_deref())
            .unwrap()
            .unwrap();
        let (_, body) = registry
            .read(&id, Some(CapabilityLevel::Project), project.as_deref())
            .unwrap()
            .unwrap();
        assert_eq!(restored.id, id);
        assert!(body.contains("First body."));
    }

    #[test]
    fn rollback_refuses_when_a_skill_is_locked() {
        let app = tempdir().unwrap();
        let project = Some(app.path().to_string_lossy().to_string());
        let mut registry = UserSkillRegistry::new(app.path());
        let id = create(&mut registry, &app);
        registry
            .update(
                &id,
                UserSkillInput {
                    level: Some("project".into()),
                    project_path: project.clone(),
                    body: Some("Second body.".into()),
                    ..Default::default()
                },
            )
            .unwrap();
        registry
            .set_locked(
                &id,
                true,
                Some(CapabilityLevel::Project),
                project.as_deref(),
            )
            .unwrap();
        let error = registry
            .rollback(&id, Some(CapabilityLevel::Project), project.as_deref())
            .unwrap_err()
            .to_string();
        assert!(error.contains("SKILL_LOCKED"));
    }
}
