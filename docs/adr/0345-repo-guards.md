# ADR 0345: Guard the Public Surface, Host Fakes, and Shims

- Status: Accepted
- Date: 2026-12-02
- Deciders: QianNing Agent maintainers

## Context

The architecture budget answers "is this file too large", not "did this change
remove a compatibility export", "does this test still exercise the platform it
claims to", or "did a deleted shim return". Those failures are cheap to catch
and expensive to discover after release:

- The plugin SDK index is the contract plugin authors import. A top-level export
  can move behind a re-export or be deprecated, but deleting it silently breaks
  plugins whose references never appear in this repository.
- A test that assigns `process.platform` (or defines the property) makes a
  platform branch look exercised while the suite runs on another host. It is
  sometimes the only practical way to drive a branch, so existing cases stay as
  a burn-down baseline; a new case needs a written reason.
- A deleted compatibility shim should not quietly return, and a new shim should
  not appear as an unexplained script with no owner.

## Decision

1. `scripts/check-repo-guards.mjs` reads `packages/plugin-sdk/src/index.ts`
   from the base revision. Every public top-level name (declaration or
   re-export, including `as` aliases) present there must still be exported.
   Dropping one fails the check; moving it behind a re-export passes.
2. Test files under `apps/`, `packages/`, and `scripts/` are scanned for writes
   to `process.platform` and `Object.defineProperty(process, "platform", ...)`.
   A line with `os-marker: ok — <why>` is an explicit opt-out. The two files
   that already did this when the guard landed are listed in
   `scripts/repo-guards-baseline.json`; a new file fails, and a baseline file
   that stops faking fails as stale.
3. `scripts/repo-guards-shims.json` declares active and retired shim paths.
   Active entries must exist, retired entries must not, and a `scripts/*shim*.sh`
   not in either list fails.
4. CI runs the guard in the JS job with the pull-request base, so a branch
   cannot make its own removal look clean. The guard adds no package.

## Consequences

- A plugin-facing export cannot disappear without an explicit compatibility
  decision and a base comparison.
- Platform branches stay visible: a test either runs the real host or says why
  it rewrites the marker.
- Shim files have an owner and a lifecycle instead of accumulating as orphan
  scripts.
- The plugin SDK index is the only public surface checked in this step; other
  package surfaces can be added to the same mechanism when they become a
  compatibility boundary.

## Alternatives considered

- **Check every package export.** Rejected for this step: most package modules
  are internal build surfaces, and treating every symbol as a contract would
  make ordinary refactors fail. The plugin SDK index is the boundary with an
  external audience.
- **Require a platform marker on every test.** Rejected: the test runner is not
  marker-driven here, and the existing fakes are deliberate. A baseline plus a
  written opt-out keeps the signal on new code.
- **Keep shims unlisted.** Rejected: an undeclared shim is indistinguishable
  from a forgotten compatibility path, which is exactly what the retired list
  is meant to prevent.
