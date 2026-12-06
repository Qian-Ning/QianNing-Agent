# scripts

Repository automation. Every script here is invoked from a `package.json`
script, from a GitHub workflow, or by hand during a release; the alias column
gives the invocation the rest of the documentation quotes.

## Release gates

These are the checks that block a release. `release.mjs` runs the
release-documentation gate itself and refuses to tag while any version surface
disagrees, so a green `check:release-docs` is a precondition, not a substitute.

| Script | Alias | Purpose |
|---|---|---|
| `release.mjs` | `node scripts/release.mjs <version> [--tag]` | Bump every workspace version surface, commit, and optionally create the `vX.Y.Z` tag the Release workflow builds from |
| `check-release-docs.mjs` | `pnpm check:release-docs` | Verify the changelog, its test list, `APP_VERSION`, workspace versions, Cargo versions, and both README release lines agree |
| `check-agent-policy-sync.mjs` | `pnpm check:agent-policy` | Verify `AGENTS.md` and `CLAUDE.md` share the same `Policy-Sync` token, cross-references, and non-negotiable policy anchors |
| `check-repo-guards.mjs` | `pnpm check:repo-guards` | Compare the plugin SDK's public top-level exports with the base revision, reject a test that rewrites `process.platform` without an `os-marker: ok` line, and keep active/retired shims declared in `scripts/repo-guards-shims.json` |
| `check-marketplace-catalog.mjs` | `pnpm check:marketplace -- --url <url> --plugin <id>` | Marketplace catalog preflight; rejects a version record missing a checksum, package URL, size, or permissions, and a catalog `author` that is not a string |
| `check-action-pins.mjs` | `pnpm check:action-pins` | Fail any workflow `uses:` that names a tag or branch instead of a 40-character commit SHA; local actions and Docker references are skipped |
| `check-release-assets.mjs` | `pnpm check:release-assets -- --version <v> --dir dist` | Fail a staged or published release that is missing a platform asset declared by the build matrix, or whose updater feed declares another version |
| `generate-release-manifest.mjs` | called by the Release workflow before upload | Write `release-manifest.json` (size, sha256, base64 sha512 per asset) and `SHA256SUMS.txt` (sha256 values plus the manifest's own digest) into a staged release directory |
| `verify-release-assets.mjs` | called by the Release workflow after upload | Recompute every file in a staged/downloaded release directory and fail on a size, sha256, sha512, unexpected-asset, or `latest*.yml` reference mismatch against `release-manifest.json` |
| `audit-public-release.mjs` | called by the Release workflow after publish | Fetch the public release URLs with no Authorization header, verify the published manifest, feeds, and Windows installer, and fail the release if anonymous clients see different bytes |
| `check-style-tokens.mjs` | run by the desktop `lint` script | Fail renderer styles that hardcode values instead of design-system tokens |

## Upstream synchronization

This repository is a distribution of [PI-Desktop](https://github.com/vastsa/PI-Desktop).
The two histories share no ancestor, so sync state is measured by comparing
trees, never by version numbers. The current numbers are recorded in
[the upstream sync assessment](../docs/project/upstream-sync-assessment.md).

| Script | Alias | Purpose |
|---|---|---|
| `upstream-sync-audit.mjs` | `pnpm check:upstream-sync` | Hold the brand identity substitutions as a rule set instead of hand edits: `--apply` brands an upstream file on stdin, `--verify <ref>` reports how many shared files the rules reproduce byte for byte, and `--inventory <base-ref> [--out <dir>]` attributes every path to whichever side changed it since that base. The rule set refuses to emit a file that lost a compatibility identifier (`@pi-desktop/`, the `pi-desktop/` IPC channel prefix, `PI_DESKTOP_`), and `--self-test` runs its fixtures |

## Packaging

| Script | Alias | Purpose |
|---|---|---|
| `notarize-and-staple-macos-release-dmg.sh` | `scripts/notarize-and-staple-macos-release-dmg.sh [release-dir]` | Submit the single DMG a native macOS job produced to Apple's notary service (`xcrun notarytool submit --wait`), require `status: Accepted`, then attach and validate the ticket (`xcrun stapler staple` / `validate`); run by the Release workflow's macOS matrix when signing is configured. electron-builder only notarizes the `.app`, so the DMG needs this separate submission |
| `verify-macos-release.sh` | `scripts/verify-macos-release.sh [release-dir]` | Fail unless the one `.app` and DMG under the release directory are Developer ID-signed, notarized, and stapled; run by the Release workflow after stapling. The bundle is discovered by glob rather than named, so a product rename cannot leave it pointing at a bundle that no longer exists |
| `macos-signing-diagnostics.sh` | `scripts/macos-signing-diagnostics.sh [--require-identity]` | Print the non-secret signing baseline before packaging (system, `codesign`, keychain identities/list/default, Xcode notary tools, Apple timestamp reachability). Informational by default, because the Developer ID identity is imported from `CSC_LINK` during packaging; `--require-identity` makes a missing Developer ID fatal |
| `macos-bundle-inventory.mjs` | `node scripts/macos-bundle-inventory.mjs <app-or-release-dir>` | Count what the signing phase has to touch: entries, Mach-O binaries, `.dylib`/`.node`/frameworks/nested bundles, per-directory cost, and the largest binaries (`signing-candidates`). Informational; run after every macOS package build |
| `macos-signing-watchdog.mjs` | `node scripts/macos-signing-watchdog.mjs [options] -- <command>` | Run a long silent phase (`electron-builder` signing, `notarytool submit --wait`) with a heartbeat, phase tracking, stall diagnostics (last file, `ps` state, codesign log tail), per-file codesign timings, and a hard timeout that fails instead of hanging; it forwards the child output and exit code unchanged and redacts `CSC_KEY_PASSWORD`/`APPLE_APP_SPECIFIC_PASSWORD`/`CSC_LINK` values plus `--password` arguments |
| `macos-codesign-shim.sh` | used by `macos-signing-watchdog.mjs` | PATH shim that timestamps every `codesign` invocation and then executes the real `codesign`; inert unless `PI_CODESIGN_LOG` is set |
| `merge-mac-update-feed.mjs` | `node scripts/merge-mac-update-feed.mjs <release-dir>` | Merge the per-architecture `latest-mac-<arch>.yml` feeds into the single `latest-mac.yml` electron-updater requests on every Mac; run by the Release workflow's publish job before the release is created. Fails on a missing feed, a malformed entry, a duplicate file URL, or two feeds that disagree on version |
| `export-linux-asar.mjs` | `node scripts/export-linux-asar.mjs` | Copy the Linux `linux-unpacked/resources/app.asar` into the versioned release asset used for system-Electron repackaging |
| `build-desktop-release.mjs` | called by the desktop `dist` / `dist:win` scripts | Build the native runner target without publishing; Windows runs separate NSIS and ZIP passes and stamps their updater distribution metadata |
| `check-linux-host-glibc.mjs` | `node scripts/check-linux-host-glibc.mjs [bin]` | Fail a Linux host-core binary whose needed glibc is above 2.35 |
| `linux-package-paths.mjs` | `node scripts/linux-package-paths.mjs` | Derive the Linux package layout electron-builder produces — the install directory, `resources/app.asar`, the host-core sidecar, the `.desktop` file, and the hicolor icon — from `apps/desktop/package.json`. The RPM validation workflow asserts against this output instead of literals, which is how its assertions drifted away from the build after the rename |
| `make-icon.py` | `python3 scripts/make-icon.py` | Derive the package PNG, the macOS tray template, and the iconset/ICNS from the canonical PNG |
| `make-dmg-background.py` | `python3 scripts/make-dmg-background.py` | Regenerate the committed macOS DMG plate (`apps/desktop/build/dmg-background{,@2x}.png`) from the canonical icon; ADR 0296 §3 makes this the only permitted producer of that pair. The wordmark comes from `build.productName`, and the font chains lead with the macOS brand faces and fall back to the closest substitute elsewhere |
| `publish-screenshots.py` | `python3 scripts/publish-screenshots.py --source <png-dir> --locale en\|zh` | Convert one capture-rig pass into three committed stores: the docs gallery under `docs/public/screenshots/app/<locale>/`, the README frames under `docs/image/readme/`, and the docs-site landing frames under `docs/public/readme/`. Nothing in those three trees is hand-made, and the two scene lists at the top of the script are the only thing deciding what exists |

## Development

| Script | Alias | Purpose |
|---|---|---|
| `dev-electron.mjs` | `pnpm dev`, through `predev` | Launch Electron against the dev server. On macOS it builds and reuses the fingerprinted branded host bundle under `.cache/electron-dev/` |

## End-to-end

Do not run these from an agent session, and do not trigger the remote jobs by
hand, unless the request explicitly asks for it (see `AGENTS.md`). The scenarios
they cover are specified in
[the E2E test plan](../docs/spec/06-delivery/04-e2e-test-plan.md).

| Script | Alias | Purpose |
|---|---|---|
| `e2e-smoke.mjs` | `pnpm test:e2e` | Protocol-level E2E against host-core, plus an optional live model |
| `e2e-plan.mjs` | `pnpm test:e2e:plan` | Plan state, checkpoint artifact, and approval transitions |
| `e2e-plan-ui.mjs` | `pnpm test:e2e:plan-ui` | Plan approval through the rendered UI |
| `e2e-electron-boot.mjs` | `pnpm test:e2e:boot` | Electron boot probe |
| `e2e-provider-recovery.mjs` | `node scripts/e2e-provider-recovery.mjs` | Isolated desktop with a localhost fault-injection provider: socket failures, interrupted streams, Responses recovery, exhausted retries, Continue, and recovery across eleven real Read calls. Requires a built desktop/runtime and host binary (`PI_DESKTOP_HOST_BIN` when outside the checkout); retains screenshots and JSON under `.artifacts/issue-699/` |
| `e2e-settings-scroll.mjs` | `pnpm test:e2e:settings-scroll` | Production Settings component navigation, search anchoring, focus-on-mount, and scroll behavior |
| `e2e-transcript-render.mjs` | `pnpm test:e2e:transcript` | Production transcript render boundaries, runtime status geometry, and deterministic smooth-text cadence |
| `e2e-config-sync-multidevice.mjs` | `pnpm test:e2e:config-sync` | Two isolated host-core devices against an ephemeral local WebDAV fixture; covers encrypted sync, new-device approval, cross-device edits, conditional requests, and ciphertext-only remote storage |
| `e2e-supervision.mjs` | `pnpm test:e2e:supervision` | Process supervision and restart behavior |
| `e2e-subagents.mjs` | `pnpm test:e2e:subagents` | Subagent registry over RPC, then through the real loader (D202) |
| `e2e-media-poster-frame.mjs` | `pnpm test:e2e:media-poster-frame` | A finished clip's poster frame end to end: a clip served over the real `media-asset://` scheme, a real decode and canvas capture, the channel that keeps a 64x48 PNG beside the render, and both of its refusals. Requires a built desktop application; starts no host core. Not a guard on the scheme's CORS header — see the script's header |
| `e2e-worktree.mjs` | `pnpm test:e2e:worktree` | Worktree lifecycle through the real host and preload: create an isolated session, mark the sidebar row, show the diff in the review dialog, merge it and remove the checkout. Requires a built app and a built host binary; uses a throwaway git repo and profile |
| `e2e-agent-live.mjs` | `node scripts/e2e-agent-live.mjs` | Live streaming chat through agent-runtime + host-core. Requires `PI_DESKTOP_TEST_API_KEY`, `PI_DESKTOP_TEST_BASE_URL`, and `PI_DESKTOP_TEST_MODEL` (no defaults), so it has no `pnpm` alias |

## Continuous integration

`.github/workflows/ci.yml` runs four jobs on pushes to `main`, on pull requests,
and on manual dispatch, skipping all of them when a change touches only `docs/**`
or `**/*.md`:

- **JS build / typecheck / lint / test** — `pnpm install --frozen-lockfile`,
  `pnpm build:js`, `pnpm --filter @pi-desktop/desktop typecheck`, `pnpm lint`,
  `pnpm -r --if-present test`
- **Rust host-core test** — `cargo test -p host-core --locked`
- **Theme surface cascade E2E** — builds the renderer, installs the Electron
  binary, then runs `pnpm test:e2e:theme-surfaces` under `xvfb-run`
- **Media poster frame E2E** — builds the app, installs the Electron binary, then
  runs `pnpm test:e2e:media-poster-frame` under `xvfb-run`

`.github/workflows/docs-check.yml` covers the paths `ci.yml` ignores: it runs
`pnpm docs:check` (the docs locale pair check) when `docs/**`, the READMEs, the
shared changelog sources, or the check scripts change. `check:release-docs` is
deliberately not in CI because release branches must pass it with the stable
version explicitly supplied for a prerelease preview.

`.github/workflows/release.yml` builds on a `v*.*.*` tag. A `verify` job first
repeats the `ci.yml` checks (a tag push does not trigger `ci.yml`), and the
build matrix waits for it. Each platform runner then
validates the tag against `apps/desktop/package.json` before packaging, then
runs the native `dist:mac`, `dist:win`, or `dist:linux` command. The Linux
job uses Ubuntu 22.04 so host-core stays on glibc 2.35, then
`scripts/check-linux-host-glibc.mjs` refuses a binary that needs a newer
glibc. The Linux runner also exports the exact app.asar from `linux-unpacked`
as a versioned release asset; the macOS matrix covers arm64 and Intel x64 and
the publish job assembles the GitHub Release. A `macos-signing` preflight job
decides the macOS lanes' identity: with the full signing configuration the tag
build Developer ID-signs, notarizes, and staples macOS artifacts; with none of
it the lanes ad-hoc sign and warn; with only part of it the run fails before
any build. See the [release
runbook](../docs/spec/06-delivery/06-release-runbook.md).

### Provider certificate regression

- `node scripts/e2e-provider-certificates.mjs`: real desktop launcher and
  bundled sidecar against a loopback TLS model; tests trust, terminal failure,
  inherited extra CA, and hostname validation. Requires installed Electron.
- `node scripts/e2e-provider-certificate-ui.mjs`: production transcript error
  component, localized guidance and detail disclosure. Requires built desktop
  styles. Optional `PI_CERTIFICATE_EVIDENCE_DIR` saves a review screenshot;
  `--baseline` renders the `origin/main` error component for comparison.
