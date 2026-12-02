# ADR 0346: Curate Skill Usage and Reject Embedded Secrets

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers

## Context

The Skill tool already counted loads, but only for bundled documents. Plugin
and user-authored skills are the entries a curator most needs evidence about:
they are written during use, they change without a release, and they are the
ones most likely to go stale. The provenance gate also checked where a skill
came from, but not whether the document carried a credential value into the
model context.

This is the first curator slice. It makes usage evidence cover every skill and
makes an embedded secret an install-time rejection. Pin/lock, archive, and
rollback need durable per-skill state and a UI; they stay separate changes.

## Decision

1. The Skill tool records a load for the document it actually served, not only
   for a bundled one. The ledger stays local at `skill-usage.json`; nothing is
   uploaded.
2. `scripts/skill-usage-report.mjs` accepts `--stale-days <n>` (default 30) and
   marks a skill stale when its last load is older than that cutoff. The mark is
   evidence for a curator decision, not an automatic deletion.
3. `scripts/skill-provenance-check.mjs` rejects credential-shaped values in
   skill documents and shipped plugin manifests: AWS access keys, GitHub
   tokens, `sk-` API keys, Slack tokens, Google API keys, private-key headers,
   and quoted 20+ character secret assignments. A placeholder such as
   `<your-token>` is not a value and stays legal.
4. The check reports the line number and the credential kind; it never prints
   the value. The install path receives a failed document, not a redacted copy.

## Consequences

- A curator can rank all skills, not just the shipped set, and see which entries
  have not been reached recently.
- A document that embeds a real credential fails before it can become prompt
  content.
- The ledger is still best-effort: an unwritable file loses counts, not a turn.
- Pin/lock, archive, and rollback remain open; this ADR does not pretend the
  metadata exists before the durable state does.

## Alternatives considered

- **Keep the bundled-only ledger.** Rejected: user and plugin skills are the
  entries whose usefulness is least visible from a release manifest.
- **Delete stale skills automatically.** Rejected: a low load count can mean a
  narrow but important skill; a human decides, the report supplies evidence.
- **Redact a found secret and keep the document.** Rejected: the document is
  still authored with a secret in it, and a redaction can leave a misleading
  example; fail the document instead.
