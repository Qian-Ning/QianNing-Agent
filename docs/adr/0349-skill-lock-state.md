# ADR 0349: Lock a Skill at the Write Boundary

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers

## Context

Archive answers "keep this skill but stop offering it". Lock answers a different
question: keep this skill exactly as it is while other parts of the catalog keep
changing. A user who has tuned a skill should not lose it to an accidental edit,
a package-resource sync, or a delete.

Lock is local state, like archive. The document must stay editable in an
external editor, and an open editor path must remain valid, so lock cannot be a
filesystem permission or a moved file.

## Decision

1. Add `UserSkillRegistry.lock`, backed by
   `<data dir>/agent-capabilities/skills-lock.json` with kind `skills-lock`. An
   explicit `false` means locked; unlocking removes the key.
2. Project `UserSkillRecord.locked` from that file. A global skill locks once for
   every project; a project skill locks for its own project.
3. Refuse the content-changing writes with `SKILL_LOCKED`:
   - `skills.update`
   - `skills.remove`
   - `write_package_files`
   Archive, enablement, scope, and transfer remain allowed: they change where or
   whether the skill is offered, not the bytes the user protected.
4. `skills.setLocked` is the only way to change the flag, so a locked skill can
   always be unlocked without first editing or deleting it.
5. Lock state prunes with the catalog scan, exactly like archive and enablement.

## Consequences

- A locked skill stays readable, loadable, archivable, and movable; only its
  body, deletion, and package resources are protected.
- Lock is local, not synchronized. A second machine starts unlocked until the
  user locks it there; the document itself is still synchronized.
- Settings disables edit and delete for a locked row and offers unlock in the
  row menu, so the refusal is visible before the user hits it.
- The lock state is another local file to prune; `scan_level` does it beside the
  other two.

## Alternatives considered

- **Store lock in frontmatter.** Rejected: a document edit would silently unlock
  it, and the importer would have to preserve a field it does not own.
- **Filesystem read-only.** Rejected: it breaks external editing and package
  sync in ways the user cannot see from the app.
- **Make lock cover archive and enablement too.** Rejected: those are catalog
  decisions, and a locked skill the user no longer wants offered must remain
  archivable.
