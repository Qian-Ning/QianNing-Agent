//! Pin is an ordering preference. It keeps a skill at the top of the catalog
//! without changing its bytes, its loadability, or its archive state.

use super::*;

pub(super) const PIN_KIND: &str = "skills-pin";

/// The one catalog order: pinned first, then display name, then id. Both
/// `list` and the effective catalog use it so pinning cannot disagree with
/// itself between the two views.
pub(super) fn sort_records(records: &mut [UserSkillRecord]) {
    records.sort_by(|a, b| {
        b.pinned
            .cmp(&a.pinned)
            .then_with(|| a.name.to_lowercase().cmp(&b.name.to_lowercase()))
            .then(a.id.cmp(&b.id))
    });
}

impl UserSkillRegistry {
    pub(super) fn is_pinned(
        &self,
        level: CapabilityLevel,
        id: &str,
        project_path: Option<&str>,
    ) -> bool {
        !self.pin.enabled(PIN_KIND, level, id, project_path)
    }

    pub(super) fn prune_pinned(
        &mut self,
        level: CapabilityLevel,
        project_path: Option<&str>,
        ids: &HashSet<String>,
    ) -> Result<()> {
        self.pin.prune(PIN_KIND, level, project_path, ids)
    }

    pub fn set_pinned(
        &mut self,
        id: &str,
        pinned: bool,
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
        self.pin
            .set_enabled(PIN_KIND, record_level, &record.id, owner, !pinned)?;
        self.find(&record.id, Some(record_level), project_path)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use tempfile::tempdir;

    #[test]
    fn pinned_skills_sort_before_the_rest_and_the_flag_survives() {
        let app = tempdir().unwrap();
        let project = Some(app.path().to_string_lossy().to_string());
        let mut registry = UserSkillRegistry::new(app.path());
        for name in ["Zebra", "Alpha"] {
            registry
                .create(UserSkillInput {
                    name: Some(name.into()),
                    level: Some("project".into()),
                    project_path: project.clone(),
                    body: Some("Do the thing.".into()),
                    ..Default::default()
                })
                .unwrap();
        }
        let projected = registry
            .list(CapabilityLevel::Project, project.as_deref())
            .unwrap();
        let zebra = projected
            .iter()
            .find(|record| record.name == "Zebra")
            .unwrap();
        let pinned = registry
            .set_pinned(
                &zebra.id,
                true,
                Some(CapabilityLevel::Project),
                project.as_deref(),
            )
            .unwrap()
            .unwrap();
        assert!(pinned.pinned);
        let ordered = registry
            .list(CapabilityLevel::Project, project.as_deref())
            .unwrap();
        assert_eq!(ordered[0].name, "Zebra");

        let mut reopened = UserSkillRegistry::new(app.path());
        let ordered = reopened
            .list(CapabilityLevel::Project, project.as_deref())
            .unwrap();
        assert_eq!(ordered[0].name, "Zebra");
        assert!(ordered[0].pinned);
    }
}
