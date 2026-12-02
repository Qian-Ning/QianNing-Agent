# ADR 0347: Reject Embedded Secrets at the Skill Write Boundary

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers

## Context

`scripts/check-skill-provenance.mjs` rejects credential-shaped values in the
repository, but a skill becomes local state through a different door:
`skills.import`, `skills.create`, `skills.update`, and package resources written
by config sync. A user can paste a token into a skill document, or import a
directory whose script carries one. The document is prompt content; the model
reads it on the next load. A CI-only check never sees that copy.

The host already validates size, path traversal, symlinks, and package shape at
these boundaries. The missing check is content.

## Decision

1. Add `crates/host-core/src/skill_secrets.rs` with the same credential shapes
   as the repository check: AWS access key, GitHub token, `sk-` API key, Slack
   token, Google API key, private-key header, and a quoted 20+ character secret
   assignment.
2. Run it before writing local state in:
   - `skills.create` and `skills.update` on the rendered document;
   - `skills.import` on a file source;
   - `skills.import` on a directory source, including every UTF-8 resource;
   - `write_package_files` on every UTF-8 resource.
3. Error with `SKILL_SECRET`, the credential kind, and the line (or package
   relative path and line). Never include the value.
4. Skip non-UTF-8 resources rather than decoding them lossily; they are not
   prompt content. Keep the existing package file-count and byte caps.
5. Placeholders such as `<your-token>` remain legal. The patterns match values,
   not references.

## Consequences

- A credential-bearing skill is refused before the file, package, or config-sync
  resource is written.
- The same shape list now lives in two languages, one for repository CI and one
  for the host boundary. They are intentionally separate: the script lane has no
  install and the Rust host cannot import it. A future change must update both.
- Existing skills are not rewritten or deleted; the guard only runs on a write.
- The scanner reads at most the existing package limits, so a hostile import
  cannot turn the check into an unbounded read.

## Alternatives considered

- **Only check the document, not package resources.** Rejected: a copied
  directory is installed as a unit; a secret in its script is still a secret the
  user did not mean to import.
- **Redact and keep the document.** Rejected for the same reason as the
  repository rule: a redacted example is still an example built around a secret.
- **Put the shape list in a shared JSON file.** Rejected for this slice: the CI
  lane deliberately imports only `node:fs`/`node:path`, and the Rust host should
  not depend on a repository file at runtime.
