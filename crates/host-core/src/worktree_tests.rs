//! Git lifecycle tests for opt-in conversation worktrees.

use super::*;

use crate::sessions::{create_session_with_options, SessionCreateOptions};
use std::path::Path;
use std::process::Command;

fn git(dir: &Path, args: &[&str]) {
    let output = Command::new("git")
        .current_dir(dir)
        .args(args)
        .output()
        .unwrap_or_else(|error| panic!("git {}: {error}", args.join(" ")));
    assert!(
        output.status.success(),
        "git {} failed: {}",
        args.join(" "),
        String::from_utf8_lossy(&output.stderr)
    );
}

fn repo(dir: &Path) {
    std::fs::create_dir_all(dir).unwrap();
    git(dir, &["init", "-b", "main"]);
    git(dir, &["config", "user.email", "test@example.com"]);
    git(dir, &["config", "user.name", "Test"]);
    std::fs::write(dir.join("README.md"), "base\n").unwrap();
    git(dir, &["add", "README.md"]);
    git(dir, &["commit", "-m", "base"]);
}

fn create(db: &Database, project: &Path) -> crate::sessions::SessionSummary {
    create_session_with_options(
        db,
        SessionCreateOptions {
            title: Some("Worktree task".into()),
            project_path: Some(project.to_string_lossy().into_owned()),
            worktree: true,
            worktree_base: None,
            ..Default::default()
        },
    )
    .unwrap()
}

#[test]
fn worktree_lifecycle_merges_into_the_real_project() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");
    assert_eq!(worktree.state, STATE_ACTIVE);

    std::fs::write(Path::new(&worktree.path).join("feature.txt"), "work\n").unwrap();
    let preview = diff(&db, &session.id, 1_000_000).unwrap().unwrap();
    assert!(preview.diff.contains("+work"));
    assert!(!preview.truncated);
    let capped = diff(&db, &session.id, 20).unwrap().unwrap();
    assert!(capped.truncated);
    let status = status(&db, &session.id).unwrap().unwrap();
    assert!(status.files.iter().any(|file| file == "feature.txt"));
    assert!(status.can_merge);
    assert!(!Path::new(&project).join("feature.txt").exists());

    let merged = merge(&db, &session.id, "test feature").unwrap();
    assert_eq!(merged.state, STATE_MERGED);
    assert_eq!(
        std::fs::read_to_string(project.join("feature.txt"))
            .unwrap()
            .trim(),
        "work"
    );
    assert!(!Path::new(&worktree.path).exists());
}

#[test]
fn apply_copies_changes_without_committing_or_removing_the_checkout() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");
    std::fs::write(Path::new(&worktree.path).join("README.md"), "base\nwork\n").unwrap();
    std::fs::write(Path::new(&worktree.path).join("feature.txt"), "new file\n").unwrap();

    let applied = apply(&db, &session.id).unwrap();
    assert_eq!(applied.files, 2);
    assert_eq!(
        std::fs::read_to_string(project.join("README.md"))
            .unwrap()
            .replace("\r\n", "\n"),
        "base\nwork\n"
    );
    assert_eq!(
        std::fs::read_to_string(project.join("feature.txt"))
            .unwrap()
            .replace("\r\n", "\n"),
        "new file\n"
    );
    let status_text = git_stdout(&project, &["status", "--porcelain"]).unwrap();
    assert!(status_text.contains("README.md"));
    assert!(status_text.contains("feature.txt"));
    assert_eq!(
        git_stdout(&project, &["log", "-1", "--pretty=%s"]).unwrap(),
        "base"
    );
    assert!(Path::new(&worktree.path).is_dir());
    assert_eq!(find(&db, &session.id).unwrap().unwrap().state, STATE_ACTIVE);
}

#[test]
fn missing_checkout_is_marked_orphaned_on_boot() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    let db_path = dir.path().join("test.sqlite");
    let session_id = {
        let db = Database::open(&db_path).unwrap();
        let session = create(&db, &project);
        let worktree = session.worktree.expect("worktree metadata");
        std::fs::remove_dir_all(&worktree.path).unwrap();
        session.id
    };

    let db = Database::open(&db_path).unwrap();
    let worktree = find(&db, &session_id).unwrap().unwrap();
    assert_eq!(worktree.state, STATE_ORPHANED);
}

#[test]
fn explicit_base_branch_is_checked_out_and_recorded() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    git(&project, &["checkout", "-b", "feature"]);
    std::fs::write(project.join("feature.txt"), "from feature\n").unwrap();
    git(&project, &["add", "feature.txt"]);
    git(&project, &["commit", "-m", "feature"]);
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create_session_with_options(
        &db,
        SessionCreateOptions {
            title: Some("base test".into()),
            project_path: Some(project.to_string_lossy().into_owned()),
            worktree: true,
            worktree_base: Some("feature".into()),
            ..Default::default()
        },
    )
    .unwrap();
    let worktree = session.worktree.expect("worktree metadata");
    assert_eq!(worktree.base_branch, "feature");
    assert_eq!(
        std::fs::read_to_string(Path::new(&worktree.path).join("feature.txt"))
            .unwrap()
            .replace("\r\n", "\n"),
        "from feature\n"
    );
}

#[test]
fn remote_tracking_base_branch_is_accepted() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    git(&project, &["checkout", "-b", "develop"]);
    std::fs::write(project.join("remote.txt"), "from origin\n").unwrap();
    git(&project, &["add", "remote.txt"]);
    git(&project, &["commit", "-m", "develop"]);
    let develop = git_stdout(&project, &["rev-parse", "HEAD"]).unwrap();
    git(
        &project,
        &["update-ref", "refs/remotes/origin/develop", &develop],
    );
    git(&project, &["checkout", "main"]);

    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create_session_with_options(
        &db,
        SessionCreateOptions {
            title: Some("remote base".into()),
            project_path: Some(project.to_string_lossy().into_owned()),
            worktree: true,
            worktree_base: Some("origin/develop".into()),
            ..Default::default()
        },
    )
    .unwrap();
    let worktree = session.worktree.expect("worktree metadata");
    assert_eq!(worktree.base_branch, "origin/develop");
    assert_eq!(worktree.base_commit, develop);
    assert_eq!(
        std::fs::read_to_string(Path::new(&worktree.path).join("remote.txt"))
            .unwrap()
            .replace("\r\n", "\n"),
        "from origin\n"
    );
}

#[test]
fn missing_base_branch_rejects_session_creation() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let result = create_session_with_options(
        &db,
        SessionCreateOptions {
            title: Some("base test".into()),
            project_path: Some(project.to_string_lossy().into_owned()),
            worktree: true,
            worktree_base: Some("missing".into()),
            ..Default::default()
        },
    );
    assert!(result.is_err());
    assert_eq!(crate::sessions::session_count(&db).unwrap(), 0);
}

#[test]
fn orphaned_checkout_metadata_can_be_forgotten() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");
    std::fs::remove_dir_all(&worktree.path).unwrap();
    let status = status(&db, &session.id).unwrap().expect("worktree status");
    assert_eq!(status.worktree.state, STATE_ORPHANED);

    forget_orphaned(&db, &session.id).unwrap();
    assert!(find(&db, &session.id).unwrap().is_none());
    assert!(!Path::new(&worktree.path).exists());
}

#[test]
fn reappearing_orphan_checkout_is_not_forgotten() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");
    std::fs::remove_dir_all(&worktree.path).unwrap();
    status(&db, &session.id).unwrap().expect("worktree status");
    std::fs::create_dir_all(&worktree.path).unwrap();

    assert!(forget_orphaned(&db, &session.id).is_err());
    assert!(find(&db, &session.id).unwrap().is_some());
}

#[test]
fn no_ff_merge_creates_a_merge_commit() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");
    std::fs::write(Path::new(&worktree.path).join("feature.txt"), "change\n").unwrap();

    let merged = merge_with_mode(&db, &session.id, "merge without squash", MERGE_NO_FF).unwrap();
    assert_eq!(merged.state, STATE_MERGED);
    assert_eq!(
        std::fs::read_to_string(project.join("feature.txt"))
            .unwrap()
            .replace("\r\n", "\n"),
        "change\n"
    );
    let parents = git_stdout(&project, &["show", "-s", "--format=%P", "HEAD"]).unwrap();
    assert_eq!(parents.split_whitespace().count(), 2);
    assert!(!Path::new(&worktree.path).exists());
}

#[test]
fn env_handoff_copies_only_the_fixed_allowlist() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    std::fs::write(project.join(".env"), "TOKEN=local\n").unwrap();
    std::fs::write(project.join(".env.local"), "DEBUG=1\n").unwrap();
    std::fs::write(project.join(".env.example"), "TOKEN=example\n").unwrap();
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");

    let copied = copy_env_files(&db, &session.id).unwrap();
    assert_eq!(copied, vec![".env".to_string(), ".env.local".to_string()]);
    assert_eq!(
        std::fs::read_to_string(Path::new(&worktree.path).join(".env")).unwrap(),
        "TOKEN=local\n"
    );
    assert!(!Path::new(&worktree.path).join(".env.example").exists());
    assert_eq!(
        std::fs::read_to_string(project.join(".env")).unwrap(),
        "TOKEN=local\n"
    );

    // A second explicit request leaves the already-present checkout files alone.
    assert!(copy_env_files(&db, &session.id).unwrap().is_empty());
}

#[test]
fn env_handoff_files_stay_out_of_the_merge() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    std::fs::write(project.join(".gitignore"), ".env\n.env.local\n").unwrap();
    git(&project, &["add", ".gitignore"]);
    git(&project, &["commit", "-m", "ignore env"]);
    std::fs::write(project.join(".env"), "TOKEN=local\n").unwrap();
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");
    copy_env_files(&db, &session.id).unwrap();

    let status = Command::new("git")
        .current_dir(&worktree.path)
        .args(["status", "--porcelain"])
        .output()
        .unwrap();
    assert!(!String::from_utf8_lossy(&status.stdout).contains(".env"));

    std::fs::write(Path::new(&worktree.path).join("feature.txt"), "change\n").unwrap();
    merge(&db, &session.id, "merge env test").unwrap();
    assert_eq!(
        std::fs::read_to_string(project.join(".env")).unwrap(),
        "TOKEN=local\n"
    );

    let log = Command::new("git")
        .current_dir(&project)
        .args(["show", "--name-only", "--format=", "HEAD"])
        .output()
        .unwrap();
    assert!(!String::from_utf8_lossy(&log.stdout).contains(".env"));
}

#[cfg(unix)]
#[test]
fn env_handoff_never_writes_through_a_symlink() {
    use std::os::unix::fs::symlink;

    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    std::fs::write(project.join(".env"), "TOKEN=local\n").unwrap();
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");
    let outside = dir.path().join("outside.env");
    std::fs::write(&outside, "TOKEN=untouched\n").unwrap();
    symlink(&outside, Path::new(&worktree.path).join(".env")).unwrap();

    assert!(copy_env_files(&db, &session.id).unwrap().is_empty());
    assert_eq!(
        std::fs::read_to_string(&outside).unwrap(),
        "TOKEN=untouched\n"
    );
}

#[test]
fn active_worktree_session_cannot_be_moved_to_another_project() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    let other = dir.path().join("other");
    repo(&project);
    std::fs::create_dir_all(&other).unwrap();
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);

    let outcome =
        crate::sessions::move_session_project(&db, &session.id, other.to_string_lossy().as_ref())
            .unwrap();
    assert!(matches!(
        outcome,
        crate::sessions::MoveSessionProjectResult::Worktree
    ));
}

#[test]
fn worktree_discard_removes_the_checkout_and_branch() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("project");
    repo(&project);
    let db = Database::open(&dir.path().join("test.sqlite")).unwrap();
    let session = create(&db, &project);
    let worktree = session.worktree.expect("worktree metadata");
    std::fs::write(Path::new(&worktree.path).join("scratch.txt"), "x\n").unwrap();

    let discarded = discard(&db, &session.id).unwrap();
    assert_eq!(discarded.state, STATE_DISCARDED);
    assert!(!Path::new(&worktree.path).exists());
    assert!(!git_ok(&project, &["rev-parse", "--verify", &worktree.branch]).unwrap());
}

#[test]
fn apply_conflict_message_names_the_path() {
    let stderr = "error: patch failed: README.md:1\nerror: README.md: patch does not apply\n";
    assert_eq!(apply_conflict_files(stderr), "README.md");
}
