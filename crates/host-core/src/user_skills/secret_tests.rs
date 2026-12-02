use super::*;

#[test]
fn import_rejects_a_credential_in_the_document() {
    let app = tempdir().unwrap();
    let source = app.path().join("incoming.md");
    let token = format!("ghp_{}", "A".repeat(36));
    let raw = format!("---\nname: Leaky\n---\n\nUse {token} here.\n");
    fs::write(&source, &raw).unwrap();
    let mut registry = UserSkillRegistry::new(app.path());
    let error = registry
        .import(
            source.to_str().unwrap(),
            input("Leaky", "project", Some(app.path().to_str().unwrap())),
        )
        .unwrap_err()
        .to_string();
    assert!(error.contains("SKILL_SECRET"));
    assert!(error.contains("GitHub token"));
    assert!(!error.contains(&token));
    assert!(!app.path().join(".agents/skills/leaky.md").exists());
}

#[test]
fn import_directory_rejects_a_credential_in_a_resource() {
    let app = tempdir().unwrap();
    let source = app.path().join("incoming");
    fs::create_dir_all(source.join("scripts")).unwrap();
    fs::write(
        source.join("SKILL.md"),
        "---\nname: Leaky package\n---\n\nDo it.\n",
    )
    .unwrap();
    fs::write(
        source.join("scripts/run.sh"),
        format!("export API_KEY=\"{}\"\n", "A".repeat(24)),
    )
    .unwrap();
    let mut registry = UserSkillRegistry::new(app.path());
    let error = registry
        .import(
            source.to_str().unwrap(),
            input(
                "Leaky package",
                "project",
                Some(app.path().to_str().unwrap()),
            ),
        )
        .unwrap_err()
        .to_string();
    assert!(error.contains("SKILL_SECRET"));
    assert!(error.contains("scripts/run.sh"));
    assert!(!app.path().join(".agents/skills/leaky-package").exists());
}

#[test]
fn create_rejects_a_credential_in_the_body() {
    let app = tempdir().unwrap();
    let token = format!("ghp_{}", "A".repeat(36));
    let mut registry = UserSkillRegistry::new(app.path());
    let mut payload = input("Leaky", "project", Some(app.path().to_str().unwrap()));
    payload.body = Some(format!("Use {token} here."));
    let error = registry.create(payload).unwrap_err().to_string();
    assert!(error.contains("SKILL_SECRET"), "{error}");
    assert!(!error.contains(&token));
    assert!(!app.path().join(".agents/skills/leaky.md").exists());
}

#[test]
fn update_rejects_a_credential_and_keeps_the_old_body() {
    let app = tempdir().unwrap();
    let mut registry = UserSkillRegistry::new(app.path());
    let record = registry
        .create(input("Safe", "project", Some(app.path().to_str().unwrap())))
        .unwrap();
    let token = format!("ghp_{}", "A".repeat(36));
    let error = registry
        .update(
            &record.id,
            UserSkillInput {
                level: Some("project".into()),
                project_path: Some(app.path().to_str().unwrap().to_string()),
                body: Some(format!("Use {token} here.")),
                ..Default::default()
            },
        )
        .unwrap_err()
        .to_string();
    assert!(error.contains("SKILL_SECRET"));
    assert!(!error.contains(&token));
    let (_, body) = registry
        .read(
            &record.id,
            Some(CapabilityLevel::Project),
            Some(app.path().to_str().unwrap()),
        )
        .unwrap()
        .unwrap();
    assert_eq!(body.trim(), "Do the thing.");
}
