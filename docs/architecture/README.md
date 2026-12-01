# Architecture budgets

The scripts/check-architecture.mjs checker reports the source-file count, total
physical line count, largest source files, and the >500, >1000, and >2000 LOC
threshold counts for tracked source under apps/, packages/, crates/, and
scripts/. Generated output, dependency trees, and build directories are
excluded.

The checker enforces these limits:

- apps/desktop/electron/main/index.ts is at most 1500 LOC.
- apps/desktop/src/stores/app-store.ts is at most 1000 LOC.
- A newly added ordinary TypeScript or TSX source file is at most 800 LOC,
  unless it has a reasoned entry under typescript in allowlist.json.
- A newly added Rust source file is at most 700 LOC.
- Every Rust source file above 1000 LOC has a reasoned entry under rust in
  allowlist.json.
- A changed TypeScript or TSX file may not exceed its base function-length,
  nesting, or complexity measurement, and a new file must meet the published
  health targets.

The Rust entries currently document legacy modules that were outside the
follow-up split scope. New Rust domain files are expected to remain below the
limit. An allowlist entry records an explicit debt boundary; it does not raise
the general limit for future files.

## Debt ceilings

An allowlist entry is a bounded exemption, not a permanent one. Each entry
records the size it was exempted at:

```json
{
  "crates/host-core/src/rpc/mod.rs": {
    "reason": "Legacy RPC dispatch module; its extraction is outside this refactor scope.",
    "max": 9260
  }
}
```

`max` is the permitted ceiling in physical lines. The checker fails when an
exempted file grows past its recorded ceiling, and when an entry has a reason
but no `max`. A branch may not raise a ceiling or add a new exemption: the
base revision's allowlist is authoritative. Legitimate extraction work lowers
the number; a genuinely new large file needs a separate maintainer change to
the baseline, not a self-issued permit.

## Policy and baseline

The numeric limits live in [`policy.json`](policy.json): the two facade limits,
the new-file limits, the facade ceilings, and the TypeScript health targets.
`check-architecture.mjs` reads the same file from the base revision and rejects
a branch that raises a number. This is why the policy is data rather than
constants in the checker: a diff that edits the checker cannot edit its own
baseline.

A file moved without changes inherits its old exemption, including its ceiling;
a file renamed with edits is new code and inherits nothing. The checker gets
this identity from `git diff --name-status -M50%` and applies it to both the
allowlist and the health metrics.

## Health ratchet

File size cannot see one enormous function, a deeply nested block, or a branch
ladder that keeps growing. Changed TypeScript and TSX files are parsed with the
TypeScript compiler and checked for:

- function length: 300 lines,
- nesting depth: 6 control-flow levels,
- cyclomatic complexity: 20.

A file that already exists at the base commit keeps its base value as its cap
(or the target, if the base value is lower); it may only stay level or improve.
New files and renamed-and-edited files must meet the target. This is a
file-level ratchet, not a second lint suite: it reads the working tree and the
base blobs, so it needs no new dependency. Rust keeps the existing Clippy lane;
new Rust files also have a 700-line ceiling.


## Facade ceilings

AGENTS.md section 7 names the facade modules that must stay thin over their
domain implementations (ADR 0235). `main/index.ts` and `app-store.ts` carry
standing limits; the remaining facades are recorded in the checker with their
measured size. A facade that grows fails the check: move the logic to the
domain module that owns it rather than widening the facade.
