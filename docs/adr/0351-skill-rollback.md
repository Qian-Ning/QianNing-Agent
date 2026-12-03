# ADR 0351: One-Step Skill Rollback

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers

## Context

Update overwrites a skill document in place. A user who edits the wrong skill, or
loses a paragraph to a bad save, has no way back. A full revision browser is a
larger surface than the immediate failure needs: the common request is "put the
last version back".

History must not become catalog content. The skills scan already ignores
subdirectories that do not contain `SKILL.md`, so a hidden `.history/<id>/`
directory can keep versions beside the document without exposing them.

## Decision

1. Before `skills.update` writes, snapshot the current document under
   `<skills root>/.history/<id>/<millis>-<uuid>.md`.
2. Keep at most 10 versions per skill; the oldest are pruned after each
   snapshot.
3. `skills.rollback` restores the newest version through the existing
   secret-scanned write path. It snapshots the current bytes first, so the
   rollback itself can be undone.
4. A locked skill refuses rollback with `SKILL_LOCKED`; a skill with no history
   fails with `SKILL_NO_HISTORY`.
5. Deleting a skill removes its history directory, so a later skill reusing the
   id cannot inherit a previous owner's versions.
6. Settings exposes one menu item, "Restore previous version", and reloads the
   list after the call. There is no version browser in this slice.

## Consequences

- A bad save is reversible without leaving the app; a second rollback returns to
  the state before the first rollback.
- The history is local to the skills root and not synchronized. A second machine
  has no versions until it edits there.
- Snapshotting before every update costs one document copy and up to ten copies
  per skill; the document cap bounds each copy.
- A rename inside the restored document can change the catalog id. The list is
  reloaded from the host, so the UI follows the new record rather than assuming
  the old id.
- History is not a general version control system; it is a bounded undo for the
  update path.

## Alternatives considered

- **Store versions in SQLite.** Rejected: the document remains the source of
  truth and history beside it needs no schema migration or cross-version reader.
- **Keep every version forever.** Rejected: an update loop would grow the data
  directory without bound; ten is enough for the failure this addresses.
- **Expose a version browser first.** Rejected: it expands the scope into
  listing, diffing, and naming before the one action users need exists.
