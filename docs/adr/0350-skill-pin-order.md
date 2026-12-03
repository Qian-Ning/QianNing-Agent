# ADR 0350: Pin a Skill as a Catalog Order

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers

## Context

Archive and lock protect a skill's availability and bytes. Pin answers a third
question: which of the available skills should the reader see first? A pinned
skill is still ordinary prompt content and still loadable; only its position in
`skills.list` and `skills.active` changes.

Pin has to be local state for the same reason as archive and lock: the document
must stay portable, and an external editor must be able to rewrite it without
the app losing the preference.

## Decision

1. Add `UserSkillRegistry.pin`, backed by
   `<data dir>/agent-capabilities/skills-pin.json` with kind `skills-pin`.
   An explicit `false` means pinned; unpinning removes the key.
2. Project `UserSkillRecord.pinned` from that file. A global skill pins once for
   every project; a project skill pins for its own project.
3. One ordering function, `pin::sort_records`, sorts pinned first, then display
   name, then id. Both `skills.list` and the effective catalog use it, so the two
   views cannot disagree.
4. `skills.setPinned` is the only write. Pin does not change the document,
   enablement, archive state, lock state, or scope.
5. Pin state prunes with the catalog scan, beside the other three state files.

## Consequences

- A pinned skill is more visible to the model and to the reader; it is not
  granted any permission or loaded without a match.
- Pin is local and not synchronized; the document is still synchronized.
- The catalog's order now depends on local state. A prompt-cache test that
  assumes pure name order must order by the projected list, not by a raw
  directory scan.
- The fourth state file adds one more prune target; `scan_level` owns it.

## Alternatives considered

- **Use archive as the only catalog preference.** Rejected: archive removes the
  skill from the catalog, while pin keeps it loadable and only moves it.
- **Sort by usage count from `skill-usage.json`.** Rejected for this slice:
  usage is evidence for a human curator, not a stable ordering contract, and a
  skill with no usage would jump around as counts change.
- **Store pin in frontmatter.** Rejected: a document edit would silently change
  ordering, and the importer would have to preserve a field it does not own.
