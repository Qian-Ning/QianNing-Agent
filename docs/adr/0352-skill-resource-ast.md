# ADR 0352: AST Gate for Skill Resources

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers

## Context

A directory-shaped skill can ship JavaScript/TypeScript beside `SKILL.md`. Those
resources are never prompt content, but they are installed code: a resource that
imports `child_process`, reaches `process.env`, or builds a function from a string
turns a document package into an execution surface. A credential regex cannot
tell a called module from a module name in a string or a comment.

The repository's provenance and authoring lanes deliberately install nothing, so
the parser belongs in its own lane rather than widening those fast checks.

## Decision

1. Add `scripts/check-skill-resources.mjs`, using the TypeScript compiler's
   parser (no type check, no emit).
2. Discover JavaScript/TypeScript files below any directory named `skills`,
   skipping hidden directories, `node_modules`, `target`, `dist`, and `out`.
3. Reject, with file and line:
   - imports or `require`/`import()` of `child_process`, `vm`, or
     `worker_threads`;
   - computed `require`/`import()` module names;
   - calls to `eval`, construction of `Function`, and references to
     `eval`;
   - `process.env` (property or element access) and `process.binding`.
4. Strings and comments that merely mention these names remain legal; the check
   walks the syntax tree, not the text.
5. A parse failure is itself a problem. The gate does not try to recover a file
   whose syntax the desktop build could not parse.
6. Run the check and its self-test in
   `.github/workflows/skills-resource-check.yml`, a separate installing lane.

## Consequences

- A repository skill resource cannot ship a local-execution or credential-env
   construct without failing CI.
- The gate is intentionally narrow: filesystem and network imports remain legal
   because the permission model, not this scanner, decides whether a resource may
   use them.
- Local imports through the host still use the credential scanner from ADR 0347;
   this AST gate covers resources that arrive through the repository. A runtime
   AST gate would need a parser in the host, which is outside this slice.
- The new lane installs dependencies once, so it is slower than the two
   no-install lanes but still bounded by the workspace lockfile.

## Alternatives considered

- **Use a credential regex for code.** Rejected: it reports strings and comments
   and cannot distinguish a required module from the same text in a label.
- **Add a parser to the no-install lane.** Rejected: it would make a seconds-long
   check depend on a full workspace install and a lockfile resolution.
- **Reject every filesystem and network import.** Rejected for this slice: those
   are permission-model decisions, and a scanner that refuses `node:fs` would
   reject legitimate resource tooling without a policy to replace it.
