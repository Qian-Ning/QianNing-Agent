# ADR 0344: Make the Code-Health Ratchet Branch-Proof

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers
- Amends: [ADR 0324](0324-bound-architecture-budget-exemptions.md)

## Context

ADR 0324 turned open-ended exemptions into recorded line ceilings and added
the remaining AGENTS.md facade ceilings. It left the baseline inside the
working tree: a branch could edit `docs/architecture/allowlist.json` and raise
the number the checker was about to enforce, or edit the constants in
`scripts/check-architecture.mjs`. It also treated every added path as new, so a
file moved to a new directory lost its debt identity, while a rename with
edits was not distinguished from a true move. File size alone also misses the
shapes that most often make a large file unmaintainable: one enormous function,
deep nesting inside it, and a branch ladder that grows without the file growing.

A second lint suite would add a dependency and a second source of truth for
the same code. The repository already parses TypeScript for the desktop build;
the compiler's parser is enough to measure these three shapes without a type
check or a new package.

## Decision

1. Numeric limits move to `docs/architecture/policy.json`. It holds the two
   standing facade limits, the new TypeScript and Rust limits, the facade
   ceilings, and the TypeScript health targets. The checker reads the working
   tree and the base revision's copy; a numeric limit may fall but may not rise.
   A missing base policy is the bootstrap case and is reported as such.
2. `docs/architecture/allowlist.json` is identity-bearing. The base revision's
   entries are authoritative. A branch may not add an exemption or raise a
   ceiling. A file moved without changes inherits its old exemption and cap; a
   file renamed with edits is new code and inherits neither. `git diff
   --name-status -M50%` supplies the rename identity.
3. Changed TypeScript and TSX files are measured for maximum function length,
   nesting depth, and cyclomatic complexity. Targets are 300 lines, 6 levels,
   and 20. A file present at the base keeps its base value as its cap (or the
   target, when the base value is lower); new and renamed-and-edited files must
   meet the target. A file that does not parse fails closed.
4. New Rust files have a 700-line ceiling. Rust function shape remains the
   existing Clippy lane; this ADR does not add a second Rust parser.
5. The check remains a single command in CI. It uses the TypeScript compiler
   already present in the workspace and adds no lint dependency.

## Consequences

- A pull request cannot make its own debt legal by editing either the allowlist
  or the policy; the base revision is the reference.
- Moving code preserves its debt identity. Moving and rewriting it does not.
- New code has a bounded shape even when it fits under the line budget.
- Existing oversized functions are not made worse, but they are not mass-
  rewritten to meet the target either.
- A genuinely new large file that must have an exemption requires a separate
  maintainer change to the baseline rather than a same-PR permit.
- The policy is data, so the checker and its tests read the same numbers.

## Alternatives considered

- **Keep the constants in the checker and parse the base source.** Rejected:
  the parser would have to understand JavaScript formatting and would turn a
  data change into a code change.
- **Allow a same-PR ceiling raise with reviewer approval.** Rejected: the
  approval is not machine-checkable, and the diff looks identical whether the
  raise was justified or not.
- **Run ESLint for `complexity`, `max-depth`, and `max-lines-per-function`.**
  Rejected for this change: it adds a second lint toolchain and would report
  the existing codebase, not the changed file. The compiler parser provides
  the three measurements without a second configuration.
- **Treat every rename as new.** Rejected: it would make a pure move inherit
  nothing and fail on legacy size, discouraging the extraction the budget is
  meant to encourage.
