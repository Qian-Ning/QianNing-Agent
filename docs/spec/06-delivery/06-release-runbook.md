# 06. Desktop Release Runbook

> Scope: D126/D285/D603 tag artifacts for macOS arm64 and Intel x64, Windows x64,
> and Linux x64, including the Linux system-Electron ASAR asset;
> macOS signing/notarization remains the detailed qualification lane below.
> Cross-references: [milestones](01-mvp-milestones.md) · [process model](../03-runtime/07-process-model.md) · [security](../05-security/01-security.md)

## 1. Build lanes

| Lane | Command | Signing | Use |
|---|---|---|---|
| Dev | `pnpm dev` | none | daily development |
| Local package | `pnpm --filter @pi-desktop/desktop pack` | unsigned without a configured certificate | packaging smoke (`--dir` output) |
| Local DMG | `pnpm --filter @pi-desktop/desktop dist` | unsigned without a configured certificate | local install test |
| Release | `scripts/release-macos.sh` | Developer ID + mandatory notarization | distributable artifact |

The static electron-builder config does not embed a certificate identity, so
contributors without certificates can still package locally. The release lane
requires an injected Developer ID identity (local) or `CSC_LINK` certificate
(CI), and fails before publication if signing or notarization verification does
not pass.

On macOS, `pnpm dev` creates and reuses a fingerprinted branded Electron host
bundle under `.cache/electron-dev/`. Its bundle name, executable, identifier,
and ICNS resource are development-only QianNing Agent values, so AppKit shows
QianNing Agent in the application menu and uses the canonical icon in the native
About panel. The runtime also applies `build/icon_1024.png` to the Dock. Stock
files under `node_modules` are never modified. Windows/Linux development keeps
the normal electron-vite executable. Windows Main nevertheless registers the
same `com.qianning.agent` AppUserModelID used by the NSIS package before
Electron readiness, preventing the stock host identity from owning native
notifications or taskbar groups. The Windows package additionally pins the
`QianNing Agent` executable and Start menu shortcut names. The launcher sets
`PI_DESKTOP_DEV=1` so runtime packaging checks keep update delivery disabled
and preserve developer workspace defaults despite the branded executable name.
The first `pnpm dev` on Electron 43+ downloads the Electron binary on demand
(the package no longer installs it during `pnpm install`).
Packaged lanes use `build/icon.icns` through electron-builder on macOS and
`build/icon.ico` for the Windows executable and native window icon. The
renderer imports the same PNG through `BrandLogo`. The PNG is canonical;
`scripts/make-icon.py` derives the multi-size Windows ICO, the 512px
Windows/Linux package PNG, the
transparent monochrome `build/tray-icon-mac.png` template, and the iconset/ICNS
when macOS `iconutil` is available, without overwriting the canonical source.

## 2. Prerequisites (release lane)

The GitHub tag lane builds Windows, Linux, and both macOS architectures with no
local prerequisites. The signed macOS lane needs the following; without it the
tag lane still publishes, with ad-hoc macOS artifacts (§4.3, §4.6).

1. A paid Apple Developer Program membership with a **Developer ID Application**
   certificate in the login keychain. The certificate's common name has the form
   `Developer ID Application: <name> (<TEAMID>)`; its team ID is the
   `APPLE_TEAM_ID` value below.
2. Environment variables for the local signed lane:
   - `MAC_SIGNING_IDENTITY` — the bare common name, e.g.
     `Example Signer (ABCDE12345)`; electron-builder rejects a name that keeps
     the `Developer ID Application:` prefix, so the script strips it
   - `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID` — required for
     notarization; `APPLE_TEAM_ID` must be that certificate's ten-character
     team ID
3. Rust toolchain and pnpm workspace installed. The Rust toolchain must run on
   the native macOS runner: arm64 for Apple Silicon or x86_64 for Intel.

## 3. What the build ships

- Electron app with hardened runtime + entitlements
  (`build/entitlements.mac.plist`: V8 JIT, unsigned-executable-memory,
  library-validation disable for Electron helpers and plugin native addons,
  and microphone input for plugin capture after user grant — ADR 0257), plus
  `NSLocalNetworkUsageDescription` and `NSMicrophoneUsageDescription` in
  Info.plist (via `apps/desktop/package.json` → `mac.extendInfo`). The local
  network string is required so macOS 15+ prompts for Local Network access and
  grants it to both the Chromium main process and the `ELECTRON_RUN_AS_NODE`
  agent sidecar — without it, LAN provider requests from the sidecar fail with
  `EHOSTUNREACH` even though the main process's Test Provider fetch succeeds
  (issue #573).
- `Resources/bin/QianNing-Agent-Host-Core` — Rust host binary (release build),
  electron-builder's `extraResources` copy of the crate output.
- Windows NSIS builds include an x64 `QianNing-Agent-Host-Core.exe` statically
  linked to the MSVC CRT, so a clean Windows x64 or Windows 11 ARM64
  (x64-emulated) installation does not need a separate Visual C++
  Redistributable before the local service can start.
- `Resources/agent-runtime/` — bundled sidecar, executed with
  `ELECTRON_RUN_AS_NODE=1` (no separate Node shipped).
- `Resources/licenses/` — notices that must remain distributable when the
  corresponding dependency's build-only source tree is pruned.
- `Resources/app.asar` — Electron Main, preload, renderer output, and only the
  runtime-resolved production modules. Renderer libraries are already present
  in Vite output and are not copied again as raw package trees.
- Chromium locale packs for English, Simplified Chinese, Traditional Chinese,
  Turkish, German, Spanish, French, and Korean. Product catalogs remain bundled
  independently of Chromium locales.
- App icons `build/icon.icns` and `build/icon.ico` (derived from canonical
  `build/icon_1024.png` by `scripts/make-icon.py`).
- macOS menu bar template `build/tray-icon-mac.png`, derived from the mark's
  dark strokes on a transparent background; Windows/Linux use the product PNG
  tray resource.

## 4. Release steps

### 4.1 Mandatory release version-surface gate (D164 + D260)

**Every product release that bumps a stable app version and cuts a tag MUST
first update every version-bearing surface: the shipped-locale in-app product
changelog and the version numbers stated in project documentation.** Tagging a
stable version while any surface still describes an older version is a
**release process failure**: packaged builds cannot show "what's new" without a
network fetch, the READMEs advertise a stale release line, and GitHub
auto-generated release bodies are **not** a substitute (extends D120 /
ADR 0022).

Surfaces in scope:

| Surface | Requirement |
|---|---|
| `apps/desktop/resources/models.dev/api.json` | Refreshed from https://models.dev/api.json before tagging; the release workflow packages this snapshot unchanged |
| `packages/shared/src/changelog.ts` | Newest-first English, zh-CN, and zh-TW entries, matching highlight counts |
| `packages/shared/src/changelog-de.ts`, `changelog-es.ts`, `changelog-fr.ts`, `changelog-ko.ts`, `changelog-tr.ts` | Same versions and highlight counts as English |
| `packages/shared/src/changelog.test.ts` | Version added at the top of the newest-first list |
| `package.json`, `apps/*/package.json`, `packages/*/package.json`, `docs/package.json` | Same version (`docs` is a third workspace root, not under `apps`/`packages`) |
| `Cargo.toml` `[workspace.package]`, `Cargo.lock` `host-core` | Same version |
| `packages/shared/src/protocol.ts` `APP_VERSION` | Same version |
| `README.md`, `README.en.md`, `README.zh-CN.md` | Status section states the current `<major>.<minor>.x` release line; toolchain, command, and roadmap claims still true |

Blocking steps:

1. Refresh `apps/desktop/resources/models.dev/api.json` **before** tagging.
   `scripts/release.mjs` does this by default for every bump, including
   prereleases. A no-op refresh (already current) still counts: the snapshot
   in the tagged tree is what artifacts ship. Do not treat a minified
   one-line JSON diff as absent.
2. Edit `packages/shared/src/changelog.ts` **before**
   `node scripts/release.mjs <version>` / `git tag`:
   - Add a **newest-first** entry under `en` and every shipped product locale
     (`zh-CN` / `zh-TW` in this file; `de` / `es` / `fr` / `ko` / `tr` in
     `packages/shared/src/changelog-*.ts`).
   - Same `version` string (semver **without** a leading `v`, matching
     `apps/desktop` / `APP_VERSION` for a stable cut).
   - Optional ISO `date` (`YYYY-MM-DD`).
   - Matching highlight counts; English is the source of truth (ADR 0009).
   - Each bullet is one short user-facing idea (not raw PR titles).
3. Do **not** catalog the prerelease identifier (`x.y.z-rc.*`,
   `x.y.z-beta.*`) as its own in-app changelog version. When the prerelease
   is a preview of the next stable line, add that **stable** version's
   entries (`x.y.z`) so testers can read "what's new" without a network
   fetch. Omit the catalog only when product explicitly ships no notes for
   this cut.
4. Sync the newest-first version list in
   `packages/shared/src/changelog.test.ts` (add the new stable version at the
   top), then run `pnpm --filter @pi-desktop/shared test` and confirm catalog
   alignment (version sets + highlight counts) still passes.
5. Update `README.md`, `README.en.md` and `README.zh-CN.md` when the release
   line changes
   (`0.10.x` → `0.11.x`) and whenever the release ships user-visible behavior
   the Highlights, Download, Getting started, Status, or Development sections
   now describe incorrectly. Both locales stay structurally in sync; English is
   the source of truth and the zh-CN file links the `docs/zh-CN/` mirrors.
6. Run the preflight and fix every reported surface:
   `pnpm check:release-docs [version]` (`node scripts/check-release-docs.mjs`).
   For a prerelease, run it against the **stable** version being previewed
   (`pnpm check:release-docs x.y.z`) so changelog/README alignment is
   checked even though `scripts/release.mjs` skips that preflight for
   `x.y.z-beta.*` / `x.y.z-rc.*`. The preflight compiles the TypeScript
   changelog in a temporary directory, so it does not require a prior
   workspace build. `scripts/release.mjs` still refreshes models.dev for
   prereleases; `--skip-docs-check` exists only for a deliberate
   non-release bump.
7. Commit the documentation updates so the tagged commit contains notes and
   accurate version claims for that version (alone or adjacent to the bump).
8. GitHub Release bodies may still use `generate_release_notes: true` for the
   web page; they remain web-only and are **not** the in-app notes source.
9. Push the release commit **and the tag together** —
   `git push origin main v<version>`. The tag push is what starts
   `.github/workflows/release.yml`; publishing the version commit without its
   tag produces **no** GitHub Release and no uploaded assets.

Pre-tag checklist:

- [ ] `apps/desktop/resources/models.dev/api.json` is refreshed or confirmed
      current in the tagged tree
- [ ] `packages/shared/src/changelog.ts` has English / zh-CN / zh-TW entries
      for the stable version being shipped or previewed
- [ ] `packages/shared/src/changelog-de.ts` and the other locale catalogs
      match the English version set and highlight counts
- [ ] Highlight counts match across locales
- [ ] Shared changelog tests pass
- [ ] `README.md`, `README.en.md` and `README.zh-CN.md` state the current
      release line and
      contain no claims the release invalidates
- [ ] `node scripts/check-release-docs.mjs` passes on the release commit
      (use the stable version when tagging a prerelease preview)
- [ ] `release.mjs` / tag runs only after the documentation commit is on the
      release branch

### 4.2 Build / package

The signed local lane. Every value is required: the script has no defaults, so
it can never sign with whatever certificate the machine happens to carry.

```bash
export MAC_SIGNING_IDENTITY="Example Signer (ABCDE12345)"
export APPLE_ID=...
export APPLE_APP_SPECIFIC_PASSWORD=...
export APPLE_TEAM_ID=ABCDE12345
scripts/release-macos.sh
```

`APPLE_TEAM_ID` is validated by shape — ten uppercase alphanumeric characters —
rather than against a fixed value, so the lane is not tied to one Apple
Developer account.

Artifacts land in `apps/desktop/release/` (DMG + ZIP + blockmaps).

`scripts/release-macos.sh` defaults to the host architecture and accepts
`MAC_ARCH=arm64` or `MAC_ARCH=x64` only when that architecture matches the
host. This keeps the native Rust host sidecar and Electron package aligned.

### 4.3 GitHub tag and manual workflow

**QianNing fork release lanes.** This fork's `release.yml` builds the Windows
x64 installers (`dist:win`: NSIS setup, portable export, and the win zip), the
Linux x64 desktop packages (AppImage/deb/rpm plus the system-Electron ASAR
export), both macOS architectures (DMG + ZIP), and the Linux `pi-host`
remote-host bundle, then stages the GitHub Release as a draft, verifies the
uploaded bytes, and publishes it. Cutting a release is
two commands: run `node scripts/release.mjs <version> --tag` on `main`, then
`git push origin main v<version>`. The tag push is the whole trigger — no
manual asset upload.

**macOS signing is detected, not assumed.** A `macos-signing` job runs before
the build matrix and reads the runner's signing configuration. When every
value is present the matrix carries them into the packaging step exactly as an
upstream release does — Developer ID signature, `notarytool` notarization,
staple, and Gatekeeper verification. When none are present the macOS lane
instead produces ad-hoc-signed artifacts and emits a warning, so a repository
without an Apple Developer account still publishes. A *partial* configuration
fails the run: publishing artifacts weaker than the repository claims to
produce is worse than not publishing. The values, and how to obtain each, are
in § 4.6 below.

Re-publishing a tag is deliberately **not** supported once its GitHub Release
is public: a published release is the update feed, and silently replacing its
assets would change what every electron-updater client sees. The tag run now
stages a draft release, uploads every artifact, downloads that draft again, and
verifies each byte against `release-manifest.json` (sha256, sha512, size) and
against each `latest*.yml` reference before publishing. A failed run leaves the
draft invisible; a failure after publication is repaired by cutting a new patch
tag, not by mutating the old release. If a draft from an earlier failed run is
still present, the next run discards that draft first.

The draft is invisible to electron-updater because GitHub excludes draft
releases from the anonymous release API. The publish step is therefore the
atomic visibility point: the feed and the installers it names appear together,
after the runner has re-read the bytes GitHub actually stored.

The GitHub Release workflow validates that the pushed tag matches
`apps/desktop/package.json` on every runner immediately after checkout, before
package inputs are prepared.

On every platform, the release preparation step starts the locked Rust host
build in parallel with pnpm installation and native dependency rebuilding. It
then builds only the workspace dependencies selected by
`@pi-desktop/desktop^...`, failing if that dependency selection is unexpectedly
empty. The platform `dist:*` command remains responsible for bundling the agent
runtime, verifying the host build, building the Desktop application once, and
invoking electron-builder. This avoids a redundant Desktop build without
changing the package scripts or release artifacts.

**macOS release policy:** a tag release Developer ID-signs, notarizes, staples,
and Gatekeeper-verifies macOS DMG/ZIP before upload when the signing
configuration is present (D450 / ADR 0289). Without it the lane ad-hoc signs
instead and warns in the run summary; a partial configuration fails the job.
Local `scripts/release-macos.sh` remains the explicit signed local lane and
requires `MAC_SIGNING_IDENTITY` plus the notarization credentials; `pnpm
dist:mac` on its own stays unsigned (D078).

The macOS matrix uses `macos-15` for arm64 and `macos-15-intel` for Intel x64.
Each job verifies `uname -m`, passes the matching `--arm64` or `--x64` flag to
electron-builder, and builds `pi-desktop-host-core` on that same native
runner. When signing is configured, the packaging step receives `CSC_LINK`,
`CSC_KEY_PASSWORD`, `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, and
`APPLE_TEAM_ID` from GitHub Actions secrets, plus `MAC_SIGNING_IDENTITY` from a
repository variable, and pins the certificate through `CSC_NAME` (bare common
name — electron-builder rejects the `Developer ID Application:` prefix). It
forces code signing and `notarytool` notarization of the app bundle. The DMG is
then submitted to the same service on its own
(`scripts/notarize-and-staple-macos-release-dmg.sh`), and only an `Accepted`
status allows the ticket to be stapled. Verification then checks the identity,
code-signing integrity (including `QianNing-Agent-Host-Core`), Gatekeeper
`Notarized Developer ID`, and both stapled tickets before any artifact upload.
The per-architecture `latest-mac.yml` files are renamed before upload; the
publish job merges them into one feed after downloading both artifacts.

**Never append electron-builder overrides with `pnpm run <script> -- <args>`.**
pnpm puts a literal `--` on the child's command line, and electron-builder's CLI
parser treats everything after `--` as a positional argument: `--x64`,
`-c.mac.identity=-`, `-c.mac.forceCodeSigning=true`, and `-c.mac.notarize=true`
are all silently dropped, and the build still reports success. That is how this
fork once published a completely unsigned macOS app while claiming ad-hoc
signing. Overrides belong inside the npm script itself
(`dist:mac:unsigned` / `dist:mac:signed`); architecture comes from the runner,
which the `Verify native runner architecture` step asserts.

When signing is *not* configured, the step runs `dist:mac:unsigned`, which
carries `-c.mac.identity=-`: an explicit ad-hoc signature (`codesign -s -`)
rather than a skipped one, because an arm64 app with no signature at all
refuses to launch.
`mac.hardenedRuntime` stays on from `apps/desktop/package.json`, and the shared
entitlements already carry
`com.apple.security.cs.disable-library-validation`, which ad-hoc signing under
the hardened runtime requires. No notarization is attempted, so the artifacts
are not Gatekeeper-qualified: the first launch needs a right-click → Open, or
`xattr -dr com.apple.quarantine '/Applications/QianNing Agent.app'`.

The shared electron-builder configuration applies the architecture-labelled
pattern at the macOS platform level for ZIPs and overrides it at the DMG target
level. Both public architectures are therefore explicit: the arm64 lane
publishes `QianNing-Agent-<version>-arm64.dmg` and
`QianNing-Agent-<version>-arm64-mac.zip`, while the Intel x64 lane publishes
`QianNing-Agent-<version>-x64.dmg` and
`QianNing-Agent-<version>-x64-mac.zip`. This applies to both unsigned and
signed macOS lanes, including local release builds, and ensures each generated
updater feed references its architecture-labelled asset names and matching
checksums. Before upload, each macOS runner requires exactly one
architecture-labelled DMG and ZIP (including blockmaps) and rejects any
unlabelled or wrong-architecture macOS artifact.

The DMG uses a branded 720×440 background with a two-icon drag-to-Applications
gesture. The app and Applications link are the only items in the window.

The macOS ZIP contains the product-named app bundle at its root. Neither the
DMG nor ZIP ships an opening-help note or executable first-launch helper.
Tagged artifacts are signed and notarized when the signing configuration is
present; the ad-hoc lane is Gatekeeper-blocked on first launch, as described
above.

DMG, ZIP, NSIS, AppImage, deb, rpm, blockmap, and updater feed outputs are already
compressed or compression-insensitive. The workflow therefore uploads their
temporary Actions artifacts with compression level zero before the publish job
assembles the GitHub Release. The Linux runner also copies
`linux-unpacked/resources/app.asar` to the versioned
`QianNing-Agent-<version>-linux-x64.asar` asset before upload. This preserves the
exact archive used by the Linux installers for downstream repackaging with a
system Electron.

Before upload, the publish job also writes `release-manifest.json` and
`SHA256SUMS.txt`. The manifest is the machine-readable contract for this tag:
one entry per asset with `size`, `sha256`, and the base64 `sha512`
electron-updater already records. It is generated from the staged `dist/`
directory, then verified twice — once against the staged directory, and once
against the assets downloaded back from the draft release. `SHA256SUMS.txt`
contains the same sha256 values plus the manifest's own digest, so a user can
check the whole set with stock `sha256sum -c` without trusting GitHub's API.

### 4.4 Documentation site deployment

The release workflow does not deploy the documentation site. Vercel Git
Deployments are disabled in `docs/vercel.json`, so changes to documentation
sources do not automatically update the production site. Deployments must be
initiated manually in Vercel when required.

### 4.5 CNB mirror trigger

After the publish job makes the GitHub Release public,
`.github/workflows/mirror-to-cnb.yml` starts the CNB pipeline at
`aixk/Pi-Desktop`. GitHub Release remains the canonical artifact source; CNB
is a copy of the same tag for users who pull from
https://cnb.cool/aixk/Pi-Desktop.

The job:

- runs only on `vastsa/PI-Desktop`
- fires on `release` `published` / `edited`, and on `workflow_dispatch` with
  an explicit tag such as `v0.14.6`
- sends event `api_trigger_mirror` and `MIRROR_TAGS` set to that tag
- uses repository secret `CNB_MIRROR_TOKEN` (already configured) and fails
  closed if the secret is empty
- builds the JSON body with `jq` so a missing tag cannot produce an empty
  `MIRROR_TAGS` value on a manual run

Re-running the **CNB mirror** workflow for the same tag is safe if the CNB
pipeline is idempotent. It does not rebuild desktop artifacts and does not
change electron-updater feeds.

### 4.6 GitHub Actions configuration for macOS signing

Optional. The release pipeline detects whether this configuration exists: with
all of it, the macOS lane signs and notarizes; with none of it, the lane
ad-hoc signs and warns; with *some* of it, the run fails before any build, so a
half-configured repository can never publish silently weaker artifacts.

Create the secrets under GitHub → repository → Settings → Secrets and variables
→ Actions → **Secrets**. Never commit the p12, password, Apple ID, or
app-specific password, and never `echo` these values in CI.

| Secret | Value |
|---|---|
| `CSC_LINK` | Base64 of the exported Developer ID Application `.p12` (Certificate + Private Key). electron-builder also accepts a file path, but CI uses the secret body. |
| `CSC_KEY_PASSWORD` | Password used when exporting that `.p12` |
| `APPLE_ID` | Apple ID email that belongs to the certificate's team |
| `APPLE_APP_SPECIFIC_PASSWORD` | App-specific password from https://appleid.apple.com → Sign-In and Security → App-Specific Passwords |
| `APPLE_TEAM_ID` | The ten-character Apple Developer Team ID that owns the certificate |

Create the certificate's common name under the same page's **Variables** tab,
not as a secret: it is public, and the pipeline hands it to electron-builder as
`CSC_NAME`.

| Variable | Value |
|---|---|
| `MAC_SIGNING_IDENTITY` | Bare certificate common name, e.g. `Example Signer (ABCDE12345)`. The `Developer ID Application:` prefix is accepted and stripped; electron-builder itself rejects the prefixed form. |

A Developer ID Application certificate requires a paid Apple Developer Program
membership. A free Apple ID cannot sign or notarize a distributable build, so
leave this configuration unset and the pipeline publishes ad-hoc macOS
artifacts instead.

Encode the p12 locally (do not paste the output into chat or the repo):

```bash
base64 -i developer-id-application.p12 | pbcopy
```

On Linux use `base64 -w0 developer-id-application.p12`. Files that must never
enter git: `*.p12`, `*.cer`, `*.p8`, `*.mobileprovision`.

Delete every one of these at once if signing must be turned off again — a
partial set is a hard failure rather than a fallback.

### 4.7 macOS signing observability and timeouts

`electron-builder` prints one line before signing — `signing
file=release/mac-arm64/QianNing Agent.app platform=darwin type=distribution
identityName=...` — and then nothing until the phase is over. Three mechanisms
hide in that gap, and the macOS lanes now expose all three:

| Point in the phase | What happens | How it is visible |
|---|---|---|
| Walk | `@electron/osx-sign` walks the `.app` bundle's `Contents` and collects every Mach-O file plus nested `.app` and `.framework` bundles | `DEBUG=electron-osx-sign*` prints `Walking... <dir>`; `scripts/macos-bundle-inventory.mjs` prints the same bundle's counts right after packaging |
| Per-file signing | `codesign --force --sign <identity> --timestamp --entitlements ... <file>` runs serially, deepest file first, the app bundle last | `DEBUG=electron-osx-sign*` prints `Signing... <file>` and `Executing... <file> codesign ...`; the codesign shim times every invocation. If a keychain ever refuses to hand the key to a wrapped `codesign`, `PI_SIGNING_NO_CODESIGN_SHIM=1` runs the phase without the shim |
| Silent retry | A failing pass is retried up to three more times with a 5s/10s/15s backoff and no log line | The watchdog's `codesign-calls` and `failures` lines expose repeated passes |
| App notarization | `@electron/notarize` zips the app, uploads it, and waits for Apple's queue (`mac.notarize=true`) | `DEBUG=electron-notarize*` prints `zipping application to`, `attempting to upload file to Apple`, `notarization success`, then electron-builder prints `notarization successful` |
| DMG notarization | The DMG carries its own signature, so the next step submits it again with `xcrun notarytool submit --wait` | The same watchdog keeps that wait observable and bounded |

`scripts/macos-signing-watchdog.mjs` wraps both long phases. It forwards every
child line with a `[sign] ` prefix and keeps the child's exit code, so the
failure semantics of the lane do not change. stdout and stderr are forwarded as
two independent streams, so their relative order can differ from a direct run,
and the child receives no stdin. It prints a heartbeat while the
child is silent (elapsed time, phase, last file, active codesign target), dumps
diagnostics when the phase produces no output and no codesign activity for
`PI_SIGNING_STALL_SECONDS` (the last file, the `ps` state of the signing
processes, the codesign log tail), and reports per-file codesign timings — call
count, total, p50, p95, maximum, and the slowest files — in a `[sign] summary`
block. The knobs:

| Setting | Default | Effect |
|---|---|---|
| `PI_SIGNING_TIMEOUT_SECONDS` | 2400 (CI: 1800 packaging, 1200 DMG) | Hard limit for the wrapped phase: diagnostics are dumped, the process group is killed, and the step exits 124 instead of hanging |
| `PI_SIGNING_STALL_SECONDS` | 300 | Silence with no codesign activity for this long triggers one diagnostics dump; the phase keeps running, because Apple's notarization queue is a legitimate wait |
| `PI_SIGNING_HEARTBEAT_SECONDS` | 60 | Heartbeat interval while the child produces no output |
| `DEBUG` | `electron-osx-sign*,electron-notarize*` | Namespaces that expose walking, per-file signing, and notarization progress |

`DEBUG` lists only the two namespaces that sanitize their own command lines,
because `electron-builder`'s namespace is not safe here: builder-util prints
every spawned command through a stem list that does not cover
`security set-key-partition-list -k <p12 password>`. On top of that the watchdog
redacts the values of `CSC_KEY_PASSWORD` and `APPLE_APP_SPECIFIC_PASSWORD` at any
length, the values of `CSC_LINK` and `APPLE_ID`, and any `--password` or `-k`
argument, from everything it emits — including the diagnostics, whose process
view prints `comm` only and never `argv`, and the summary, which carries counts
and redacted target paths. GitHub additionally masks every value that comes from
a secret.

Measured on the maintainer machine, one macOS arm64 bundle needs 93 `codesign`
invocations (91 signing, 1 verification, 1 entitlement display) and about 49s of
`codesign` wall time; only 16 of those files are Mach-O code and 5 are nested
bundles. `@electron/osx-sign` also signs binary resources — 33 `.pak` files plus
`.nib`, `.dat`, `.bin`, `.png`, `.icns`, and `app.asar` — because its walk
selects every file that looks binary, not only Mach-O. Excluding exactly those
data files with `mac.signIgnore` would remove roughly three quarters of the
calls, but it changes what the release artifacts carry and needs a notarized
release to validate, so it is deliberately not enabled.

`scripts/macos-signing-diagnostics.sh` records the runner baseline before the
certificate is imported: system version, `codesign --version`, keychain
identities/list/default, `xcrun --find notarytool`, and the reachability and
latency of `http://timestamp.apple.com/ts01`. The Developer ID identity is
expected to be absent at that point, because electron-builder imports it from
`CSC_LINK` while packaging. The same holds when no signing configuration
exists at all: the script skips the identity section and warns, and only
`--require-identity` makes an absent (or unset) identity fatal.

Signer status: `@electron/osx-sign@1.3.3` is pinned exactly by
`app-builder-lib@26.15.3` and no override applies to it. Its
`signApplication()` awaits one `codesign` per file; it has no batch or parallel
path and no option or environment variable that enables one. A faster signer
therefore needs the `mac.sign` replacement hook, which is a rewrite rather than
a configuration switch, so the lane keeps the pinned signer and the diagnostics
above.

### 4.8 Update feed availability

The release attaches each platform's `latest*.yml` so packaged installs can take
the next version from Settings → About → Software update (D628 / D643).
electron-updater reads that feed and downloads the installers anonymously, so
**the repository must stay publicly readable**. Against a private repository the
GitHub asset URLs answer 404 and a manual check surfaces a failure; the client
deliberately ships no token to work around it. Making the repository private
again silently breaks the update path for every existing install.

### 4.9 macOS update feed

electron-updater resolves the macOS channel file as `latest` + `-mac`, so every
Mac — arm64 or Intel — requests `latest-mac.yml`, unlike Linux which requests
`latest-linux.yml` and Windows which requests `latest.yml`.

Because the two macOS lanes download into one directory (`merge-multiple: true`),
they cannot both write that name: each lane publishes `latest-mac-<arch>.yml`
and the publish job merges them into a single `latest-mac.yml` with
`scripts/merge-mac-update-feed.mjs`. The merged feed lists both architectures and
`MacUpdater.filterFilesForArch` selects the entry whose URL contains `arm64` on
Apple Silicon. Publishing only the arch-suffixed feeds leaves every Mac with a
404 and a failed update check while the other two platforms work, and the merge
script fails the run rather than publishing an incomplete feed.

The publish job checks out the repository before it downloads artifacts: the
merge runs `scripts/merge-mac-update-feed.mjs` from the checkout, and
`actions/download-artifact` on its own only materialises build outputs, so the
script would be missing and the job would die on a module-not-found before
reaching the release step.

### 4.10 Release asset audit

A build matrix entry can fail while the rest of the release still publishes.
Nothing about a green Release run implies every platform shipped, so the
published set is checked against the declared set twice:

- **Staged** — after the macOS feed merge, `node scripts/check-release-assets.mjs
  --version "${GITHUB_REF_NAME#v}" --dir dist` reads the directory the upload is
  about to publish and fails the job before anything reaches the release page.
  This is also the only check that reads feed contents: every `latest*.yml` must
  declare the tagged version.
- **Published** — after the upload the job re-reads the release with
  `gh release view --json assets` and runs the same script with `--assets-from`.
  An asset can still fail to attach while the action reports success, so what
  users and the updater actually see is verified separately from what the build
  produced.

A third gate exercises the Windows installer as an executable: the
`windows-upgrade` job installs the oldest of the three previous stable Windows
releases, upgrades that same directory through the next two and the candidate,
and verifies every published SHA-512, the executable and Add/Remove Programs
version, the single surviving uninstall entry, and the `~/.qianning-agent` and
`%APPDATA%\QianNing Agent` markers after each step. `publish` needs that job,
so an installer that cannot replace an installed copy never acquires a public
`latest.yml`. The scenario is E2E-266; the script is
`scripts/e2e/windows-install-upgrade.ps1`.

`scripts/check-release-assets.mjs` owns the declared list (`expectedAssets`):
Windows NSIS, portable and zip; both macOS architectures, DMG and ZIP with their
blockmaps; AppImage, deb, rpm and the Linux ASAR; the pi-host bundle and its
checksum; and the three updater feeds. Extra assets are allowed — the
per-architecture macOS feeds are intermediates — a missing one is not. Adding a
target or renaming an artifact template in `apps/desktop/package.json` updates
this list in the same commit; otherwise the next release fails the audit, which
is the intended signal.

## 4.11 Windows and Android signing policy

macOS has a signed lane (Developer ID, notarization, stapling) and an explicit
ad-hoc fallback. Windows and Android do not have an equivalent trusted identity
in the project today, so releases state their actual signing state rather than
implying a trust guarantee.

- **Windows** — tag artifacts are unsigned until an OV or EV code-signing
  certificate is provisioned as a CI secret. A self-signed certificate is not a
  substitute: it still produces a SmartScreen warning for every user and makes
  key rotation look like a security event. The release notes say the installer
  is unsigned and that SmartScreen may prompt; they never tell users to disable
  SmartScreen or bypass a warning.
- **macOS** — with `CSC_LINK`, `CSC_KEY_PASSWORD`, `APPLE_ID`,
  `APPLE_APP_SPECIFIC_PASSWORD`, and `APPLE_TEAM_ID` present, the lane signs,
  notarizes, and staples, and the release fails if verification does not pass.
  Without them it uses the explicit ad-hoc signature and labels the artifacts
  as not notarized; it does not claim Gatekeeper qualification.
- **Android** — the CI APK is debug-signed for sideloading. A store release
  needs an upload keystore held outside the repository, the same application id,
  and a strictly increasing `versionCode`. Changing the signing key after users
  install a build makes an in-place update impossible; the key and its backup
  are therefore a release decision, not a build-time convenience.
- **Key material** — private keys, keystores, passwords, and notarization
  credentials never enter the repository, build logs, release assets, or crash
  reports. A missing secret degrades to the documented unsigned lane, never to a
  generated throwaway identity presented as trusted.

## 5. Verification gates

Ad-hoc artifacts from a repository without signing configuration (§ 4.3) are
not Gatekeeper-qualified. Signed tag releases must pass the signature,
notarization, and staple checks below or the workflow fails.

Two separate notarization submissions exist, because Apple notarizes one
artifact per submission and electron-builder only covers the app:

| Artifact | Submitted by | Ticket |
|---|---|---|
| The app bundle (inside the ZIP) | electron-builder `-c.mac.notarize=true` | stapled by electron-builder |
| `QianNing-Agent-<version>-<arch>.dmg` | `scripts/notarize-and-staple-macos-release-dmg.sh` (`notarytool submit --wait`) | stapled by the same script after `status: Accepted` |

A DMG that was never submitted has no ticket, so stapling it fails with
`Could not find base64 encoded ticket ... Error 65`. Stapler retries are only
allowed after Apple returns `Accepted`.

Run after every signed release build:

```bash
for APP in apps/desktop/release/mac-*/*.app; do
  codesign -dv --verbose=4 "$APP"          # identity + hardened runtime flags
  codesign --verify --deep --strict --verbose=2 "$APP"
  spctl --assess --type execute --verbose=4 "$APP"
  xcrun stapler validate "$APP"
done
xcrun stapler validate apps/desktop/release/*.dmg
```

To read the Apple notarization log for a submission (the Release workflow does
this automatically when a submission is not accepted):

```bash
xcrun notarytool log <submission-id> \
  --apple-id "$APPLE_ID" \
  --password "$APPLE_APP_SPECIFIC_PASSWORD" \
  --team-id "$APPLE_TEAM_ID"
```

### 5.1 Package footprint gate

Inspect every native-runner package before publication and record all
compressed artifact formats, unpacked application, ASAR, Electron
framework/runtime, locale, and unpacked-native sizes. Compare them with the
previous stable release; an unexplained increase above 15% blocks publication
until reviewed.

The package inventory must confirm:

- exactly one `Resources/agent-runtime/sidecar.js` and one target-native Rust
  host binary
- no raw renderer packages such as Mermaid, Shiki, React, KaTeX, or Lucide
  under packaged `node_modules`
- no dependency `*.map`, test, example, declaration, or second agent-runtime
  tree in ASAR
- required third-party license and notice files remain in ASAR or
  `Resources/licenses` when their non-runtime package trees are pruned
- only the configured English, Simplified Chinese, Traditional Chinese,
  Turkish, German, Spanish, French, and Korean Chromium locale packs

The first audited optimized package establishes the platform baseline. Keep
per-platform measurements rather than applying one budget to different
Electron target layouts.

The first macOS arm64 baseline was captured on 2026-07-30 from an unsigned
`electron-builder --dir` package. Sizes below sum regular-file bytes so they
remain comparable across filesystems; the compressed artifact is not
applicable to this directory-only validation build.

| Inventory | Bytes | MiB |
|---|---:|---:|
| Unpacked application | 251,724,810 | 240.1 |
| `Contents/Frameworks` | 218,567,792 | 208.4 |
| `Contents/Resources` | 33,102,807 | 31.6 |
| `Resources/app.asar` | 20,944,962 | 20.0 |
| `Resources/app.asar.unpacked` native payload | 137,336 | 0.1 |
| Historical English and Simplified Chinese Chromium locale packs baseline | 1,033,673 | 1.0 |
| Agent sidecar | 3,258,983 | 3.1 |
| Rust host | 7,160,000 | 6.8 |

The pre-optimization unpacked regular-file total was 559,355,716 bytes
(533.4 MiB). The audited package is 307,630,906 bytes smaller, a 55.0%
reduction. Its curated renderer output is 14.1 MiB, down from 20.5 MiB.

#### Renderer output budget

The renderer bundle carries three standing controls. Regressing any of them
shows up as renderer growth in the table above and must be explained before
publication:

- **Minification is explicit.** `electron-vite` hard-defaults the renderer
  preset to `minify: false`, unlike plain Vite, so
  `apps/desktop/electron.vite.config.ts` sets `minify: "esbuild"`. Removing it
  silently doubles emitted JS.
- **Legacy font formats are stripped.** The `pi-drop-legacy-font-fallbacks`
  plugin removes `woff` and `truetype` `src` entries before Vite registers
  them as assets. The bundled Chromium supports `woff2` universally, so those
  faces would be emitted and never served.
- **Brand marks are renderer-sized.** `src/assets/brand/logo.png` is the single
  transparent renderer mark: it is not theme-dependent, and the renderer never
  imports a build master. `build/icon_1024.png` is the installer-icon master
  and must not be imported by the renderer.

Renderer output measured on 2026-08-26 after applying these three controls,
against the same tree at `v0.10.8`:

| Renderer group | Before | After |
|---|---:|---:|
| JavaScript (120 chunks) | 12.53 MiB | 7.72 MiB |
| `woff2` | 15.71 MiB | 15.71 MiB |
| `woff` + `ttf` legacy fallbacks (40 files) | 0.78 MiB | 0 |
| PNG brand assets | 1.23 MiB | 0.27 MiB |
| CSS | 0.42 MiB | 0.35 MiB |
| **Total `out/renderer`** | **31 MiB** | **24 MiB** |

The renderer no longer emits any application font face. D598 / ADR 0298 removed
the four bundled families (Geist, Inter, Noto Sans SC, LXGW WenKai), so the only
`woff2` files left in `out/renderer` are KaTeX's math glyphs. Measured on this
machine from a clean `pnpm install --frozen-lockfile`, with and without the
removal:

| Renderer group | Bundled fonts | After D598 |
|---|---:|---:|
| JavaScript (121 chunks) | 9.04 MiB | 9.04 MiB |
| `woff2` (23 → 19 files) | 15.71 MiB | 0.24 MiB |
| CSS (1 file) | 0.48 MiB | 0.48 MiB |
| PNG brand assets (4 files) | 0.08 MiB | 0.08 MiB |
| GIF (2 files) | 0.05 MiB | 0.05 MiB |
| **Total `out/renderer`** (152 → 148 files) | **25.36 MiB** | **9.89 MiB** |

The entire difference is the four deleted faces, at the sizes the build reports:
`lxgw-wenkai.woff2` 8,016.75 kB, `noto-sans-sc.woff2` 7,782.07 kB,
`inter.woff2` 352.24 kB, and `geist.woff2` 69.65 kB — 16,220.71 kB, which is the
whole 15.47 MiB drop in the total. Chinese text now renders from the system tier
(`PingFang SC`, `Hiragino Sans GB`, `Microsoft YaHei`), so no glyph coverage is
lost to subsetting: no face ships.
The other two controls are unchanged: minification stays explicit, and the
legacy `woff`/`truetype` strip stays because KaTeX still declares those sources.

The three-controls table above is the `v0.10.8` record and predates the removal,
so its `woff2` row is no longer current.

Manual smoke on a clean profile (`PI_DESKTOP_DATA_DIR=$(mktemp -d)`):

1. `pnpm dev` launches with `QianNing Agent` in the macOS application menu and the
   canonical icon in both the Dock and native About panel; no Electron brand is
   visible.
2. App launches from DMG install, window appears, and the application-menu,
   About-panel, and Dock branding match the development lane.
3. Empty home and expanded/collapsed sidebar show the canonical QianNing Agent
   logo; composer prompt rows have no leading brand icon; New task and
   project/Temporary create controls use the message-plus session icon.
4. Onboarding checklist appears; configure provider; one streamed chat turn.
5. One permissioned tool call (Write) allow + deny paths.
6. Quit/relaunch → session history restored, window bounds restored.
7. `~/.qianning-agent/logs/` contains categorized NDJSON under `app/`, `host/`,
   and `agent/`; key lifecycle, tool, provider, plugin, and error records are
   available without dedicated timing files.
8. With network access disabled, the shell still starts; English/Chinese
   switching, syntax highlighting, shell highlighting, KaTeX, Mermaid
   fallback/rendering, host health, and sidecar health continue to use packaged
   local assets.

## 6. Native-runner release packages

The repository exposes native-runner commands for every release target. Each
packaging command first runs `build:host-release`, then bundles the agent
runtime and Electron app. D126/D285/D603 tag workflows publish these outputs and
their electron-updater manifests. Run a target command on that target OS:

```text
macOS Apple Silicon: pnpm --filter @pi-desktop/desktop run dist:mac:unsigned
macOS Intel (x64):   pnpm --filter @pi-desktop/desktop run dist:mac:unsigned

Each runs on its own native runner, so electron-builder picks up the host
architecture; the arch is not passed on the command line (see below).
Windows: pnpm --filter @pi-desktop/desktop dist:win
Linux:   pnpm --filter @pi-desktop/desktop dist:linux
```

The Windows `dist:win` command runs `scripts/build-desktop-release.mjs`,
which invokes electron-builder once for NSIS and once for ZIP so each package
gets the correct updater distribution marker.

The macOS packages include `bin/QianNing-Agent-Host-Core` built for their runner
architecture; Windows includes `bin/QianNing-Agent-Host-Core.exe`; Linux includes
`bin/QianNing-Agent-Host-Core`. Signing and rollback remain release hardening
work; the Windows installer upgrade chain is a tag gate (E2E-266).
Publication is active under D126/D285/D603.

Native-runner output matrix:

- macOS arm64: `QianNing-Agent-<version>-arm64.dmg` and
  `QianNing-Agent-<version>-arm64-mac.zip`
- macOS Intel x64: `QianNing-Agent-<version>-x64.dmg` and
  `QianNing-Agent-<version>-x64-mac.zip`
- Windows x64: NSIS installer `QianNing-Agent-Setup-<version>.exe`, portable
  export `QianNing-Agent-Portable-<version>.exe`, and portable ZIP
  `QianNing-Agent-Portable-<version>.zip`
- Linux x64: AppImage, deb, and rpm
- Linux x64 system Electron asset: `QianNing-Agent-<version>-linux-x64.asar`

The portable Windows ZIP target does not write `latest.yml`. The Windows
release helper builds NSIS and ZIP separately and stamps the ZIP app metadata
with `piDistribution = "zip"`; packaged ZIP runs use notify-and-link delivery.
Legacy portable executables remain manual when `PORTABLE_EXECUTABLE_FILE` is
present. NSIS keeps the in-app download and quit-and-install lane. Data stays
in the existing application data directory. Users extract the ZIP and launch
`QianNing Agent.exe` directly, so the package does not run a self-extracting
wrapper or request administrator execution.

RPM targets pass `_build_id_links none` to FPM. Bundled Electron binaries live
under `/opt/QianNing Agent`; omitting global `/usr/lib/.build-id` links prevents
collisions with other applications that bundle the same Electron binaries.

The ASAR asset contains the Electron application archive, not a complete Linux
distribution. To repackage it, place it as the application archive in the
target Electron resources layout together with the native host and other
resources from the target package, then launch it with:

```bash
electron QianNing-Agent-<version>-linux-x64.asar
```

Shell smoke on each native runner:

1. Confirm no File/Edit/View/Window/Help menu appears inside the window.
2. Verify F10 and Shift+F10 remain available to focused content.
3. Execute application and editing shortcuts from a focused editor.
4. Minimize, maximize, restore, and close from the custom controls.
5. Relaunch with `PI_DESKTOP_START_MAXIMIZED=1`; confirm the initial
   maximize/restore glyph matches the queried native state.
6. Verify unknown menu/window IPC actions fail with the window open and closed.

## 7. Known limitations

- Linux deb/rpm and the Windows portable ZIP remain notify-and-link update
  modes. Packaged macOS, Windows NSIS, and Linux AppImage use in-app
  `electron-updater`.
- Linux x64 packages are built on Ubuntu 22.04 so host-core needs glibc 2.35
  or newer (Ubuntu 22.04, Debian 12, Fedora 36+). The tag job runs
  `scripts/check-linux-host-glibc.mjs` and refuses a binary that needs a
  newer glibc.
- Staged rollout and prerelease channel policy remain open release work; the
  remote-control rollback procedure lives in §8. Existing unsigned macOS
  installs may need one manual signed DMG before in-app updates succeed.

## 8. Remote control rollback

The remote `pi-host` lane has a Host-wide kill switch, plus per-device
revocation. There is no desktop-settings master switch: the kill switch is a
sentinel file on the Host, so it stays available even when the desktop is
unreachable. The exposure gate is per-host: a `pi-host` accepts connections
only after the pairing exchange, and each device credential is independently
revocable. Rollback does not touch local sessions or the desktop's own data
directory.

1. **Stop accepting remote work.** Remove the host in Connections, or run
   `pi-host --pair` on the remote machine no longer and stop the process. The
   desktop's `remoteHost/remove` IPC closes the live connection, closes its SSH
   tunnel, and deletes the host record. New connections are refused when the
   process is stopped; a token alone cannot revive a stopped listener.
2. **Revoke a leaked or retired device.** From an owner connection:
   `session/revoke` with `{ deviceId }` (owner-only). The Host marks the device
   revoked and the next handshake fails with `REMOTE_AUTH_FAILED`. Revocation
   is stored in the Host credential file under its data directory, so it
   survives restart.
3. **Do not replay work.** Rollback never deletes or rewrites a transcript and
   never re-runs a turn. A remote session that was mid-turn is left as the
   Host recorded it; the desktop can still open it after a later re-pair.
4. **Remote data retention.** The Host owns its data directory, default
   `~/.pi-desktop` on the remote machine (override with `--data-dir` or
   `PI_DESKTOP_DATA_DIR`). Stopping or removing the host does not delete it.
   Transcripts, the session catalog, and the device credential remain there
   for reconciliation or a deliberate, backed-up removal. The desktop's local
   data directory is a separate store and must not be removed as part of a
   remote rollback.
5. **Incident owner.** The repository security maintainer on duty owns a
   remote-control incident: containment first (steps 1–2), then a timeline and
   credential rotation. Report privately through the repository's security
   advisory channel rather than a public issue.
6. **Host-wide kill switch.** On the remote machine, create
   `<data-dir>/remote-control.disabled` (default `~/.pi-desktop/remote-control.disabled`).
   Within one second the Host cancels every queued turn, drops all live remote
   connections, and refuses new upgrades with HTTP 503 while already-running
   turns continue. Remove the file to admit connections again; canceled queue
   entries are not replayed. Local desktop sessions and transcripts are never
   touched.
7. **Feature flag boundary.** A future desktop-level flag must preserve the
   same rules: reject new remote connections and cancel queued remote turns
   while keeping already-running local desktop sessions and completed
   transcripts intact. A flag change alone must never replay a turn.

Rollback is complete when the affected Host refuses new connections, every
device that should lose access fails handshake with `REMOTE_AUTH_FAILED`, and
local desktop sessions still open and run.
