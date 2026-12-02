//! Archive is a stored preference, not a moved document. The document stays
//! where it is, so the path in an open editor and the package next to it stay
//! valid; only the model-facing catalog excludes it.

use super::*;

pub(super) const ARCHIVE_KIND: &str = "skills-archive";

impl UserSkillRegistry {
    pub(super) fn prune_archived(
        &mut self,
        level: CapabilityLevel,
        project_path: Option<&str>,
        ids: &HashSet<String>,
    ) -> Result<()> {
        self.archive.prune(ARCHIVE_KIND, level, project_path, ids)
    }

    pub(super) fn is_archived(
        &self,
        level: CapabilityLevel,
        id: &str,
        project_path: Option<&str>,
    ) -> bool {
        !self.archive.enabled(ARCHIVE_KIND, level, id, project_path)
    }

    /// Archive or restore one skill at the level it lives on.
    ///
    /// The state file uses the same shape as `enabled`, with the opposite
    /// meaning: an explicit `false` in `skills-archive.json` means archived.
    /// Restoring removes the entry, so a fresh skill is never archived by
    /// default.
    pub fn set_archived(
        &mut self,
        id: &str,
        archived: bool,
        level: Option<CapabilityLevel>,
        project_path: Option<&str>,
    ) -> Result<Option<UserSkillRecord>> {
        let Some(record) = self.find(id, level, project_path)? else {
            return Ok(None);
        };
        let record_level = record
            .level
            .as_deref()
            .map(|value| CapabilityLevel::parse(Some(value)))
            .transpose()?
            .unwrap_or(CapabilityLevel::Global);
        let owner = if record_level == CapabilityLevel::Project {
            project_path.or(record.project_path.as_deref())
        } else {
            None
        };
        self.archive
            .set_enabled(ARCHIVE_KIND, record_level, &record.id, owner, !archived)?;
        self.find(&record.id, Some(record_level), project_path)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use tempfile::tempdir;

    fn make_skill(registry: &mut UserSkillRegistry, app: &tempfile::TempDir) -> String {
        registry
            .create(UserSkillInput {
                name: Some("Curated".into()),
                level: Some("project".into()),
                project_path: Some(app.path().to_string_lossy().to_string()),
                body: Some("Do the thing.".into()),
                ..Default::default()
            })
            .unwrap()
            .id
    }

    #[test]
    fn archive_hides_a_skill_and_restore_brings_it_back() {
        let app = tempdir().unwrap();
        let project = Some(app.path().to_string_lossy().to_string());
        let mut registry = UserSkillRegistry::new(app.path());
        let id = make_skill(&mut registry, &app);
        assert!(registry
            .active_for(project.as_deref())
            .unwrap()
            .iter()
            .any(|record| record.id == id));

        let archived = registry
            .set_archived(
                &id,
                true,
                Some(CapabilityLevel::Project),
                project.as_deref(),
            )
            .unwrap()
            .unwrap();
        assert!(archived.archived);
        assert!(!registry
            .active_for(project.as_deref())
            .unwrap()
            .iter()
            .any(|record| record.id == id));
        assert!(registry
            .list(CapabilityLevel::Project, project.as_deref())
            .unwrap()
            .iter()
            .any(|record| record.id == id && record.archived));

        let restored = registry
            .set_archived(
                &id,
                false,
                Some(CapabilityLevel::Project),
                project.as_deref(),
            )
            .unwrap()
            .unwrap();
        assert!(!restored.archived);
        assert!(registry
            .active_for(project.as_deref())
            .unwrap()
            .iter()
            .any(|record| record.id == id));
    }

    #[test]
    fn archive_survives_a_new_registry() {
        let app = tempdir().unwrap();
        let project = Some(app.path().to_string_lossy().to_string());
        let mut registry = UserSkillRegistry::new(app.path());
        let id = make_skill(&mut registry, &app);
        registry
            .set_archived(
                &id,
                true,
                Some(CapabilityLevel::Project),
                project.as_deref(),
            )
            .unwrap();

        let mut reopened = UserSkillRegistry::new(app.path());
        assert!(!reopened
            .active_for(project.as_deref())
            .unwrap()
            .iter()
            .any(|record| record.id == id));
        assert!(reopened
            .list(CapabilityLevel::Project, project.as_deref())
            .unwrap()
            .iter()
            .any(|record| record.id == id && record.archived));
    }
}
