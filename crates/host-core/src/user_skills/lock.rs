//! Lock is a stored preference beside archive. It does not change the
//! document; it makes the destructive write paths refuse until the user
//! unlocks the skill.

use super::*;

pub(super) const LOCK_KIND: &str = "skills-lock";

impl UserSkillRegistry {
    pub(super) fn is_locked(
        &self,
        level: CapabilityLevel,
        id: &str,
        project_path: Option<&str>,
    ) -> bool {
        !self.lock.enabled(LOCK_KIND, level, id, project_path)
    }

    pub(super) fn prune_locked(
        &mut self,
        level: CapabilityLevel,
        project_path: Option<&str>,
        ids: &HashSet<String>,
    ) -> Result<()> {
        self.lock.prune(LOCK_KIND, level, project_path, ids)
    }

    pub fn set_locked(
        &mut self,
        id: &str,
        locked: bool,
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
        self.lock
            .set_enabled(LOCK_KIND, record_level, &record.id, owner, !locked)?;
        self.find(&record.id, Some(record_level), project_path)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use tempfile::tempdir;

    fn skill(registry: &mut UserSkillRegistry, app: &tempfile::TempDir) -> String {
        registry
            .create(UserSkillInput {
                name: Some("Locked".into()),
                level: Some("project".into()),
                project_path: Some(app.path().to_string_lossy().to_string()),
                body: Some("Do the thing.".into()),
                ..Default::default()
            })
            .unwrap()
            .id
    }

    #[test]
    fn lock_blocks_update_and_remove_until_unlocked() {
        let app = tempdir().unwrap();
        let project = Some(app.path().to_string_lossy().to_string());
        let mut registry = UserSkillRegistry::new(app.path());
        let id = skill(&mut registry, &app);
        let locked = registry
            .set_locked(
                &id,
                true,
                Some(CapabilityLevel::Project),
                project.as_deref(),
            )
            .unwrap()
            .unwrap();
        assert!(locked.locked);

        let update = registry.update(
            &id,
            UserSkillInput {
                level: Some("project".into()),
                project_path: project.clone(),
                body: Some("Changed.".into()),
                ..Default::default()
            },
        );
        assert!(update.unwrap_err().to_string().contains("SKILL_LOCKED"));
        let remove = registry.remove(&id, Some(CapabilityLevel::Project), project.as_deref());
        assert!(remove.unwrap_err().to_string().contains("SKILL_LOCKED"));

        let unlocked = registry
            .set_locked(
                &id,
                false,
                Some(CapabilityLevel::Project),
                project.as_deref(),
            )
            .unwrap()
            .unwrap();
        assert!(!unlocked.locked);
        assert!(registry
            .remove(&id, Some(CapabilityLevel::Project), project.as_deref())
            .unwrap());
    }

    #[test]
    fn lock_survives_a_new_registry() {
        let app = tempdir().unwrap();
        let project = Some(app.path().to_string_lossy().to_string());
        let mut registry = UserSkillRegistry::new(app.path());
        let id = skill(&mut registry, &app);
        registry
            .set_locked(
                &id,
                true,
                Some(CapabilityLevel::Project),
                project.as_deref(),
            )
            .unwrap();

        let mut reopened = UserSkillRegistry::new(app.path());
        assert!(reopened
            .list(CapabilityLevel::Project, project.as_deref())
            .unwrap()
            .iter()
            .any(|record| record.id == id && record.locked));
    }
}
