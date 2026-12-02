# ADR 0348: Archive a Skill as a Stored Preference

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers

## Context

The curator already records which skills the model loads and rejects embedded
secrets, but a user has no way to keep a skill on disk while taking it out of the
model-facing catalog. Deleting it loses the document; switching it off makes a
temporary state look accidental and loses the intent difference between "off for
now" and "kept but not offered".

Archive needs durable state. Moving the document into a hidden directory would
invalidate an open editor path and split package resources from their document.
A second state file reuses the existing `CapabilityState` shape: its values map
already stores disabled entries as explicit `false`, and its `prune`/`forget`
paths already follow the catalog lifecycle.

## Decision

1. Add `UserSkillRegistry.archive`, backed by
   `<data dir>/agent-capabilities/skills-archive.json` with kind
   `skills-archive`. An explicit `false` means archived; restoring removes the
   key, so a new skill starts unarchived.
2. `UserSkillRecord.archived` is projected from that file. `list` keeps archived
   rows so Settings can show and restore them; `active_for` drops them.
3. A global skill archives once for every project (owner `None`); a project skill
   archives for its own project. This mirrors how `enabled` treats a global
   default versus a project override.
4. `skills.setArchived` is the only write. The document stays in place, so the
   path in the editor and every sibling resource remain valid.
5. Archived state prunes with the catalog scan, so deleting a skill does not
   leave an archive entry that would surprise a later skill with the same id.

## Consequences

- Archive is reversible, local, and does not touch the document or its package.
- The state is not portable through config sync, because it is a local
  preference rather than a document property. A restored machine starts with
  every skill unarchived; the document itself is still synchronized.
- `list` now returns rows the model cannot load; a caller that means "what the
  model sees" must use `active_for` (the existing rule for disabled skills).
- The second state file is another surface to keep pruned; `scan_level` does it
  beside the enabled state.

## Alternatives considered

- **Move documents into `skills/.archive`.** Rejected: an open editor path breaks,
  package resources separate from their document, and a restore needs a second
  collision policy.
- **Reuse `enabled: false`.** Rejected: "off" and "kept but not offered" answer
  different questions, and the UI already presents `enabled` as a switch.
- **Store archive in frontmatter.** Rejected: a document edit would silently
  change catalog membership, and the importer would have to preserve a field it
  does not own.
