import { deEntries } from "./changelog-de.js";
import { esEntries } from "./changelog-es.js";
import { frEntries } from "./changelog-fr.js";
import { koEntries } from "./changelog-ko.js";
import { ptBREntries } from "./changelog-pt-BR.js";
import { trEntries } from "./changelog-tr.js";

/**
 * Shipped-locale product changelog for QianNing Agent app releases.
 *
 * English is the source of truth (ADR 0009). The translated catalogs mirror
 * the same versions and bullet counts so in-app "what's new" can follow the
 * active UI locale without a network fetch or renderer-supplied feed URL.
 *
 * Update this file before cutting a release tag. GitHub release bodies may
 * still be auto-generated for the web; they are not the in-app source.
 * Stable product versions only — omit pre-releases.
 */

export type ChangelogLocale = "en" | "zh-CN" | "zh-TW" | "tr" | "de" | "es" | "fr" | "ko" | "pt-BR";

export type ChangelogEntry = {
  /** Semver without a leading `v`, matching apps/desktop package version. */
  version: string;
  /** Optional ISO date (YYYY-MM-DD) of the release. */
  date?: string;
  /** Short user-facing highlights; keep each line one idea. */
  highlights: string[];
};

const enEntries: ChangelogEntry[] = [
  {
    version: "3.0.2",
    date: "2026-12-25",
    highlights: [
      "Workspace review, plan approval, audit logging, and transcript recovery are safer: Git diff commands ignore repository hooks, fsmonitor and textconv helpers, Plan/Goal approval follows the owning session's permission, credential key names are redacted before audit writes, and torn transcript tails no longer fail message updates.",
      "Windows tooling is more faithful: PowerShell pipeline objects use console formatting while native stderr and exit codes are preserved, and Read/Edit keep BOM-marked UTF-16 LE/BE files in their original encoding and byte order.",
    ],
  },
  {
    version: "3.0.1",
    date: "2026-12-24",
    highlights: [
      "Canvas project and editor headers now reserve the window titlebar band and wrap on narrow widths, so the title, Import JSON, Open workbench, and new-video actions stay fully visible.",
      "Image nodes with an output now offer an image-to-video action in the inspector, in addition to deriving from the preview dialog.",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-12-23",
    highlights: [
      "New infinite media canvas: place library images and videos on a visual board, write prompts in text nodes, connect reference images and first/last video frames, and keep every render as a library reference.",
      "Shape a board with multi-select and marquee selection, align/distribute and snapping guides, titled group frames that collapse and move as one, text notes, resize handles, keyboard nudging, node search, find-and-replace, and one-step undo/redo that survives reopening.",
      "Generate directly on canvas nodes and queue selections through the existing workbench service, with progress, retries, pause/resume, stop, stop-on-failure, and waiting jobs restored paused after reopening.",
      "Work with outputs in a larger preview with paging, open/save/reveal/copy-path actions, image dimensions and video duration, batch export named after node titles, and JSON import, merge, and export for whole boards.",
      "Canvas documents are stored in host-core schema v31 with optimistic revisions; missing library assets degrade to placeholders, undo history and waiting queues persist per canvas, and the 500-node path drops repeated linear lookups.",
      "Windows SSH hosts can authenticate with a password through an askpass helper run by the app executable; the secret lives only in a short-lived 0600 file and never appears on the SSH command line.",
    ],
  },
  {
    version: "2.17.1",
    date: "2026-12-15",
    highlights: [
      "The Connections host metrics line now refreshes every ten seconds while the link is open, so queue depth, pending approvals, and RSS stay current instead of freezing at connect time.",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-12-15",
    highlights: [
      "A Host-wide remote kill switch: creating `remote-control.disabled` in the remote data directory cancels queued turns, drops live remote connections, and refuses new ones; running turns and local sessions keep going. Remove the file to re-enable.",
    ],
  },
  {
    version: "2.16.2",
    date: "2026-12-14",
    highlights: [
      "The Connections card shows the paired Host's operational snapshot — connected clients, sessions, queued turns, pending approvals, and RSS — and clears it when the link drops.",
    ],
  },
  {
    version: "2.16.1",
    date: "2026-12-13",
    highlights: [
      "Plugin details mark a signed catalog version with a Signed badge and explain that the host verifies the signature before install.",
    ],
  },
  {
    version: "2.16.0",
    date: "2026-12-13",
    highlights: [
      "Marketplace packages can carry an Ed25519 publisher signature. The host verifies it before download and pins the publisher key on the first signed install, so a later key swap or an unsigned update is refused. Schema unchanged.",
    ],
  },
  {
    version: "2.15.5",
    date: "2026-12-13",
    highlights: [
      "Remote permission ceilings are now enforced at the tool gate: the durable turn freezes its effective mode, and a broader value can never widen execution. Schema v30.",
    ],
  },
  {
    version: "2.15.4",
    date: "2026-12-13",
    highlights: [
      "Deleting a message in a long session stays inside host-core, so the remaining transcript no longer has to clear the 64 MiB host request limit.",
      "The project row menu measures its own height before placing itself, keeping the last item inside the window.",
    ],
  },
  {
    version: "2.15.3",
    date: "2026-12-12",
    highlights: [
      "Android APK builds try Maven Central mirrors before the rate-limited canonical host, so a shared CI runner cannot lose the APK to HTTP 429.",
    ],
  },
  {
    version: "2.15.2",
    date: "2026-12-12",
    highlights: [
      "Plugin host processes now run under Node's permission model: raw filesystem writes, child processes, workers and native addons are denied, while capabilities continue through the host broker.",
    ],
  },
  {
    version: "2.15.1",
    date: "2026-12-11",
    highlights: [
      "Claude Code and OpenCode now stream their replies, resume their saved session, and record input/output/cache usage in the transcript.",
      "OpenCode now reads the real part text and step_finish token fields instead of dropping them.",
    ],
  },
  {
    version: "2.15.0",
    date: "2026-12-11",
    highlights: [
      "Claude Code and OpenCode can now run as first-class worktree sessions alongside Codex, with the same transcript, search, export and stop behavior.",
      "Codex replies stream into the transcript while the turn runs, and the adapter refuses unsupported CLI versions.",
      "Worktrees can apply their changes to the project without committing; conflicts name the files and keep the checkout ready to fix.",
    ],
  },
  {
    version: "2.14.0",
    date: "2026-12-10",
    highlights: [
      "Codex is now a first-class session runtime: create a Codex task in a worktree, keep its thread across restarts, and see both sides of each turn in the normal transcript. Schema v29.",
    ],
  },
  {
    version: "2.13.0",
    date: "2026-12-09",
    highlights: [
      "Codex review conversations in worktrees now persist across dialog close and app restart, with a Clear review action. They remain separate from the main transcript.",
    ],
  },
  {
    version: "2.12.0",
    date: "2026-12-08",
    highlights: [
      "Codex review in worktrees now supports follow-up turns in the same thread. The conversation stays in the dialog and is not saved.",
    ],
  },
  {
    version: "2.11.0",
    date: "2026-12-08",
    highlights: [
      "Worktree review can run a one-shot, read-only Codex pass in the checkout. It cannot edit files and the result stays in the dialog.",
    ],
  },
  {
    version: "2.10.0",
    date: "2026-12-07",
    highlights: [
      "The worktree review dialog can merge with a normal `--no-ff` merge commit as well as a squash commit; conflicts still abort before the project is committed.",
    ],
  },
  {
    version: "2.9.0",
    date: "2026-12-07",
    highlights: [
      "Settings now detects installed Claude Code, Codex and OpenCode executables with a version-only handshake; no prompt or tool path is enabled.",
      "Orphaned worktree metadata can be forgotten explicitly; the action never deletes a directory and refuses when the checkout path has reappeared.",
      "Worktree base branches may be remote-tracking refs such as origin/develop, with merge preconditions comparing the underlying branch name.",
    ],
  },
  {
    version: "2.8.0",
    date: "2026-12-07",
    highlights: [
      "Choose a local base branch per project for isolated tasks; an empty field keeps the checked-out branch, and an unknown branch is rejected before a session row is written.",
      "Mark isolated sessions in the phone's session list and drawer with their worktree branch, without adding merge or discard controls.",
    ],
  },
  {
    version: "2.7.1",
    date: "2026-12-07",
    highlights: [
      "Copied `.env` and `.env.local` files are now added to the worktree exclude list, so a checkpoint or squash merge cannot commit them. The real Electron E2E verifies the env file reaches the checkout without entering the merge commit.",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-12-07",
    highlights: [
      "Copy `.env` and `.env.local` into an isolated task checkout on explicit request from the worktree dialog. The fixed allowlist refuses symlinks, caps files at 256 KB, and never overwrites an existing checkout file.",
    ],
  },
  {
    version: "2.6.2",
    date: "2026-12-06",
    highlights: [
      "Worktree status, diff, merge, discard and prepare now reach the host RPC handler; before this fix the UI answered method not found after creating the worktree.",
      "Add a real Electron E2E for the worktree flow: create an isolated session, show the diff, merge it, and verify the checkout is removed.",
    ],
  },
  {
    version: "2.6.1",
    date: "2026-12-06",
    highlights: [
      "Automatic worktree setup is now limited to Node, Cargo and Go; Python installers stay on the manual checkout path, so the one-click action cannot run build-backend code.",
      "A project cannot enable the isolated-worktree default until a git branch is loaded, while an already-enabled project can still turn it off.",
      "The worktree review dialog now accepts an optional squash commit message instead of always using the host default.",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-12-06",
    highlights: [
      "New tasks can run in an isolated git worktree: review the diff, open the checkout, install dependencies, then merge it as one squash commit or discard it.",
      "A project can make isolated worktrees the default for its new tasks, and isolated sessions are marked in the sidebar and the hover card.",
      "A fresh worktree can install dependencies from a fixed lockfile allowlist with Node lifecycle scripts disabled; unsupported project types stay manual.",
    ],
  },
  {
    version: "2.5.1",
    date: "2026-12-05",
    highlights: [
      "The connections warning now has proper padding, with the icon, copy, and action button spaced instead of touching the edges.",
      "The built-in skin rail wraps instead of hiding its scrollbar: every theme stays on screen and can be clicked, including at narrow widths.",
      "Five new built-in palettes — Sea Salt, Celadon, Graphite, Dusk, and Indigo — bring the theme grid to twelve entries and fill the empty side of the row.",
    ],
  },
  {
    version: "2.5.0",
    date: "2026-12-05",
    highlights: [
      "Skill library now counts every use and can archive, lock, and pin a skill without moving its files. A lock blocks content edits, an archive keeps the skill out of the active catalog, and a pin holds it at the top.",
      "Every skill edit keeps the previous document. The new one-step rollback restores it, and the Settings menu groups those controls together.",
      "Skill packages are safer to import: create, update, import, and package-resource writes reject embedded credentials; JavaScript/TypeScript resources are parsed for local execution, dynamic loading, and `process.env` before they are accepted.",
      "SQLite writes now wait with a bounded budget, and large backfills resume from where they stopped after a restart instead of starting over.",
    ],
  },
  {
    version: "2.4.2",
    date: "2026-11-19",
    highlights: [
      "A reply that starts repeating itself now stops at the repeat. The part that was not a loop stays in the transcript, and the turn ends with a retriable error instead of billing to the end of the output budget.",
      "Bash output previews keep both the first and the last of a long result. They cut only on valid UTF-8 boundaries, and the marker states how many bytes were lost inside a clipped line, so a final assertion result or error marker is no longer discarded while the notice claims nothing was omitted.",
    ],
  },
  {
    version: "2.4.1",
    date: "2026-11-16",
    highlights: [
      "The phone's Info page shows one update entry again. The desktop updater used to render there too, where electron-updater does not exist — it could only report that this package cannot install updates.",
      "A phone update now downloads before the tap: the APK lands in the cache as soon as a newer build is found, and installing only hands the finished file to the system installer.",
      "A failed download no longer prints the transport error. \"download-failed:timeout\" became the sentence the row already had for a release page it cannot reach.",
    ],
  },
  {
    version: "2.4.0",
    date: "2026-11-12",
    highlights: [
    "Two more channels: Yuanbao and Raft — both receive and send. Twenty-seven of the thirty-three candidates now work.",
    "Yuanbao speaks protobuf over a WebSocket: one connection, a signed handshake, an acknowledgement for every frame, and its loop runs in the Host next to the sending side, so the wire is written once.",
    "Raft is the polling one: the Host pulls one bounded inbox batch, answers what it finds, and commits the batch's cursor only after the message has been delivered. Its sends are the only ones outside the delivery ledger, because the service publishes no HTTP route for posting.",
    "Fixed a startup fault that could take the whole window down: Main derived its own directory instead of depending on the bundler's per-chunk shim, which a changed chunk graph could silently leave out.",
    ],
  },
  {
    version: "2.3.1",
    date: "2026-11-10",
    highlights: [
      "Two more channels: BlueBubbles for iMessage through a Mac, and SimpleX through the daemon you run — both receive and send.",
      "BlueBubbles is the bridge iMessage clients already use: the server runs on a Mac signed into Messages, and this Host is its client. A reply is recognised as the bridge's own echo and never read back as a command.",
      "SimpleX is the first channel that speaks only over a WebSocket, in both directions: the daemon owns the identity, so there is no public URL and no credential to store.",
      "The messaging chapter of the settings spec now states what shipped — 25 channels, the shared receiver's signature schemes, and the conditional sends (WeChat's 48 hours, QQ's monthly cap, WhatsApp's write-first rule, Graph's renewable hour).",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-10",
    highlights: [
      "Ten new channels — Feishu, WeCom apps, LINE, Twilio SMS, Google Chat, Microsoft Teams, WhatsApp Cloud, WeChat Official Accounts, QQ bots and Microsoft Graph — each receiving and sending.",
      "One shared callback receiver carries all of them: a platform supplies only its signature check and its projection, so the replay window, the durable dedupe and the body limit are written once instead of ten times.",
      "The Microsoft Graph subscription renews itself — it lives an hour, so it is extended at four fifths of that and recreated when the platform says it is gone.",
      "Every name in the platform list now states what it actually does: the channels that work can be configured, and the ones that do not say what is missing.",
    ],
  },
  {
    version: "2.2.9",
    date: "2026-11-08",
    highlights: [
      "Opening a conversation on the phone no longer leaves the conversation list above it; the conversation covers the list the way a deeper screen should.",
      "The phone transcript renders markdown, so headings, lists, code and quotes read as formatted text instead of raw hashes and backticks.",
      "Each conversation on the phone can be renamed or deleted, and both run on the computer: session/rename and session/delete, followed by a reload from the host.",
    ],
  },
  {
    version: "2.2.8",
    date: "2026-11-08",
    highlights: [
      "Opening a long conversation on the phone now asks the computer for its newest 200 messages instead of the whole transcript, because the HTTP profile finally forwards query parameters to the operation.",
    ],
  },
  {
    version: "2.2.7",
    date: "2026-11-08",
    highlights: [
      "The two pairing rows sit on one line again: the field and the token take the room that is left, the button keeps its width at the end, and a long token ends in an ellipsis instead of a column of wrapped fragments.",
    ],
  },
  {
    version: "2.2.6",
    date: "2026-11-08",
    highlights: [
      "A conversation can be started from the phone: the computer's conversation screen has a New action, which creates the session there with that computer's own model defaults.",
    ],
  },
  {
    version: "2.2.5",
    date: "2026-11-07",
    highlights: [
      "The pairing rows stack: the device name field has an edge of its own so it reads as a field, and the buttons sit at the end of the row instead of being squeezed into it.",
      "The pairing code is 132px — big enough to scan from a phone held beside the screen, small enough to leave the settings around it alone.",
    ],
  },
  {
    version: "2.2.4",
    date: "2026-11-07",
    highlights: [
      "The phone updates itself now. Settings asks the release page for the newest build, and when there is one it downloads the APK and opens the system installer, so a sideloaded copy no longer means re-downloading by hand.",
      "The remote-access buttons keep their labels on one line; a squeezed control column used to break 签发令牌 between characters into a vertical stack.",
    ],
  },
  {
    version: "2.2.3",
    date: "2026-11-07",
    highlights: [
      "A turn that stops to ask now asks on the phone too: the approval card shows the decisions that computer will actually accept, and the answer goes straight back to the running turn.",
      "An answer is visible while it is being written instead of arriving in one block when it finishes, because the phone reads the host's live items and not only the settled transcript.",
      "Tool output is one quiet line carrying the tool's name, and the host's own system messages stay on the computer instead of appearing as prose in the conversation.",
    ],
  },
  {
    version: "2.2.2",
    date: "2026-11-07",
    highlights: [
      "The phone's remote page is three screens now instead of one long column: the computers, that computer's conversations, and one conversation. Back goes up a level, not out.",
      "Pairing takes the link the computer copies. One paste carries both the address and the token, a scanned code pairs in the same tap, and typing the two by hand is still there one switch away.",
      "A computer with thousands of conversations no longer lays out every row at once: the phone shows the head of the list, filters as you type, and grows as you scroll.",
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-06",
    highlights: [
      "Remote access stays on across a desktop restart. A listener you switched on comes back at launch and keeps retrying while the network is still coming up, instead of leaving the phone dialing a port that nothing answers on.",
      "The phone's remote page was rebuilt. A computer is one card; opening it lists that computer's conversations, and opening a conversation shows the transcript and lets you keep talking in it.",
      "An unreachable computer now says what to check, instead of printing the socket layer's port numbers and elapsed milliseconds.",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-11-06",
    highlights: [
      "The skin centre is a gallery now: every skin is shown on the surface it actually paints, and the live wallpaper runs behind the picker instead of a flat still. Editing, importing and deleting sit on the card they belong to, so a skin is no longer a name to remember.",
      "A live wallpaper project can be a scene or a web page, and it becomes a skin background directly — from a folder, from a ZIP, or by dragging it onto the window. Projects with no still get one captured on import, so every card shows the surface it will paint.",
      "Five curated wallpapers ship with the app, their creators credited beside them.",
      "The phone finishes a long answer in the background instead of losing it when you switch away, and a scheduled task now opens on time rather than minutes late.",
      "First run on Android explains itself in three screens: notifications, staying awake while a task runs, and exact schedule times. Each one shows what the system currently allows, and every one can be skipped.",
      "The 千凝 (fox) appearance has been retired.",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-27",
    highlights: [
      "Outbound redaction, off by default. When it is on, a request that would carry an API key, a connection string or an ID number reaches the model with a typed placeholder instead, and a phone number reaches it as a different number of the same shape — there is nothing for the model to react to, and the real value is put back before the reply is read. A rewrite that fails fails the request rather than sending it unscrubbed.",
      "The row under the switch reports how many values are stored and can clear them. Clearing is immediate and cannot be undone, and it does not rewrite messages that already show a substitute.",
    ],
  },

  {
    version: "2.0.0",
    date: "2026-10-26",
    highlights: [
      "Three ways into messaging that are not another chat adapter. Signal connects an encrypted channel where the rule about who may speak is the product's, not the transport's. A local messaging endpoint accepts a token that is the whole identity, so automation without a chat client can open a session. And a shared inbound webhook gives every supported platform one public address, `/webhooks/<platform>`, signed with a timestamp and a delivery id and answered before the turn starts, so a slow answer never loses a message.",
      "Inline visualizations. An agent can leave a bounded HTML, SVG, JSON, CSV or text artifact in the transcript as a card. The feature is off by default and the preview runs in a sandbox with no scripts and no access to the app. A second switch allows the artifact's own scripts — still an opaque origin, still no network — and Save as visual keeps a finished answer as an artifact without asking the model to write it again.",
      "Skills are now delivered, not merely advertised. The catalog is grouped, every description fits a 120-character budget, and a conservative lexical match can preload at most one body with the first prompt. A group whose every member needs an unconfigured model stays out of the list entirely, and `pnpm skills:usage` reports the local load counts that turn the next pruning round into an evidence question.",
      "A turn is aborted only when the abort was accepted. A cancel that threw, timed out or was refused used to settle the turn as stopped while the work continued; settlement now follows the answer, and a failed request ends with its own error code. Aborting a session the runtime does not know no longer reports success for doing nothing.",
      "Hosted web search runs on the 1.4.0 kernel again. pi-ai 1.4.0 dropped the provider's server tool, so the runtime restores the search blocks, their replay and the adapter binding through public hooks instead of patching the adapter. The same upgrade fixes the Responses stream breaking after its terminal event and cross-model thinking folding on session restore.",
      "Smaller corrections. The quit question belongs to the app and now appears from the tray too. A custom OpenAI-compatible endpoint no longer receives `reasoning_effort` it never declared support for.",
    ],
  },
      {
        version: "1.0.0",
        date: "2026-10-19",
        highlights: [
        "Nine messaging channels now connect the app to real services, in both directions: Telegram, Slack, Discord, Mattermost, Matrix, IRC, Home Assistant, ntfy and email each send a turn's answer out and take the next message back, over a transport the product actually speaks rather than a webhook that only knows summaries. A credential is never part of a stored record — it goes to the host's secret store under its own reference, and turning a channel off clears its configuration while leaving the token where it was. The page lists all thirty-three platforms the product's catalogue covers; the twenty-four this build cannot run yet say which kind of work they need — an outgoing long connection, a public callback endpoint, a poll or local bridge, a transport that is not a chat channel at all, or platform-side approval — because “not supported” without the reason is not a fact a user can act on.",
        "Eighty-three built-in skills ship inside the application, up from three, and the app discovers them in the resource directory instead of a hand-maintained list, so a skill that is installed is a skill that is offered. They cover the work this product is actually used for — documents someone hands you, images and sound, reading a system and finding out why it breaks, and maintaining a product you did not write — and each one carries a provenance note checked in CI, rather than borrowed text with no stated origin.",
        "A remote session is now as complete as a local one. Its terminal is carried over the relay, its workspace is resolved on the host that owns the files, and the connection comes back by itself after a drop: the sessions and terminals being watched are resubscribed from the cursor each stream holds, instead of replaying a backlog the desktop never had. Desktop tools are relayed into a remote session too, with one deliberate refusal — a plugin tool that needs the workspace or the filesystem is rejected because the two machines do not share one, and its reason reaches the client instead of being swallowed. A failing tool is a failed tool, never a failed turn.",
        "Who may act on a session is now a fact the host enforces, not a role a caller can claim. Sessions carry an owner, and a session-addressed operation is admitted once on the path every caller shares when the principal holds the owner role or is that owner; a session with no recorded owner is reached through the owner role, so every existing session behaves exactly as before. Two real holes were reproduced and closed on the way: turn and approval operations resolved their session from an in-memory index that invented state for any id, and a terminal re-attach was authorised against the session the caller named rather than the one the terminal belongs to. The remote protocol gained no operation, parameter or error code, and the two residuals that remain are written down as accepted rather than implied to be closed.",
        "Settings stopped describing the same machine twice. Connections and Remote Hosts were two layers of one subject — where the agent may work, and whether our host runtime is running there — so they are now one card per machine, with a single add flow, one delete that names what it removed, and the live connection state on the same row. Cloud sync left the navigation without being deleted. The messaging page is its own subject and reports three things that fail for three different reasons — enabled, still needs setup, gateway running — each derived from stored state rather than inferred from the others, which is what stops a channel looking healthy because a sibling's loop happens to be up.",
        ],
      },
      {
        version: "0.20.0",
        date: "2026-10-10",
        highlights: [
        "A library record now names which provider produced a render, not only which model. Two providers can serve the same model name, so a row that said only \"gpt-image-1\" could not tell you which subscription had made the picture you were looking at, and re-running it meant guessing. The provider is recorded at the moment the render is accepted, which is when it is actually known: a request that was refused or failed records no provider, because none was ever resolved. Older rows are untouched and show the model alone, exactly as they did before.",
        "An image row leads with a small copy of the render instead of decoding the full-size file. Writing that copy at the moment the render lands keeps the history cheap to browse: the row loads a 64-pixel picture rather than a multi-megabyte one, and opening the library no longer means decoding every render at full size. The copy is written by the same process that writes the render, lands beside it inside the library, is removed with it, and is decoration only — a row with no copy simply falls back to the render itself.",
        "A clip row now shows a picture, taken from the clip itself. A finished clip had no picture at all because nothing put one on disk, even though the app can decode one to play it: the frame is now taken when the render finishes and kept beside the clip inside the library, so browsing the history tells you which clip is which without opening any of them. A clip with no frame keeps the plain row it always had — no broken image, no placeholder.",
        ],
      },
      {
        version: "0.19.0",
        date: "2026-10-09",
        highlights: [
        "A conversation prompt can be saved once and reused anywhere. Retyping the same persona for every new conversation was the friction, so the prompt editor now carries a saved-prompt shelf: name the text you are editing, and later pick it from the shelf to fill the editor — in the conversation you are in or a new one. The shelf is deliberately not a second persona scope: it keeps source text in the host's existing key-value store, applying one only fills the dialog's draft, which you then save as that conversation's own prompt, and nothing is ever applied to a conversation on its own.",
        "A brand-new install follows the system theme instead of opening dark on a light desktop. The shell already followed the operating system when no preference was stored, but the host's default settings object handed it \"dark\", so the fallback never ran and dark was what a new install obeyed. The default now asks for \"system\", and the first paint reads the system's own preference instead of hard-coding dark, so a light desktop no longer flashes the dark plate before anything has been stored. Dark stays the palette the shell is designed around; an install that has already stored a theme is untouched, which is what a default means.",
        "The media library can be managed, and a render that fails now says why. Each history row carries its own remove control, the list header carries clear and open-folder plus how many entries are kept against the cap, and every removal is second-confirmed and lands in the operating system's recycle bin rather than deleting something you paid for. A failed or cancelled run records its error code and reads as a sentence instead of a blank line, image rows lead with a 32px thumbnail of their first succeeded output, and a row no longer points a preview at a file that was never written.",
        "The compose draft survives a page change and a restart. The prompt and the parameters are your work, and describing the same render a second time because a page change dropped it was a loss the app chose to take: the state now lives in local storage beside the other pure interface state, a blocked or corrupt record reads as no draft at all rather than preventing the page from opening, and the two capabilities keep separate drafts, so switching tabs never carries one side's prompt into the other.",
        "A finished video plays in the page it was made on. The interface cannot read a file path, so the library is served to it over a confined asset scheme: only a path relative to the library root crosses the boundary, every request is resolved segment by segment with `.` and `..` refused before the join, the real path is checked again after the file is found so a link planted inside the library cannot point back out of it, and byte ranges are answered so seeking works. Skin and plugin assets keep their own schemes.",
        ],
      },
      {
        version: "0.18.1",
        date: "2026-10-08",
        highlights: [
        "The media workbench page was split into the page and the sub-views it composes, so it stays inside the repository's module budget. Nothing about how it looks or behaves changed.",
        "The video-generation and media-workbench specifications now have their Chinese mirrors and are listed in the specification index, so the documentation check is green again.",
        "This is a patch on top of 0.18.0, which shipped with a failing documentation check and an over-budget page. Installers are produced from this release.",
        ],
      },
      {
        version: "0.18.0",
        date: "2026-10-08",
        highlights: [
          "The media workbench generates images and video from one page without starting a conversation: pick the model, ask for up to four renders, and run it.",
          "Resolution offers a Smart choice that sends no size at all, so a provider cannot bill a larger tier than the one you picked. Aspect ratio and resolution are independent, and each one can fall back to the provider's own default.",
          "Every finished render is saved to the app's media library, so history survives a restart and the asset belongs to you: preview it in the results, Save as…, or reveal it in the folder.",
          "A local, OpenAI-compatible server is marked as local, and its models are offered for both image and video. Video runs take a first and a last frame, up to four clips, up to 15 seconds, and resolutions up to 4K.",
        ],
      },
      {
        version: "0.17.3",
        date: "2026-10-07",
        highlights: [
          "Every command the message box can summon is labelled, not only skills. Typing `/compact`, a plugin command or an extension command left plain text in the draft and an unlabelled chip in the transcript, so a command the agent would act on read exactly like a sentence you wrote yourself. The draft token, the transcript chip and the `/` menu row now carry the same three parts — a localized kind badge, the command's own title, and the exact `/name` — and each kind takes its own accent, so an app command, a plugin command, an extension command, a skill and a template are told apart at a glance. One label table feeds all three surfaces, so the same command cannot be labelled two ways.",
          "The bundled skills carry our own name: `pi-desktop/imagegen` and `pi-desktop/plugin-development` are now `qianning/imagegen` and `qianning/plugin-development`. A skill's id is also the slash name and is stored in the turns you have already sent, so both keep resolving — the catalog lists only the current one, and an older id stays a lookup alias, which means a turn sent before the rename still labels itself correctly.",
          "First-party commands are named by the interface language instead of the host's English strings: `/new`, `/compact`, `/agent-mode`, `/plan-mode` and `/goal-mode` show a localized title, and their category reads as the localized `会话` / `Session`. A title that only repeats the command name is printed once, and an expanded template body, whose text is prompt copy rather than a slash name, keeps its plain wrapping chip.",
        ],
      },
      {
        version: "0.17.2",
        date: "2026-10-07",
        highlights: [
          "A skill summoned in the middle of a sentence is a skill. `继续/qn-novel-write` — no space before the slash — looked like ordinary text, the command menu never opened, and the turn went out as prose, because the menu, the draft, and the send-time parse each decided for themselves what counted as a command. One rule now answers that question everywhere: a slash anywhere in the draft is a command, Chinese and full-width punctuation end the word before it, a URL (`https://…`), a Windows drive path, and an `@path` stay ordinary text, and a longer skill name still wins over a shorter prefix. A summoned skill is drawn in the draft as its own token — localized badge, skill title, the exact `/name` — and labelled the same way in the transcript once the turn is sent.",
          "Quitting, and the question asked when a window is closed, no longer raise a native message box that looks nothing like the product. Both questions are now asked of the live window and drawn with the product's own dialog surface — rounded card, brand-coloured confirm, cancel as the safe default — and the native dialog stays as the fallback whenever no visible window can answer: no window, destroyed contents, an automated probe, a hidden or minimized window, a failed send, or twenty seconds of silence, after which the in-app prompt is withdrawn so a question already taken over cannot be answered by an empty click. Only the main window may settle a request id, so a stale answer cannot quit the app.",
          "A session that delegated one piece of a serial job no longer parks itself. The wait was already non-blocking, but the agent behaved as if it were not: it stopped until the delegate reported back, so a long-running subagent looked like a hung session. The delegation rules now require it to keep advancing the rest of the request, to wait only where its next step genuinely depends on that report, and to check a subagent through the task list instead of blocking on it.",
        ],
      },
      {
        version: "0.17.1",
        date: "2026-10-06",
        highlights: [
          "On Windows, a development run now identifies itself with its own app id instead of the installed app's, so a source checkout can no longer take over the installed `QianNing Agent` taskbar button and icon.",
          "Maintenance release: the workspace test runner runs every package's suite and reports all failures instead of stopping at the first one, and the process-lifecycle and streaming-checkpoint suites now wait on real state rather than a fixed time budget, so a loaded machine no longer reports failures that are not there.",
        ],
      },
      {
        version: "0.17.0",
        date: "2026-10-06",
        highlights: [
          "The product is `QianNing Agent` in every language and locale. `千凝` is the developer — the person, whose pen name is `QianNing` — and it also names two features that keep theirs: the desktop companion `千凝狐` / `QianNing Fox` and the default theme `千凝主题`.",
          "The built-in prompt now introduces the agent as a general-purpose agent running on your own computer — reading and writing files, running commands, fetching pages, working with documents and data — instead of a coding agent, and never as something that lives inside another application.",
          "A new `## Scope` section leads the built-in prompt so the agent stops narrowing its range to programming, and `## Following the codebase` now applies only when the work actually involves a codebase.",
          "`## Verification` asks for the real thing — run it, open what you wrote, read the result back — instead of treating a build or a test as the only acceptable proof.",
          "The READMEs and the Chinese documentation name the product `QianNing Agent` throughout, and the built-in prompt section list was corrected from six named sections to seven.",
        ],
      },
      {
        version: "0.16.4",
        date: "2026-10-05",
        highlights: [
          "The built-in system prompt is organised into six named sections — working agreement, tone and formatting, following the codebase, tool use, safety, and verification — instead of one flat block of rules, so answers lead with the outcome, code references read as `path/to/file.ts:42`, and the agent is told to verify with a real command rather than infer success from a diff.",
          "Every session carries the product identity, whether it runs the built-in persona or a custom one: writing in Chinese the agent uses 千凝 and never transliterates the Latin name, while code, identifiers, comments, and commit messages stay English.",
          "The host's own capability tools now reach the model: `Computer` and `Connection` are mirrored from the host catalogue before every prompt, so the Settings switch applies to the next message instead of the next session, and Plan and Goal modes keep them read-only.",
          "The Connections card in Settings gained a targets row that jumps straight to the Connections page, and the agent-access toggle is named for what it actually gates.",
          "Browsing the project root works on Windows again: the containment check hardcoded a `/` separator and therefore refused every subdirectory, and it now follows the platform's own separator and case rules.",
        ],
      },
      {
        version: "0.16.3",
        date: "2026-10-05",
        highlights: [
          "Saved SSH destinations have a proper editor at last: the page scrolls again, the dialog is opaque, and the three ways in — the system ssh config, an identity file, or a stored password — sit side by side.",
          "An identity file is chosen through a native dialog and the editor shows only its name: the stored path never appears on screen, and a value carrying key material is refused before it can be saved.",
          "The connection defaults are prefilled with the host's own limits (a 60 000 ms timeout, 256 KiB of output, 64 KiB of stream), and an emptied field falls back to the default instead of failing the save.",
          "A delegation now shows its face: the Task row ticks the elapsed time and names the model it is running on, and a strip above the composer lists every subagent still working — each row jumps to its card.",
          "When the agent's turn ends while subagents are still working, their settled reports are delivered on their own and the agent resumes (resume-after-idle).",
        ],
      },
    {
      version: "0.16.2",
      date: "2026-10-05",
      highlights: [
        "Saved SSH destinations: point the app at a host, see its host key before anything is sent to it, and let the agent run commands there — the agent can never create or widen a connection, and every command it runs is written to an audit trail.",
        "Desktop control arrives switched off: reading the screen and moving the pointer stay unavailable until you turn them on in Settings, and each one reports its own error code when the platform refuses it.",
        "The usage view reads your spend by project, by calendar period and by what is expected next, and a month's budget can now be capped from the same dashboard.",
        "Tools installed through MCP now ask for approval before they run, the way shell and file tools already do.",
        "In the chat transcript, a streamed reply no longer shifts the layout while it renders, a resent or edited prompt reconciles with the one already on screen instead of appearing twice, and copies of a session collapse onto a single entry.",
      ],
    },
  {
    version: "0.15.18",
    date: "2026-10-04",
    highlights: [
      "Menus and pickers that open from a button now grow out of that button: the settings menus, the projects and plugins menus, and the composer's model and reasoning pickers scale in from the corner nearest the control that opened them, wherever on screen it sits.",
      "A touch tap no longer leaves a hover highlight latched to it, and compact controls now sink slightly while pressed and ease back when released.",
      "If your system asks for reduced motion, the app now honours it everywhere: the last looping animations — the mascot's glow, the voice recording dot and spinner, a warning blink, the reload rings and a busy switch — stop instead of repainting every frame.",
      "A step of the first-run checklist now settles its tick into place with a small halo, and a finished checklist fades out instead of vanishing.",
      "In the dark theme the composer's mode chip no longer reads a shade darker than the icon button beside it.",
    ],
  },
  {
    version: "0.15.17",
    date: "2026-10-04",
    highlights: [
      "In the light theme, the disabled send button now reads as disabled — it used to look exactly like the enabled one, so there was no way to tell whether a message could be sent.",
      "The composer box now lifts and deepens its shadow while you are typing in it, on both the light and dark themes; that focused state had never reached the screen.",
      "The mode chip and the toolbar icons in the composer brighten when you hover them, on both themes, instead of holding their resting ink.",
      "The usage charts give each series its own colour and the legend each series' total and share, so input, output and cache can be told apart at a glance rather than by line weight.",
    ],
  },
  {
    version: "0.15.16",
    date: "2026-10-03",
    highlights: [
      "The usage page's Today view shows the day hour by hour instead of a single dot: a curve across your active hours with y-axis values, a peak marker, and a readout that follows the pointer, plus the exact counts for the period under it.",
      "When a period has only one bucket to draw, that period's composition is shown instead of an empty frame with one point — input, output, cache write and cache read, each with its count and share.",
      "A reply that stops because the model's output limit filled up with reasoning now says so and points at that limit, instead of suggesting a retry that cannot change the outcome.",
    ],
  },

  {
    version: "0.15.15",
    date: "2026-10-03",
    highlights: [
      "macOS builds can check for updates again: the release now ships the single latest-mac.yml electron-updater asks for on every Mac, which earlier releases left out.",
      "A Mac still on 0.15.14 has to install this version by hand once; after that, updates arrive in the app the way they already do on Windows and Linux.",
      "The Settings note about updates now shows only for development builds, and explains that there is nothing to check against instead of suggesting the shipped app turned updates off.",
    ],
  },

  {
    "version": "0.15.14",
    "date": "2026-10-03",
    "highlights": [
      "Software update works again in installed builds: the app checks this repository's GitHub Releases in the background, downloads the next version, and installs it on restart.",
      "Portable, ZIP, and deb installs still only notify and open the release page, and the update method in Settings chooses between download-and-install and check-only.",
    ],
  },

  {
    version: "0.15.13",
    date: "2026-10-03",
    highlights: [
      "Test Provider now probes the same route a real turn uses, so a provider whose model list loads but whose chat requests are refused no longer tests green.",
      "A request that a CDN or WAF in front of the provider answers with its own block page now reports an edge block instead of blaming your API key.",
    ],
  },

  {
    version: "0.15.12",
    date: "2026-10-02",
    highlights: [
      "A turn that fails or is stopped keeps the text, reasoning and tool steps it already streamed instead of collapsing and looking empty, and its header now reads as interrupted.",
      "The retry status shows how long the wait is while backing off, then reports the attempt in flight instead of sitting at \"Retrying in 0s\".",
    ],
  },

  {
    version: "0.15.11",
    date: "2026-10-02",
    highlights: [
      "Links inside your own messages can now be selected and copied.",
      "The window can shrink to 800×560 and is always capped to fit your screen, even at high display scaling.",
      "File paths in the chat transcript now resolve in full, and a missing Read/Write/Edit target reports a clear \"file not found\" error.",
    ],
  },

  {
    version: "0.15.10",
    date: "2026-09-28",
    highlights: [
      "Marketplace plugins now appear in a randomized order instead of alphabetically.",
      "The composer model menu is now a two-pane browser with favorites, recents, capability filters, and cross-provider search.",
      "Save any draft as a quick prompt, insert it again with one click from above the message box, and export or import your prompt library to share it.",
      "Summarize a long conversation and start a fresh chat from it — the summary pre-fills the new message box for review, and a project conversation's summary stays inside that project.",
    ],
  },

  {
    version: "0.15.9",
    date: "2026-09-27",
    highlights: [
      "Remove obsolete first-launch helper files from macOS DMG and ZIP packages.",
    ],
  },

  {
    version: "0.15.6",
    date: "2026-09-23",
    highlights: [
      "Enable native search directly on existing DeepSeek, xAI and OpenAI services without changing their saved connection settings.",
      "Support GPT-6 Astra, Sol, and Luna across the OpenAI and ChatGPT/Codex model catalogs.",
    ],
  },

  {
    version: "0.15.5",
    date: "2026-09-23",
    highlights: [
      "Support GPT-6 Astra, Sol, and Luna across the OpenAI and ChatGPT/Codex model catalogs.",
    ],
  },

  {
    version: "0.15.2",
    date: "2026-09-21",
    highlights: [
      "Generate and edit images in chat, choose one image model, and create batches with the built-in imagegen skill.",
      "Keep tool activity aligned with the conversation width and contain long activity labels cleanly.",
      "Preserve pasted file attachments when a paste finishes after switching sessions.",
      "Keep the selected default model when editing providers, and fall back safely when it is removed.",
      "Make nested thinking and tool activity disclosures easier to read, navigate, and recover.",
      "Improve Composer layouts, reasoning controls, and theme consistency across the workspace.",
      "Add an opt-in Settings switch to keep retrying network and transient provider failures until they succeed.",
    ],
  },

  {
    version: "0.15.1",
    date: "2026-09-19",
    highlights: [
      "Pair and manage remote hosts over SSH from Settings, including password login, install, and reconnect on launch.",
      "Configure prompt enhancement (template, model, and reasoning) from the AI settings card.",
      "Drag selected models to reorder them, and add an omit thinking level that sends no provider override.",
      "Resize or collapse the sidebar, and restore default sidebar or panel width with a double-click.",
      "Manage projects in a grouped archive with an inspector, and import each kind from its own workbench.",
      "Scan and batch-import skills and MCP servers from other agent tools.",
      "Keep the macOS menu-bar extra on a native status item, with bounded tray session shortcuts.",
      "Ship signed and notarized official macOS builds with in-app updates.",
      "Install from a two-icon signed macOS DMG; the unsigned-opening note stays in the ZIP only.",
      "Open Review only when you ask, and land on the latest turn when opening a session.",
      "Recover a stuck send queue, and ignore forged steering origin.",
    ],
  },

  {
    version: "0.15.0",
    date: "2026-09-17",
    highlights: [
      "Reorder, edit, lock, and promote queued prompts so a later message can run next.",
      "Clone a git repository from the create-project dialog.",
      "Drag the conversation content width inside the chat column.",
      "Show skill-market install failures with a retry instead of a dead button.",
      "Show plugin-declared providers as native rows, including API keys and trusted custom agents.",
      "Add plugin real-time connections, global shortcuts, capability permissions, and an official channel with backups.",
      "Let plugins register theme variables, theme assets, and a transparent floating widget.",
      "Delete a project together with its owned sessions, after a second-click confirm.",
      "Give subagents an ordered model fallback list, resume a settled one from the same Task card, and switch shipped builtins from Settings.",
      "Open file references from tool rows, keep the reading position when expanding details, and paint Plan approval hover as an opaque plate.",
    ],
  },

  {
    version: "0.14.9",
    date: "2026-09-17",
    highlights: [
      "Reorder, edit, lock, and promote queued prompts so a later message can run next.",
      "Clone a git repository from the create-project dialog.",
      "Drag the conversation content width inside the chat column.",
      "Show skill-market install failures with a retry instead of a dead button.",
      "Show plugin-declared providers as native rows, including API keys and trusted custom agents.",
      "Add plugin real-time connections, global shortcuts, capability permissions, and an official channel with backups.",
      "Let plugins register theme variables, theme assets, and a transparent floating widget.",
      "Delete a project together with its owned sessions, after a second-click confirm.",
      "Give subagents an ordered model fallback list, and switch shipped builtins from Settings.",
      "Open file references from tool rows, keep the reading position when expanding details, and paint Plan approval hover as an opaque plate.",
    ],
  },

  {
    version: "0.14.8",
    date: "2026-09-14",
    highlights: [
      "Browse and install MCP servers from the official registry and user-configured sources in the MCP market.",
      "Browse and install skills from curated and GitHub sources in the Skill market, with public-HTTPS and size gates.",
      "Ship the file view as the vendored File Manager plugin, and let a bundled plugin keep a marketplace update.",
      "Add a work-panel preview mode, raise the chat column floor to 450px, and prioritize MainChat in the three-column shell.",
      "Discover independent sessions, send host-owned collaboration messages, and open collaboration links.",
      "Let subagents inherit parent tools, list shipped builtins in Settings, add a UI-designer builtin, and show a distinct creating state.",
      "Steer an active turn with Alt+Enter, and expand pasted text files in the composer for editing.",
      "Redesign project creation with multi-folder workspaces, project-owned memory, and a visual memory editor.",
      "Install declared dependencies and skills from imported pi packages behind a host-owned security boundary.",
      "Add preset chips for model context-window and max-output, show Read line ranges on tool chips, and keep context recoverable after a failed compaction.",
    ],
  },
  {
    version: "0.14.6",
    date: "2026-09-10",
    highlights: [
      "Warn when this build is older than your local data, or is the Intel build running on Apple Silicon, instead of failing silently.",
      "Add a local MCP desktop control plane, and let reviewed plugins drive the desktop only after native consent.",
      "Add subagent preset templates, a provider-bounded model picker, and the effective thinking level on delegation cards.",
      "Alias configured models, copy model IDs, and honor a model's own wire API over the provider-wide style.",
      "Replace textual Edit matching with line-anchored operations, with error-specific recovery guidance.",
      "Retry providers up to ten times with a visible countdown, and recover autonomous progress-only turns.",
      "Redesign the macOS installer, add a Windows portable exe and Linux RPM package, and restore GNOME tray and dock icons.",
      "Copy conversation IDs and open session folders from the sidebar, with localized tooltips on icon-only actions.",
      "Show live process status and quiet intervals on the activity row, and add a viewport-fixed work panel toggle.",
      "Enforce workspace ignore rules, resolve dangling symlinks, and re-check plugin network egress on every redirect.",
      "Honor proxy bypass rules, keep pasted private-use glyphs, and load file previews without blocking the composer.",
    ],
  },
  {
    version: "0.14.5",
    date: "2026-09-09",
    highlights: [
      "Label every macOS DMG and ZIP with its native arm64 or x64 architecture.",
    ],
  },
  {
    version: "0.14.4",
    date: "2026-09-09",
    highlights: [
      "Add bounded large-file range reads and gesture-bound dropped-file grants for plugins.",
      "Make macOS signing and notarization explicit opt-in, with opening guidance for trusted unsigned builds.",
    ],
  },
  {
    version: "0.14.3",
    date: "2026-09-09",
    highlights: [
      "Label Intel macOS release downloads explicitly so the installer architecture is clear.",
    ],
  },
  {
    version: "0.14.2",
    date: "2026-09-08",
    highlights: [
      "Add a context usage inspector that follows the selected model and shows compaction guidance.",
      "Improve provider and model setup with searchable selection, bulk actions, and clearer fetch errors.",
      "Summarize session titles automatically and let you rename projects with names that persist across restarts.",
      "Refine the subagent side sheet with live status, compact task bubbles, model identity, and latest-output navigation.",
      "Deliver native notifications for interactive asks and approvals while keeping routine completions out of the inbox.",
      "Add Korean shell localization and improve localized settings, clipboard history, and safe link handling.",
    ],
  },
  {
    version: "0.14.1",
    date: "2026-09-08",
    highlights: [
      "Make subagent delegation inherit the parent model when no delegation model is configured.",
      "Prevent echoed parent model IDs from being rejected as unavailable delegation models.",
    ],
  },
  {
    version: "0.14.0",
    date: "2026-09-08",
    highlights: [
      "Configure outbound HTTP proxies per provider, with validation and clear handling for unsupported SOCKS4 credentials.",
      "Import provider profiles and model configurations from CC Switch and local agent stores.",
      "Add custom provider headers, User-Agent settings, and a MiniMax preset with clearer model-fetch errors.",
      "Attach files from the unified picker with session-scratch copies and inline image support.",
      "Add Traditional Chinese, German, Spanish, and French shell locales, plus searchable appearance and provider settings.",
      "Adjust reading font sizes, typography, and icons consistently, and show the selected subagent model in delegation cards.",
    ],
  },
  {
    version: "0.13.11",
    date: "2026-09-07",
    highlights: [
      "Let plugins list models, read in-flight session context, and request host-owned completions without receiving credentials.",
    ],
  },
  {
    version: "0.13.10",
    date: "2026-09-07",
    highlights: [
      "Confirm before quitting (Cmd+Q, tray, or menu) to prevent accidental data loss.",
    ],
  },
  {
    version: "0.13.9",
    date: "2026-09-06",
    highlights: [
      "Version bump for release infrastructure.",
    ],
  },
  {
    version: "0.13.8",
    date: "2026-09-06",
    highlights: [
      "Search and preview project files, including images, then open them with the default app from a dedicated viewer page.",
      "Run the work-panel Browser as a bundled plugin, with the same isolation as other plugin views.",
      "Keep @ file chips after Enter, and pulse the mode chip while planning.",
      "Open only http(s) and mailto links from chat, plugins, and previews.",
    ],
  },
  {
    version: "0.13.7",
    date: "2026-09-06",
    highlights: [
      "Keep completed AI replies after restart, instead of showing only the user messages.",
      "Keep background subagents running until you stop them or the parent stops them.",
      "Let the agent choose a Bash timeout up to six hours so long jobs are not killed at 60 seconds.",
    ],
  },
  {
    version: "0.13.6",
    date: "2026-09-06",
    highlights: [
      "Keep pasted-file user messages sized to their content instead of stretching across the thread.",
    ],
  },
  {
    version: "0.13.5",
    date: "2026-09-06",
    highlights: [
      "Remove the A2A broker and peer-to-peer conversation tools.",
      "Fix agent-runtime tests that broke after the A2A removal.",
    ],
  },
  {
    version: "0.13.4",
    date: "2026-09-05",
    highlights: [
      "Add Turkish and a searchable language picker in Settings → General.",
      "Make theme a searchable picker like language, including plugin themes.",
      "Flatten the add-provider Service list, add Xiaomi, Zhipu, and Z.AI, and make Service searchable.",
      "Report a problem from Settings → Info with version and OS already filled.",
      "Keep streaming conversation turns in chronological order when the live transcript merges.",
    ],
  },
  {
    version: "0.13.3",
    date: "2026-09-05",
    highlights: [
      "Open New Task to an empty destination immediately, without keeping the previous transcript on screen.",
      "Treat a filled Read window as complete and keep the truncated chip for actual cuts.",
      "Keep later conversation turns when switching regenerate variants, instead of restoring a stale archive.",
    ],
  },
  {
    version: "0.13.2",
    date: "2026-09-05",
    highlights: [
      "Keep unsent composer drafts, including file chips, when the input remounts or the window is hidden.",
      "Start new sessions at the model binding's default thinking level instead of always using the strongest.",
      "Keep expanded subagent runs scrolled to the latest output, with a jump-to-latest control after you scroll up.",
      "Keep the thinking-level menu available when pinning a level while a turn is running.",
      "Keep add-provider fields fully visible and focused in a narrow window.",
      "Match the macOS startup splash to the sidebar glass so the window no longer flashes an opaque panel.",
    ],
  },
  {
    version: "0.13.1",
    date: "2026-09-05",
    highlights: [
      "Insert atomic attachment chips on the composer input line, with a three-line default height.",
      "Checkpoint streaming replies so they survive quit, sidecar loss, and Stop without rewriting the transcript.",
      "Hide successful completions from the notification inbox.",
      "Remove in-flow borders and dividers, and show scrollbars only on hover or while scrolling.",
      "Play light and dark GIF mascots on the empty-home screen.",
    ],
  },
  {
    version: "0.13.0",
    date: "2026-09-04",
    highlights: [
      "Add a rich hover card on sidebar session rows showing workspace, branch, and update time.",
      "Switch macOS sidebar to the under-window vibrancy material for deeper glass depth.",
      "Remove the macOS sidebar dock seam for a borderless glass edge.",
      "Play theme-specific eight-frame waving mascots on the empty-home screen.",
      "Fix a sidebar crash on first render caused by a forward-referenced variable.",
    ],
  },
  {
    version: "0.12.4",
    date: "2026-09-04",
    highlights: [
      "Keep the right work panel inside the application window so MainChat reflows like the left sidebar.",
      "Resize the work panel from its inner divider with pointer or keyboard controls while preserving window bounds.",
      "Deduplicate paged transcript reads during session switching for smoother navigation.",
      "Add a native macOS sidebar surface treatment without changing the sidebar's layout behavior.",
    ],
  },
  {
    version: "0.12.3",
    date: "2026-09-03",
    highlights: [
      "Show context usage against the selected model's published context window.",
      "Keep model-specific context limits consistent across provider settings, the Composer, and the runtime.",
      "Keep Composer contextual guidance stable while switching models and during active turns.",
    ],
  },
  {
    version: "0.12.2",
    date: "2026-09-03",
    highlights: [
      "Fix user message row appearing before host round trip completes.",
      "Clear draft prompt before sending to prevent stale content.",
      "Settle long transcripts under a skeleton veil for smoother rendering.",
    ],
  },
  {
    version: "0.12.1",
    date: "2026-09-03",
    highlights: [
      "Keep models enabled for subagent delegation available after saving provider settings and restarting the app.",
      "Keep live replies visible when reopening sessions.",
    ],
  },
  {
    version: "0.12.0",
    date: "2026-09-02",
    highlights: [
      "Coordinate concurrent subagents over the Agent2Agent (A2A) protocol: discover running peers as Agent Cards, exchange durable tasks and typed messages, and stream task updates — replacing the previous in-process peer messaging.",
    ],
  },
  {
    version: "0.11.4",
    date: "2026-09-01",
    highlights: [
      "Publish native macOS Intel DMG and ZIP installers alongside Apple Silicon builds.",
      "Keep macOS updater feeds unified across both native architectures.",
    ],
  },
  {
    version: "0.11.3",
    date: "2026-08-31",
    highlights: [
      "Assign each subagent its own model from a delegation catalog, or let it inherit the parent conversation's pick.",
      "Let concurrent subagents message each other with topic-filtered, threaded peer messaging.",
      "Run structured roundtable discussions where multiple subagents debate a topic across rounds and summarize the outcome.",
      "Keep model configuration controls — delegation checkbox, custom model section, and font sizes — harmonized across panels.",
      "Replace the delegation hint text with a cleaner icon tooltip.",
    ],
  },
  {
    version: "0.11.2",
    date: "2026-08-31",
    highlights: [
      "Switch between recent conversations without the chat area flashing: each one keeps its own pane and reappears exactly as you left it, scroll position included.",
      "Return to a conversation you had scrolled up in and land back at that spot, while a session opened for the first time still starts at its newest turn.",
      "Keep reading the current conversation while a new one loads, instead of watching the transcript dim.",
      "Retry an edited prompt even when you left the text unchanged.",
      "Keep working on the task at hand after an automatic context compaction, instead of the agent picking up an older request.",
    ],
  },
  {
    version: "0.11.0",
    date: "2026-08-30",
    highlights: [
      "Set up a provider in one discovery-driven form that asks the AI service for its own models before falling back to the bundled catalog.",
      "Pick a model from a searchable list that shows capability badges and context size, sourced from the models.dev catalog.",
      "Override attachment capabilities and the default thinking level per model binding, and see only the thinking levels a model publishes.",
      "Read a lone subagent delegation as its own card with lifecycle rows, and scroll an expanded delegate run instead of stretching the transcript.",
      "Keep the conversation outline reachable while history still loads, and see a skeleton instead of an empty list while sessions load.",
      "Paste a large block of text into the composer and have it spill into a session file, with typing kept off the reflow path.",
      "Keep a window where you dropped it when dragging across displays, and keep the titlebar band reserved on macOS destination pages.",
      "Lose fewer turns to rejected file and search tool calls, and to a command timeout given in milliseconds.",
    ],
  },
  {
    version: "0.10.9",
    date: "2026-08-28",
    highlights: [
      "Manage skills, subagents, and MCP servers from one capability workbench in Settings, with level filters, search, and confirmed removal.",
      "Keep the capability workbench and the settings top band legible in both themes, with correctly sized toolbar and empty-state controls.",
      "Keep long conversations responsive while scrolling, switching sessions, and hovering the minimap, without the transcript jumping into place.",
      "Load every transcript line written by older builds instead of showing a past session as empty.",
      "Cut the transcript at the message you chose when regenerating or resending an edit, and always list a forked session in the sidebar.",
      "Judge subagent liveness by any response, cap each builtin subagent's turns, and report an expired wait as still running instead of failed.",
      "Retry a transient provider failure up to four times with 1/2/4/8s waits on one shared budget per turn, and report the real attempt mid-stream.",
    ],
  },
  {
    version: "0.10.8",
    date: "2026-08-26",
    highlights: [
      "Keep Windows native window controls isolated from panel actions across the frameless shell.",
      "Give temporary chats isolated scratch workspaces so their files stay separate from project work.",
      "Restore prompt enhancement in the command launcher with a clearer bot model icon.",
      "Reveal sidebar scrollbars on hover while keeping them quiet at rest.",
    ],
  },
  {
    version: "0.10.7",
    date: "2026-08-25",
    highlights: [
      "Keep the Composer send and stop controls in one stable slot so drafts and running turns stay aligned.",
      "Keep prompt enhancement available from the command launcher without a standalone toolbar icon.",
      "Make sidebar scrollbars quieter at rest while keeping them discoverable during navigation.",
    ],
  },
  {
    version: "0.10.6",
    date: "2026-08-25",
    highlights: [
      "Show Thinking capabilities for the exact model selected in the Composer, including before a new session is created.",
      "Start new sessions at the selected reasoning model's strongest published level.",
    ],
  },
  {
    version: "0.10.5",
    date: "2026-08-25",
    highlights: [
      "Keep Windows window controls isolated from panel actions across the frameless shell.",
      "Open Windows project folders and files reliably, including paths with the extended-length prefix.",
      "Edit CRLF files without changing their original line-ending style.",
    ],
  },
  {
    version: "0.10.4",
    date: "2026-08-25",
    highlights: [
      "Show only configured provider models in the conversation picker, while keeping saved models available when discovery is unavailable.",
      "Keep the frameless window control band opaque so page content never shows through native controls.",
      "Keep chat width stable while the work panel is open and restore chat-only window bounds after it collapses.",
    ],
  },
  {
    version: "0.10.3",
    date: "2026-08-25",
    highlights: [
      "Improve one-shot prompt enhancement so it keeps the current draft and file references intact.",
      "Keep the composer send and stop actions aligned with the visible draft and running session.",
      "Preserve background delegation metadata across TaskWait turns and renderer reloads.",
      "Keep forked sessions' history and transcript available immediately after branching.",
    ],
  },
  {
    version: "0.10.2",
    date: "2026-08-24",
    highlights: [
      "Keep chat content and the composer comfortably centered when the sidebar is collapsed.",
      "Prepare large image attachments without loading the whole file into memory, including when replaying history.",
    ],
  },
  {
    version: "0.10.1",
    date: "2026-08-24",
    highlights: [
      "Queue prompts sent while a run is active and deliver them in order without losing the current draft.",
      "Bound background subagents with idle and total-duration timeouts and show when a delegate times out.",
      "Load long session histories in bounded pages and fetch earlier messages as you scroll upward.",
    ],
  },
  {
    version: "0.10.0",
    date: "2026-08-21",
    highlights: [
      "Configure multiple models per provider and switch between them directly from the composer.",
      "Manage agent capabilities in a redesigned Settings studio with clearer scope blocks and menus.",
      "Expose host clipboard history to plugins as a new capability.",
      "Keep empty sessions durable so they can be shown and reused after relaunch.",
      "Make the model picker easier to use with a clearer provider hierarchy and steady scrolling.",
      "Always report total line counts in Read results so large files can be paged reliably.",
      "Recover rate-limited streams more reliably across retries.",
      "Reveal selected files in the file manager when opening them from the Files panel.",
    ],
  },
  {
    version: "0.9.1",
    date: "2026-08-20",
    highlights: [
      "Make pinned project icons distinct so they are easier to recognize in the sidebar.",
      "Keep subagent activity from remaining stuck on Running after it finishes.",
      "Align plugin pages and panels more closely with the rest of the app chrome.",
      "Reduce typing and send latency in the composer.",
      "Make long transcripts scroll more smoothly and avoid a flash while switching sessions.",
      "Restore the empty-home supporting line and bottom-aligned composer layout.",
    ],
  },
  {
    version: "0.9.0",
    date: "2026-08-20",
    highlights: [
      "Browse project files in the bundled Files panel and open them with the operating system's default app.",
      "Add isolated plugin-contributed views to the work panel and keep marketplace provenance and withdrawn-version status visible.",
      "Remove the built-in interactive terminal while keeping Bash output in the conversation and interactive shells in the external terminal.",
      "Retry provider rate limits in place without duplicate assistant messages, then offer Continue when the retry budget is exhausted.",
      "Use a compact context summary to see model, tool, cache, and compaction usage at a glance.",
      "Teach the five core session commands through localized slash-command hints in the composer.",
      "Keep home and conversation composers aligned while their welcome and command hints rotate smoothly.",
    ],
  },
  {
    version: "0.8.1",
    date: "2026-08-19",
    highlights: [
      "Sign in to multiple vendor accounts and choose the account used for each provider.",
      "Use each model's capabilities to decide when image attachments are supported.",
      "Choose reasoning effort directly from the composer for models that expose it.",
      "Keep one QianNing Agent instance per data directory to prevent conflicting sessions.",
      "Organize Settings into clearer groups and simplify provider account management.",
      "Keep built-in subagents aligned with the parent conversation's permission mode.",
    ],
  },
  {
    version: "0.8.0",
    date: "2026-08-17",
    highlights: [
      "Delegate background subagents and wait for their results without blocking the conversation.",
      "Raise the running subagent cap to 10 and apply each agent's permission scope to delegated work.",
      "Add built-in explorer and fixer subagents for common background tasks.",
      "Ask once whether closing the window should minimize to the tray or quit, then remember the choice.",
      "Let plugin panels follow the app language and color mode.",
      "Retry mid-stream rate-limit errors in the same turn instead of stopping the reply.",
      "Recover approved Plan runs after a sidecar interruption.",
      "Keep sidecar crash notices from breaking a window that is already gone.",
    ],
  },
  {
    version: "0.7.0",
    date: "2026-08-15",
    highlights: [
      "Restrict plugin file access to each plugin's declared file scope, and send deleted files to the trash for easy recovery.",
      "Show each plugin's declared file scope next to its permissions.",
      "Confine plugin network requests to each plugin's declared domain allowlist.",
      "Forward unknown plugin panel channels to the plugin so deeper integrations keep working.",
      "Stop the sidebar collapse from flickering when toggled.",
      "Make agent edits line-anchored so an interrupted edit recovers gracefully instead of ending the turn silently.",
      "Harmonize card typography hierarchy for a more consistent interface.",
      "Upgrade the desktop shell and agent runtime to the latest Electron and pi releases.",
    ],
  },
  {
    version: "0.6.0",
    date: "2026-08-14",
    highlights: [
      "Open the context usage inspector on click to see token and cache statistics.",
      "Toggle work panel visibility with a new keyboard shortcut.",
      "Keep new-task drafts out of history until the first message is sent.",
      "Add a custom global font picker with bundled OFL fonts for personalized typography.",
      "Remember recently used plugins in the launcher for faster access.",
      "Add copy session path to the context menu for developer mode.",
      "Fix font picker clipping and System default reset issues.",
      "Keep macOS QianNing Agent in the Dock and Cmd+Tab after window close.",
      "Keep chat transcript pinned when composer collapses after sending.",
      "Give the work panel a real empty state with clearer guidance.",
    ],
  },
  {
    version: "0.5.11",
    date: "2026-08-13",
    highlights: [
      "Add offline availability and metadata refresh for the plugin marketplace.",
      "Cache composer drafts per conversation for faster session recovery.",
      "Localize plugin panel titles and adapt panel window chrome.",
      "Fix mascot key colour on dark surfaces.",
      "Reduce macOS launcher shortcut latency for snappier interactions.",
    ],
  },
  {
    version: "0.5.10",
    date: "2026-08-13",
    highlights: [
      "Refine plugin panel window chrome and safe areas so plugin content stays clear of native controls.",
      "Polish the Plugins page hierarchy and reduce overview copy for a clearer extension workflow.",
      "Use the correct macOS tray template icon for a sharper menu bar appearance.",
    ],
  },
  {
    version: "0.5.9",
    date: "2026-08-13",
    highlights: [
      "Make Goal mode use automatic permission handling for a more consistent workflow.",
      "Prewarm the global plugin launcher so it opens faster, including while another app is focused.",
      "Give plugin panels native window chrome with reliable minimize, maximize, and close controls.",
      "Refresh the bilingual documentation site with complete English and Simplified Chinese guides and specifications.",
    ],
  },
  {
    version: "0.5.8",
    date: "2026-08-12",
    highlights: [
      "Restore the Windows Alt+Space global plugin launcher, including when another app is focused.",
      "Keep QianNing Agent available from the system tray when minimized across macOS, Windows, and Linux.",
      "Improve native select menu readability in light and dark themes.",
    ],
  },
  {
    version: "0.5.7",
    date: "2026-08-12",
    highlights: [
      "Add asktool questions with single-select, multi-select, custom answers, skip, and decline flows.",
      "Keep multi-question progress visible with answered, unanswered, and skipped indicators.",
      "Place interactive questions in the same composer approval surface as Plan and Goal approvals.",
      "Simplify approval cards and remember the selected approval mode for the next request.",
    ],
  },
  {
    version: "0.5.6",
    date: "2026-08-11",
    highlights: [
      "Open installed plugins from a global keyboard launcher without leaving the current workspace.",
      "Collapse expanded thinking, tool, and subagent details to keep long conversations readable.",
      "Keep task configuration available during active turns and show throughput statistics after stopping.",
      "Refine corner hierarchy across the interface for clearer visual grouping.",
    ],
  },
  {
    version: "0.5.5",
    date: "2026-08-11",
    highlights: [
      "Visualize parallel subagents and their task relationships directly in the conversation.",
      "Keep pasted file references compact and restore their chips after stopping a turn.",
      "Keep mode controls available during session creation and the transcript pinned after sending.",
      "Recover more gracefully when native tools receive an incorrect file path.",
      "Polish sidebar footer actions and wrapped links in user messages.",
    ],
  },
  {
    version: "0.5.4",
    date: "2026-08-08",
    highlights: [
      "Refine the empty-home mascot with slower idle pose changes and continuous playback on hover.",
    ],
  },
  {
    version: "0.5.0",
    date: "2026-08-07",
    highlights: [
      "Run bounded subagents behind a Task tool, with user-defined agents, pinned models, attribution, and session persistence.",
      "Manage subagents from Extensions with registry reloads and clearer read-only status.",
      "Prepare and install context checkpoints during idle time while preserving transcript history and showing compaction rows and warnings.",
      "Add Goal mode as a second contract mode and preserve pasted file references through mode commands.",
      "Restore subagent and host-backed panels when the host reconnects, with quieter routine teardown diagnostics.",
      "Polish work panel and extension surfaces with clearer metadata, controls, and dark-theme contrast.",
    ],
  },
  {
    version: "0.4.3",
    date: "2026-08-05",
    highlights: [
      "Complete the Agent-only Plan workflow with durable Markdown checkpoints, approval, and queued execution.",
      "Add project-scoped MCP servers and Skills with one Extensions scope control.",
      "Harden external path permissions and native search scoping across workspaces.",
      "Make Plan approval surfaces close after resolution and mode commands switch the active session.",
      "Long conversations compact automatically: the transcript keeps every message, marks where each compaction happened, and warns you so you can decide whether to start a fresh session.",
    ],
  },
  {
    version: "0.4.2",
    date: "2026-08-03",
    highlights: [
      "Show context cache hit rate in chat transcript header for better transparency.",
    ],
  },
  {
    version: "0.4.1",
    date: "2026-08-02",
    highlights: [
      "Update GitHub Releases and auto-update links to the canonical QianNing Agent repository.",
      "Refresh project, plugin, and release documentation to use the QianNing Agent repository name.",
    ],
  },
  {
    version: "0.4.0",
    date: "2026-08-01",
    highlights: [
      "Plugins can now contribute skills, themes, MCP servers, resident services, and an inter-plugin message bus.",
      "The plugin SDK declares all new capability types so authors can activate them from manifest.",
      "Host core validates capability contributions and derives per-plugin permissions automatically.",
      "Agent system prompt now includes plugin-declared skills for tool-aware conversations.",
      "Plugins page redesigned with a template picker, hot reload on save, and authoring tools.",
      "Creating a plugin from a template now opens the scaffolded folder as the project.",
      "Unified work panel header menu with cleaner controls and context actions.",
      "Styles split into per-surface partials; duplicate and dead CSS removed.",
    ],
  },
  {
    version: "0.3.0",
    date: "2026-07-31",
    highlights: [
      "Settings project archive now shows grouped sections (Pinned / All / Archived) with per-section counts, live search, and sort controls.",
      "Work panel dock width is narrower for better layout proportions.",
      "Fix switch on-track styling in light theme.",
    ],
  },
  {
    version: "0.2.11",
    date: "2026-07-31",
    highlights: [
      "Global Search now finds chats, pages, Settings, and built-in or plugin commands in one place.",
      "Appearance controls now use theme and language preview cards, with automatic language correctly following the OS locale.",
      "Settings now has dedicated AI and Shortcuts sections for clearer navigation.",
      "The agent now loads layered AGENTS.md/CLAUDE.md project instructions, with editors for global and project AGENTS.md.",
      "Project archive now searches session titles and shows newest-first activity, session counts, timestamps, and expandable history.",
      "Fix a desktop startup failure caused by the sandboxed preload regression.",
      "Reduce the audited macOS unpacked app footprint by about 55% while retaining offline syntax highlighting and native terminal support.",
    ],
  },
  {
    version: "0.2.10",
    date: "2026-07-30",
    highlights: [
      "Add Codex/WorkBuddy-style conversation top bar with improved controls.",
      "Refresh chat transcript and markdown prose styling for better readability.",
      "Unify work panel header with context menu and animate sidebar collapse.",
      "Combine tool launchers into one create dropdown for cleaner interface.",
      "Dock work panel inside fixed window instead of expanding it.",
      "Polish top bar controls: de-duplicate toggle, protect controls, macOS alignment.",
    ],
  },
  {
    version: "0.2.8",
    date: "2026-07-29",
    highlights: [
      "Update prompts and Settings now open complete localized release notes.",
      "Work panel expansion and collapse animations feel smoother.",
      "Long conversations compact oversized tool-result batches more reliably.",
    ],
  },
  {
    version: "0.2.7",
    date: "2026-07-28",
    highlights: [
      "Markdown replies can render images, audio, and video inline.",
      "Remote images display with updated content security policy.",
      "Media markup is sanitized so only safe tags are allowed.",
    ],
  },
  {
    version: "0.2.6",
    date: "2026-07-28",
    highlights: [
      "Turn-boundary context checkpoints compact long chats without hiding history.",
      "Smoother conversation switching with cached transcripts and a stable frame.",
      "Docked tools keep a fixed width so chat stays readable beside the work panel.",
      "Project menu can open the folder in your system file manager.",
      "Composer prompt rows no longer show a leading brand icon.",
    ],
  },
  {
    version: "0.2.5",
    date: "2026-07-28",
    highlights: [
      "Work panel navigation redesigned with a clearer tool rail.",
      "Window resizing is panel-aware so layout stays predictable.",
      "Streaming renders are isolated for snappier interaction.",
      "New reasoning sessions default to maximum thinking when available.",
      "Transcript stays pinned to the latest message after you send.",
    ],
  },
  {
    version: "0.2.4",
    date: "2026-07-28",
    highlights: [
      "Composer chips keep descenders fully visible.",
      "Updated pi-ai for newer Claude models including Opus 5 support.",
    ],
  },
  {
    version: "0.2.3",
    date: "2026-07-28",
    highlights: [
      "Shell copy rewritten in plain user language across locales.",
      "Selection, CJK labels, and hover motion polish.",
      "Work panel and Settings light surfaces refined.",
      "Prerelease installs now discover newer stable GitHub releases.",
    ],
  },
  {
    version: "0.2.2",
    date: "2026-07-27",
    highlights: [
      "Plugin marketplace with official remote catalog and detail panes.",
      "Isolated plugin panels and gated high-risk APIs.",
      "Right-click section toolbars to create projects or sessions.",
      "Startup splash, smoother motion, and i18n polish.",
      "Work panel top nav supports right-click to open tools.",
    ],
  },
  {
    version: "0.2.1",
    date: "2026-07-27",
    highlights: [
      "Work panel tools are retained per conversation.",
      "Review entry is scoped to the session that made the edits.",
    ],
  },
  {
    version: "0.2.0",
    date: "2026-07-27",
    highlights: [
      "Sidebar separates projects and sessions with clearer task status.",
      "Fork or edit assistant replies; icon-only message toolbars.",
      "Workspace review entry after successful file edits.",
      "Keyboard shortcut mappings and developer mode for DevTools.",
      "pi model catalog is the authority for provider models.",
      "Thinking control sits beside mode in the composer.",
    ],
  },
  {
    version: "0.1.1",
    date: "2026-07-26",
    highlights: [
      "First public release: local-first AI coding agent desktop client.",
      "Chat and Agent modes with streaming, thinking levels, and model management.",
      "Workspace tools with permission gating, terminal, browser, and git review.",
      "Rust host core for storage, secrets, sessions, and notifications.",
      "Plugin foundation plus dual English / 简体中文 UI.",
      "Update checks against GitHub Releases (in-app where supported).",
    ],
  },
];

const zhCNEntries: ChangelogEntry[] = [
  {
    version: "3.0.2",
    date: "2026-12-25",
    highlights: [
      "工作区评审、计划审批、审计日志与转录恢复更安全：Git 差异命令忽略仓库 hooks、fsmonitor 和 textconv 辅助程序；Plan/Goal 审批跟随所属会话的权限；审计写入前会遮蔽凭据类字段名；被撕裂的转录尾部不再导致消息更新失败。",
      "Windows 工具更贴近真实终端：PowerShell 管道对象按控制台格式输出，同时保留原生命令 stderr 与退出码；Read/Edit 会保留带 BOM 的 UTF-16 LE/BE 文件原始编码与字节序。",
    ],
  },
  {
    version: "3.0.1",
    date: "2026-12-24",
    highlights: [
      "画布项目页和编辑器顶栏改为预留窗口标题栏高度，并在窄宽度下自动换行；标题、导入 JSON、打开工作台和新建视频等操作不再被遮挡或裁切。",
      "已有输出的图片节点在检查器里新增「图生视频节点」操作，除了从预览对话框派生外，也可以直接创建视频节点。",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-12-23",
    highlights: [
      "全新无限画布：把素材库里的图片和视频放到可视化画板上，用文本节点写提示词，连接参考图与视频首尾帧，每次渲染仍是素材库引用。",
      "多选与框选、对齐/等距与吸附参考线、可折叠并可整体拖动的分组画框、文本节点、缩放柄、方向键微移、节点搜索、查找替换，以及重开画布后仍可用的单步撤销/重做。",
      "直接在画布节点上生成，按顺序把选中节点送入现有工作台服务排队，支持进度、重试、暂停/继续、停止、失败即停；重新打开后等待任务以暂停状态恢复。",
      "输出支持大图预览与分页、打开/另存为/显示文件夹/复制路径、图片尺寸与视频时长、按节点标题命名批量导出，以及整张画布的 JSON 导入、合并和导出。",
      "画布文档存储于 host-core schema v31，使用乐观 revision 校验；素材库缺失资源降级为占位提示，撤销历史和等待队列按画布持久化，500 节点路径去掉了重复线性查找。",
      "Windows 可通过由应用可执行文件运行的 askpass 助手用密码登录 SSH 主机；密码只保存在短命的 0600 文件中，不会出现在 SSH 命令行。",
    ],
  },
  {
    version: "2.17.1",
    date: "2026-12-15",
    highlights: [
      "Connections 的 Host 指标行现在会在连接打开期间每 10 秒刷新一次，排队数、待审批和 RSS 保持最新，不再停在连接建立时。",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-12-15",
    highlights: [
      "Host 级远程 kill switch：在远端数据目录创建 `remote-control.disabled` 会取消排队回合、断开在线远程连接并拒绝新连接；正在运行的回合和本地会话不受影响。删除该文件后恢复。",
    ],
  },
  {
    version: "2.16.2",
    date: "2026-12-14",
    highlights: [
      "Connections 卡片会显示配对 Host 的运行快照：在线客户端、会话、排队回合、待审批和 RSS；连接断开时清空。",
    ],
  },
  {
    version: "2.16.1",
    date: "2026-12-13",
    highlights: [
      "插件详情会给带签名的 catalog 版本显示 Signed 标记，并说明宿主会在安装前校验签名。",
    ],
  },
  {
    version: "2.16.0",
    date: "2026-12-13",
    highlights: [
      "插件市场包可以携带 Ed25519 发布者签名。宿主在下载前校验，并在首次签名安装时固定发布者公钥；后续换 key 或去掉签名的更新都会被拒绝。Schema 不变。",
    ],
  },
  {
    version: "2.15.5",
    date: "2026-12-13",
    highlights: [
      "远程权限上限现在真正落到工具门禁：回合会冻结 effective 模式，更宽的值不能放大执行权限。Schema v30。",
    ],
  },
  {
    version: "2.15.4",
    date: "2026-12-13",
    highlights: [
      "长会话中删除消息改由 host-core 在本地完成，不再把剩余整段对话塞进 64 MiB 的主机请求上限。",
      "项目「⋯」菜单先测量自身高度再定位，最后一项不会再被窗口裁掉。",
    ],
  },
  {
    version: "2.15.3",
    date: "2026-12-12",
    highlights: [
      "Android APK 构建会先尝试 Maven Central 镜像，避免共享 CI runner 因 HTTP 429 丢掉 APK。",
    ],
  },
  {
    version: "2.15.2",
    date: "2026-12-12",
    highlights: [
      "插件宿主进程现在运行在 Node 权限模型下：直接写文件、子进程、worker 与原生扩展都会被拒绝，能力仍通过宿主 broker 提供。",
    ],
  },
  {
    version: "2.15.1",
    date: "2026-12-11",
    highlights: [
      "Claude Code 与 OpenCode 现在会流式显示回复、续接已保存的会话，并把输入/输出/缓存用量写入 transcript。",
      "OpenCode 现在读取真实的 part 文本与 step_finish token 字段，不再丢弃。",
    ],
  },
  {
    version: "2.15.0",
    date: "2026-12-11",
    highlights: [
      "Claude Code 与 OpenCode 现在可以和 Codex 一样作为 worktree 内的一等会话运行，共用同一套 transcript、搜索、导出与 Stop 行为。",
      "Codex 回复在运行过程中流式进入 transcript，适配器会拒绝不受支持的 CLI 版本。",
      "Worktree 可以把改动应用到项目但不提交；冲突会列出文件，并保留 checkout 以便修复。",
    ],
  },
  {
    version: "2.14.0",
    date: "2026-12-10",
    highlights: [
      "Codex 现在是一等会话运行时：在 worktree 里新建 Codex 任务，线程跨重启保留，每轮对话进入正常 transcript。Schema v29。",
    ],
  },
  {
    version: "2.13.0",
    date: "2026-12-09",
    highlights: [
      "Worktree 里的 Codex 审阅对话现在会在关闭弹窗或重启应用后保留，并可手动清除。它仍然独立于主 transcript。",
    ],
  },
  {
    version: "2.12.0",
    date: "2026-12-08",
    highlights: [
      "Worktree 中的 Codex 审阅支持在同一线程内追问。对话只保留在弹窗里，不会保存。",
    ],
  },
  {
    version: "2.11.0",
    date: "2026-12-08",
    highlights: [
      "Worktree 审阅可以在 checkout 中运行一次性、只读的 Codex 审阅。它不能修改文件，结果只显示在弹窗里。",
    ],
  },
  {
    version: "2.10.0",
    date: "2026-12-07",
    highlights: [
      "Worktree 审阅弹窗除了 squash，也可以创建正常的 `--no-ff` 合并提交；冲突仍会在项目提交前中止。",
    ],
  },
  {
    version: "2.9.0",
    date: "2026-12-07",
    highlights: [
      "设置页现在检测已安装的 Claude Code、Codex、OpenCode，只做版本 handshake，不启用 prompt 或工具调用。",
      "可显式忘掉 orphaned worktree 元数据；该操作不删除目录，路径重新出现时会拒绝。",
      "Worktree 基点分支支持 origin/develop 等远程跟踪引用，merge 前置检查会比较实际分支名。",
    ],
  },
  {
    version: "2.8.0",
    date: "2026-12-07",
    highlights: [
      "每个项目可以为隔离任务指定本地基点分支；留空使用当前检出分支，分支不存在时在写入会话前就拒绝。",
      "手机端会话列表和抽屉用 worktree 分支标记隔离会话，不增加合并或丢弃控制。",
    ],
  },
  {
    version: "2.7.1",
    date: "2026-12-07",
    highlights: [
      "复制到 worktree 的 `.env` 和 `.env.local` 现在会加入忽略列表，checkpoint 和 squash merge 都不会提交它们。真实 Electron E2E 已验证环境文件进入检出但不会进入合并提交。",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-12-07",
    highlights: [
      "在 worktree 弹窗中按需把 `.env` 和 `.env.local` 复制到隔离任务检出。固定白名单会拒绝符号链接、限制文件为 256 KB，并且不覆盖检出中已存在的文件。",
    ],
  },
  {
    version: "2.6.2",
    date: "2026-12-06",
    highlights: [
      "worktree 的 status、diff、merge、discard、prepare 现在能到达 host RPC handler；修复前创建 worktree 后，界面会收到 method not found。",
      "新增真实 Electron worktree E2E：创建隔离会话、查看 diff、合并，并验证检出目录被移除。",
    ],
  },
  {
    version: "2.6.1",
    date: "2026-12-06",
    highlights: [
      "自动 worktree 依赖准备现在只支持 Node、Cargo 和 Go；Python 安装保持手动 checkout，避免一键操作执行依赖的构建后端代码。",
      "项目在加载 git 分支之前不能开启“新任务默认 worktree”；已经开启的项目仍可关闭。",
      "worktree 审阅弹窗现在可以填写可选的 squash 提交信息，不再总是使用 host 默认值。",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-12-06",
    highlights: [
      "新任务现在可以跑在独立的 git 工作树里：先看 diff、打开检出目录、安装依赖，然后一次 squash 合并，或者直接丢弃。",
      "项目可以把“新任务使用独立工作树”设为默认；侧边栏和悬停卡片都会标记隔离会话。",
      "新的检出可以从固定的 lockfile 白名单安装依赖，Node 生命周期脚本默认关闭；不支持的工程类型保持手动处理。",
    ],
  },
  {
    version: "2.5.1",
    date: "2026-12-05",
    highlights: [
      "连接页的提示条补上了正常内边距，图标、正文和按钮不再贴着边缘。",
      "内置主题轨道改为自动换行，不再隐藏滚动条；所有主题都在屏幕内，窄窗口下也能直接点到最后一项。",
      "新增海盐、青瓷、石墨、暮霞、靛青五套内置配色，主题网格增至十二项，右侧空白被填满。",
    ],
  },
  {
    version: "2.5.0",
    date: "2026-12-05",
    highlights: [
      "技能库现在会记录每个技能的使用次数，并支持在不移动文件的前提下归档、锁定和置顶。锁定会阻止内容修改；归档会让技能退出活动目录；置顶会让它排在目录最前。",
      "每次修改技能都会保留上一版文档。新增的一步回滚可以恢复它，设置里的菜单也把这些操作放在一起。",
      "技能包的导入更安全：创建、修改、导入和包内资源写入都会拒绝内嵌凭据；JavaScript/TypeScript 资源在接收前会解析本地执行、动态加载和 `process.env` 等构造。",
      "SQLite 写入现在有明确的等待上限；大表回填在重启后会从上次停下的位置继续，而不是从头再来。",
    ],
  },
  {
    version: "2.4.2",
    date: "2026-11-19",
    highlights: [
      "回复一旦开始自我复读，就会在重复处停下。没有进入循环的那部分内容会留在对话里，本轮以一个可重试的错误结束，而不是把输出额度一路烧到底。",
      "Bash 长输出预览现在同时保留开头和结尾。截断只落在合法的 UTF-8 边界上，标记里会写明被截断的单行内部丢了多少字节，所以结尾的断言结果或错误标记不会再被丢掉、提示却写着什么都没省略。",
    ],
  },
  {
    version: "2.4.1",
    date: "2026-11-16",
    highlights: [
      "手机端信息页恢复成一个更新入口。桌面更新行原本也渲染在手机上，而那里没有 electron-updater，它只能显示「此安装包不支持自动安装更新」。",
      "手机更新改为提前下载：检查到新版本就先把安装包放进缓存，安装只负责把完成的文件交给系统安装器。",
      "下载失败不再抛传输错误。`download-failed:timeout` 换成这一行本来就有的「连不上发布页」。",
    ],
  },
  {
    version: "2.4.0",
    date: "2026-11-12",
    highlights: [
      "又两个通道：元宝与 Raft——收发都做完了。三十三个候选里现在二十七个可用。",
      "元宝走 protobuf over WebSocket：一条连接、签名握手、每帧都回 ack，循环跑在 Host 里、紧挨着发送那一侧，所以这套线格式只写一次。",
      "Raft 是拉取式的：Host 每次拉一批有界收件箱，回答发现的消息，投递完成后才提交该批的光标。它的发送是本仓库唯一不走交付账本的路径，因为服务端没有公开的 HTTP 发送路由。",
      "修掉了一个能把整个窗口拖垮的启动故障：主进程自己算目录，不再依赖打包器的逐 chunk shim——分块图一变，那个 shim 可能悄悄不注入。",
    ],
  },
  {
    version: "2.3.1",
    date: "2026-11-10",
    highlights: [
      "又两个通道：Mac 上的 iMessage 走 BlueBubbles，SimpleX 走你自己跑的守护进程——收发都做完了。",
      "BlueBubbles 就是 iMessage 客户端一直在用的那座桥：服务端跑在登录了「信息」的 Mac 上，这台机器是它的客户端。回复会被识别成桥自己的回声，不会被读回来当成命令。",
      "SimpleX 是第一个收发都只走 WebSocket 的通道：身份归守护进程所有，所以没有公网地址，也没有要存的凭据。",
      "设置页规格文档的消息章节已经追上现实——25 个通道、共享接收器里每个平台的签名方案、以及那些条件式发送（微信 48 小时、QQ 每月配额、WhatsApp 需对方先发、Graph 一小时自续期）。",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-10",
    highlights: [
      "新增十个通道——飞书、企业微信应用、LINE、Twilio 短信、Google Chat、Microsoft Teams、WhatsApp Cloud、微信公众号、QQ 机器人、Microsoft Graph——收发都做完了。",
      "这十个通道共用同一个回调接收器：每个平台只提供验签和投影，于是重放窗口、持久化去重、请求体上限都只写一遍。",
      "Microsoft Graph 的订阅会自己续期：寿命一小时，在五分之四处续期，平台说没了一就重建。",
      "平台列表里每个名字下的那句状态现在是真的：能用的可以直接配，不能用的写明缺什么。",
    ],
  },
  {
    version: "2.2.9",
    date: "2026-11-08",
    highlights: [
      "手机上点开对话，不会再在上面压着一排会话列表——对话覆盖列表，这才是更深一层该有的样子。",
      "手机端的正文开始渲染 markdown：标题、列表、代码、引用都是排好的文字，不再是原始的井号和反引号。",
      "手机上每条对话都能重命名或删除，操作跑在电脑上（session/rename、session/delete），改完从电脑重新拉列表。",
    ],
  },
  {
    version: "2.2.8",
    date: "2026-11-08",
    highlights: [
      "手机打开一段很长的对话时，现在只向电脑要最近 200 条，不再一次拉全部——HTTP 层终于把 query 参数转发给操作了。",
    ],
  },
  {
    version: "2.2.7",
    date: "2026-11-08",
    highlights: [
      "配对的两行回到一行：输入框和令牌占剩下宽度，按钮固定在一行右端不再被挤下去；令牌过长时用省略号收尾，悬停看全文。",
    ],
  },
  {
    version: "2.2.6",
    date: "2026-11-08",
    highlights: [
      "可以在手机上开新对话了：进入一台电脑后，标题栏右侧有「新建」，会话建在那台电脑上，用它自己的默认模型。",
    ],
  },
  {
    version: "2.2.5",
    date: "2026-11-07",
    highlights: [
      "配对这两块改成上下排：设备名输入框有了自己的边框，一眼看得出它在哪儿；按钮落在行末，「签发令牌」不再被挤到逐字换行。",
      "配对二维码缩到 132px——手机在旁边扫得到，也不再占掉周围的位置。",
    ],
  },
  {
    version: "2.2.4",
    date: "2026-11-07",
    highlights: [
      "手机端可以自己更新了：设置里会去发布页问最新版本，有更新的就下载并交给系统安装器，侧载的包不用再手动重下。",
      "远程访问那两个按钮的标签不再竖排——控制列被压窄时，中文曾经逐字换行。",
    ],
  },
  {
    version: "2.2.3",
    date: "2026-11-07",
    highlights: [
      "一轮停下来等确认时，手机上也会出现审批卡：只画那台电脑真正接受的决定，回答直接送回正在跑的那一轮。",
      "回答边写边显示，不再等整段落定才出现一块——手机读的是 host 的实时条目，不只是定稿后的记录。",
      "工具输出只剩一行工具名；host 自己的系统消息留在电脑上，不再混进对话正文。",
    ],
  },
  {
    version: "2.2.2",
    date: "2026-11-07",
    highlights: [
      "手机上的远程访问页改成了三层：电脑、这台电脑的对话、一段对话。返回是回上一级，不是整个退出去。",
      "配对只要粘电脑复制的那条链接——地址和令牌都在里面；扫码也一样，扫到就连。想手动填地址和令牌，仍有一个开关。",
      "几千个对话不再一次性铺开：先显示开头，边打字边筛选，往下滚再续。",
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-06",
    highlights: [
      "桌面端重启后，远程访问不会再自己关掉。设置里开着的监听会在启动时恢复；网卡还没起来时会一直重试，不会让手机一直去敲一个没人应答的端口。",
      "手机上的远程访问页重做了。一台电脑就是一张卡，点开能看到它自己的对话列表，点进某段对话能读历史、也能继续说话。",
      "连不上电脑时不再打印端口号和毫秒数，直接告诉你该去检查什么。",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-11-06",
    highlights: [
      "皮肤中心改成了画廊：每个皮肤直接显示在它真正绘制的那块表面上，选皮肤时背后跑的是活的动态壁纸，不是一张静帧图。编辑、导入、删除都长在各自的卡片上，不用再记皮肤叫什么。",
      "动态壁纸工程可以是 Scene，也可以是网页，能直接当成皮肤背景——从文件夹、从 ZIP、或者拖进窗口都行。没有静帧的工程会在导入时自动抓一帧，所以每张卡片看到的都是它将来会画出来的样子。",
      "内置 5 张精选壁纸，随安装包一起走，署名就放在它们旁边。",
      "手机版切到后台不会再把长回答掐断，定时任务也按点启动，不再晚几分钟。",
      "安卓首次启动用三屏说清楚：通知、任务运行时不休眠、定时任务准点。每一屏都显示系统当前的真实状态，也都可以跳过。",
      "「千凝」狐狸外观已退役。",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-27",
    highlights: [
      "出网脱敏，默认关闭。开启后，本该带着 API 密钥、连接串或证件号离开本机的请求，到模型那里变成类型化占位符；手机号则变成另一个同格式的号码——模型没有可反应的东西，真实值在回复被读到之前就换回来。改写失败时请求直接失败，而不是带着原文发出去。",
      "开关下方的一行会显示本机存了多少条，并提供清空。清空立即生效、无法撤销，也不会改写已经显示替代内容的旧消息。",
    ],
  },

  {
    version: "2.0.0",
    date: "2026-10-26",
    highlights: [
      "消息平台多了三条不是「又一个聊天适配器」的入口。Signal 接入的是加密通道，谁能在这段对话里说话由产品自己判断，而不是交给传输层。本地消息端点用一个 token 就是全部身份，没有聊天客户端的自动化也能开会话。共享的入站 webhook 给每个受支持的平台一个公开地址 `/webhooks/<platform>`，带时间戳与投递 id 签名，并且在回合开始前就回 200——答案再慢也不会丢消息。",
      "内联可视化：agent 可以把一段有界的 HTML、SVG、JSON、CSV 或文本产物留在对话里，渲染成卡片。默认关闭，预览跑在没有脚本、也够不到应用本身的沙箱里。第二个开关才允许产物自带的脚本——仍然是不透明源、仍然禁网——「保存为可视」让一条已完成的回答直接成为产物，不必让模型再写一遍。",
      "技能从「被广告」变成「被送达」。目录按组呈现，每条描述压进 120 字符预算；保守的词法匹配最多把一份正文随首轮一起带入。整组成员都依赖未配置模型时，这一组完全不进列表；`pnpm skills:usage` 读本地加载计数，下一轮裁剪就有据可依。",
      "只有 abort 被接受，回合才算中止。取消请求抛错、超时或被拒时，过去仍会把回合结算成「已停止」，而工作还在继续；现在结算跟随真正的答复，请求失败就以自己的错误码结束。中止一个 runtime 并不认识的会话，也不会再把「什么都没做」报成成功。",
      "托管网页搜索回到 1.4.0 内核。pi-ai 1.4.0 去掉了 provider 的 server tool，runtime 用公共 hook 恢复搜索块、回放与适配器绑定，而不是去打补丁。同一次升级还修好了 Responses 流在终止事件之后断裂，以及会话恢复时跨模型思考被折叠的问题。",
      "一些小修正。退出确认归应用自己管，现在从托盘退出也会问。自定义的 OpenAI 兼容端点不再收到它从未声明支持的 `reasoning_effort`。",
    ],
  },
      {
        version: "1.0.0",
        date: "2026-10-19",
        highlights: [
        "九个消息渠道现在真的连上了真实服务，而且是双向的：Telegram、Slack、Discord、Mattermost、Matrix、IRC、Home Assistant、ntfy 和邮件，每一个都能把一轮回答发出去、把下一条消息收回来，走的是产品自己实现的传输，而不是一个只懂摘要的 webhook。凭据从不进入存储的记录 —— 它按自己的引用写进宿主的密钥库，关掉一个渠道只会清掉它的配置，令牌还留在原处。页面列出产品目录覆盖的全部三十三个平台；这个版本还跑不了的二十四个，会说明自己缺的是哪一类能力 —— 一条对外的长连接、一个公网回调地址、一轮轮询或本地桥接、一种根本不是聊天渠道的传输，还是平台侧的审核 —— 因为只说「暂不支持」而不说原因，是用户没法据以行动的事实。",
        "应用内置八十三项技能，此前只有三项；而且应用改为从资源目录里发现它们，不再依赖一份手工维护的清单，所以装上的技能就是会被提供的技能。它们覆盖的正是这个产品被真正用到的活儿 —— 别人交到你手上的文档、图片与声音、读懂一台机器并找出它为什么坏、以及维护一份不是你写的产品 —— 每一项都带有来源说明，并在 CI 里校验，而不是没有出处的转载文字。",
        "远程会话现在和本地的一样完整。它的终端经由中继承载，工作区在真正持有文件的那台主机上解析，连接断开后会自己回来：正在看的会话与终端按每条流自己持有的游标重新订阅，而不是重放一份桌面端从来没有过的积压。桌面端的工具也会被中继进远程会话，并带一条刻意的拒绝：需要工作区或文件系统的插件工具会被拒绝，因为两台机器并不共享同一个文件系统，拒绝的理由会回到客户端而不是被吞掉。一个工具失败就是一个工具失败，永远不会变成一轮会话失败。",
        "谁可以操作一个会话，现在是宿主强制执行的事实，而不是调用方可以自称的角色。会话带有归属者，凡是针对会话的操作，都在所有调用方共用的那条路径上被裁决一次：主体持有 owner 角色，或者本身就是归属者，才被放行；没有记录归属者的会话通过 owner 角色抵达，于是所有既有会话的行为和从前完全一致。顺带复现并堵上了两个真实的漏洞：turn 与审批操作此前从一份内存索引里解析会话，而那份索引会为任何 id 凭空造出状态；终端的重新附着此前按调用方点名的会话授权，而不是按终端自己所属的会话。远程协议没有新增任何操作、参数或错误码，仍然存在的两处残余被写进记录、标为已接受，而不是被说成已经关闭。",
        "设置不再把同一台机器描述两遍。连接与远程主机本来就是同一件事的两层 —— 代理可以在哪里干活，以及我们的宿主运行时是否正在那台机器上跑 —— 所以现在每台机器一张卡片：一套新增流程、一次删除并说明删掉了什么、以及行上实时显示连接状态。云同步从导航里拿掉了，但没有被删除。消息平台是它自己的主题，报告三件因为三种不同原因才会失败的事 —— 是否启用、是否仍然缺少配置、网关是否在运行 —— 每一项都来自存储状态，而不是从另外两项推出来，这才让一个渠道不会因为隔壁渠道的循环恰好活着而显得健康。",
        ],
      },
      {
        version: "0.20.0",
        date: "2026-10-10",
        highlights: [
        "媒体库的条目现在会记下这次渲染是哪个服务商产出的，而不只是模型名。同一个模型名可能由不止一家提供，所以一条只写「gpt-image-1」的记录，没办法告诉你眼前这张图出自哪份订阅，想重跑一次只能靠猜。服务商在渲染被接受的那一刻就记下来 —— 那也正是它真正被确定的时刻：被拒绝或失败的请求不记服务商，因为那时根本还没有解析出任何一家。旧条目原样不动，依旧只显示模型名，与从前完全一致。",
        "图片条目改用渲染的小副本开头，不再去解码整张原图。在渲染落地那一刻就把副本写好，历史列表才是廉价的：每一行加载的是一张 64 像素的小图，而不是几兆的原件，打开媒体库也不再等于把每张渲染按原尺寸解一遍。副本由写出渲染的同一个进程写入、落在库里渲染文件的旁边、随渲染一起被移除，而且纯属装饰 —— 没有副本的条目直接回退到渲染本身。",
        "片段条目现在也有图了，取自片段自己。刚跑完的片段此前完全没有封面，因为没有任何一处把封面写到磁盘上 —— 尽管应用明明能解码它来播放。现在渲染结束时就把那一帧取下来，保存在库里片段的旁边，于是翻历史时不用打开任何一条，就能认出哪个片段是哪个。没有取到帧的片段保持它一贯的朴素行 —— 没有破图，也没有占位符。",
        ],
      },
      {
        version: "0.19.0",
        date: "2026-10-09",
        highlights: [
        "对话提示词可以只保存一次，然后在任何对话里复用。每开一个新对话都要重打同一段人格设定，这个摩擦就是它存在的理由：提示词编辑器现在带一个已保存提示词架，把正在编辑的文本命名存下，之后从架子里挑一条填回编辑器——当前对话或新对话都行。这个架子刻意不是第二个人格作用域：它把源文本存在宿主已有的键值存储里，套用一条只会填入对话框的草稿，再由你把它保存为那条对话自己的提示词，绝不会自动作用于任何对话。",
        "全新安装跟随系统主题，不再在亮色桌面上以深色打开。没存过偏好时，外壳本来就会跟随操作系统，但宿主的默认设置对象把 “dark” 递了进去，回退分支因此永不生效，深色才是新安装实际听从的值。现在默认值要的是 “system”，首帧也改为读取系统自身的偏好，而不是硬涂深色，所以亮色桌面不会再在什么都没存之前闪一下深色底板。深色仍是外壳设计所依据的主调色板；已经存过主题的安装不受影响——这正是“默认值”的意思。",
        "媒体库可以管理了，渲染失败也会说明原因。每条历史行都有自己的移除控件，列表头部有清空与打开文件夹，以及当前条目数与该上限；每次移除都要二次确认，并且进入操作系统的回收站，而不是删掉你付过费的东西。失败或取消的运行会记下错误码，并以句子呈现，而不是留一行空白；图片行以其首个成功结果的 32px 缩略图开头；一行也不会再把预览指向一个从未写出的文件。",
        "撰写草稿在切换页面和重启之后都还在。提示词和参数是你的劳动，因为切一次页面就要把同一场渲染再描述一遍，是应用主动选择接受的损失；现在这份状态与其他纯界面状态一起放在本地存储里，被拦截或损坏的记录等同于没有草稿，而不会让页面打不开；两种能力各自保留草稿，所以切换标签页不会把一边的提示词带到另一边。",
        "渲染完成的视频就在生成它的页面里播放。界面读不了文件路径，所以媒体库通过一套受限的资源协议提供给它：只有相对于库根的路径能越过边界，每个请求都按段解析、在拼接前就拒绝 `.` 与 `..`，找到文件后还会再核一次真实路径，因此库内埋下的链接无法把请求指回库外；并且响应字节范围，拖动进度可用。皮肤与插件资源各自保留原有协议。",
        ],
      },
      {
        version: "0.18.1",
        date: "2026-10-08",
        highlights: [
        "媒体工作台页面被拆成页面本体与它组合的各个子视图，从而落回仓库的模块体量预算之内。外观与行为没有任何改变。",
        "生视频与媒体工作台两份规格补上了中文镜像，并列入规格索引，文档检查重新变绿。",
        "这是 0.18.0 之上的补丁版：上一版带着一个失败的文档检查和一页超预算的文件出门。安装包从本版开始产出。",
        ],
      },
      {
        version: "0.18.0",
        date: "2026-10-08",
        highlights: [
          "媒体工作台一件事做完：不用先开对话，直接选模型、一次最多四条，按下就跑。",
          "分辨率有「智能」档，选中时请求里根本不带尺寸，服务商无法按更大的档位计费；比例与分辨率各自独立，都能回落到服务商自己的默认值。",
          "每次跑完的渲染都存进应用媒体库，重启后历史还在，素材归你自己：在结果里直接预览、「保存到…」，或在文件夹中显示。",
          "本机的 OpenAI 兼容服务会被标为「本机」，其模型在生图和生视频里都提供；视频支持首帧与尾帧、一次最多四条、最长 15 秒、最高 4K。",
        ],
      },
      {
        version: "0.17.3",
        date: "2026-10-07",
        highlights: [
          "消息框能召唤的每种命令都有标注，不再只有技能。输入 `/compact`、插件命令或扩展命令时，草稿里是普通文本，对话记录里是没有标注的 chip，于是智能体明明会执行的命令，看起来和你自己写的句子一模一样。现在草稿标记、对话记录 chip 和 `/` 菜单行都显示同样的三部分——本地化的类型徽标、命令标题、确切的 `/name`——而且每种类型有自己的着色，应用命令、插件命令、扩展命令、技能、模板一眼就能分辨。三个界面共用同一张标签表，同一条命令不可能有两种标注。",
          "内置技能改用我们自己的名字：`pi-desktop/imagegen` 与 `pi-desktop/plugin-development` 现在是 `qianning/imagegen` 与 `qianning/plugin-development`。技能的 id 同时是斜杠名，还会写进你已经发出去的记录，因此新旧 id 都能解析：目录只列出当前的名字，旧 id 保留为查找别名——改名之前发出的那一轮，标注依然是对的。",
          "第一方命令按界面语言命名，而不是宿主发来的英文：`/new`、`/compact`、`/agent-mode`、`/plan-mode`、`/goal-mode` 显示本地化标题，分类显示为本地化的 `会话` / `Session`。只重复命令名的标题只打印一次；展开后的模板正文，其文本是提示词而不是斜杠名，保持原有的普通可换行 chip。",
        ],
      },
      {
        version: "0.17.2",
        date: "2026-10-07",
        highlights: [
          "写在句子中间调用的技能也算技能。`继续/qn-novel-write`——斜杠前面没有空格——看起来就是普通文字，命令菜单不弹，整句还会当普通文本发出去；菜单、草稿和发送解析各自判断什么叫命令。现在三处统一为同一条规则：草稿里任意位置的斜杠都算命令，中文和全角标点结束它前面的词，网址（`https://…`）、盘符路径和 `@path` 仍是普通文本，更长的技能名优先于更短的前缀。被调用的技能在草稿里绘制成自己的令牌——本地化标签、技能名、原样的 `/名称`——发送后在对话记录里同样标注。",
          "退出应用，以及关闭窗口时的那句询问，都不再弹出与产品毫无关系的原生消息框。两个问题都改为询问当前窗口，并用产品自己的对话框绘制——圆角卡片、品牌色确认按钮、默认落在取消——原生对话框只在没有可见窗口能作答时兜底：没有窗口、内容已销毁、自动化探针、窗口隐藏或最小化、发送失败，或者沉默二十秒；此时应用内卡片会被撤掉，避免已经被接管的提问还能被空点一下。只有主窗口能为某个请求作答，过期应答无法退出应用。",
          "只委派了串行任务中一步的会话，不再把自己停住。等待本来就不阻塞，是行为像在阻塞：它一直停到子代理回报为止，于是长时间运行的子代理看起来像会话卡死。委派规则现在要求它继续推进请求的其余部分，只在下一步确实依赖那份回报时才等待，并通过任务列表查看子代理状态，而不是阻塞等待。",
        ],
      },
      {
        version: "0.17.1",
        date: "2026-10-06",
        highlights: [
          "在 Windows 上，开发运行现在使用自己的应用标识，而不再使用安装版的标识，源码检出再也不会顶掉已安装 `QianNing Agent` 的任务栏按钮和图标。",
          "本次为维护版本：工作区测试运行器会跑完每个包的用例并汇报全部失败，而不是遇到第一个失败就停下；进程生命周期与流式检查点两组用例改为等待真实状态，不再依赖固定时间预算，因此机器繁忙时也不会报出并不存在的失败。",
        ],
      },
      {
        version: "0.17.0",
        date: "2026-10-06",
        highlights: [
          "产品名在**任何语言、任何地区**都是 `QianNing Agent`。**千凝**是开发者本人（笔名 `QianNing`），同时也是两个**保持原名**的功能：桌面宠物`千凝狐`与内置主题`千凝主题`。",
          "内置提示词现在把智能体描述为跑在**你自己电脑上**的通用智能体——读写文件、执行命令、抓取网页、处理文档与数据——而不只是写代码的工具，更不是活在别的软件里的附属功能。",
          "内置提示词新增置顶的 `## Scope` 段，智能体不再把自身能力范围收窄到编程；`## Following the codebase` 只在任务**确实涉及代码库**时适用。",
          "`## Verification` 要求真验证——跑一遍、打开你写的文件、把结果读回来——而不是把构建或测试当作唯一可接受的证明。",
          "README 与中文文档统一使用 `QianNing Agent` 作为产品名；内置提示词的段落清单也从六段更正为七段。",
        ],
      },
      {
        version: "0.16.4",
        date: "2026-10-05",
        highlights: [
          "内置系统提示词按职责重写为六段——协作约定、语气与格式、遵循代码库、工具使用、安全、验证——不再是一整块平铺的规则：回答先给结论，代码引用写成可点击的 `path/to/file.ts:42`，并被要求用真实命令验证，而不是从 diff 上推断成功。",
          "每次会话都会带上产品身份，无论跑的是内置人格还是自定义人格：写中文时一律用「千凝」，绝不音译；代码、标识符、注释与提交信息保持英文。",
          "宿主自己的工具现在能到达模型：`Computer` 与 `Connection` 在每次提问前从宿主工具目录镜像过来，设置里的开关下一句话就生效，不必重开会话；Plan 与 Goal 模式下这两个工具保持只读。",
          "设置里的连接卡片新增目标行，一键跳到「连接」页；智能体访问开关也改成了它真正控制的名字。",
          "Windows 上重新可以浏览项目根目录：原先的判断硬编码了 `/` 分隔符，导致每个子目录都被拒绝，现在改用平台自己的分隔符与大小写规则。",
        ],
      },
      {
        version: "0.16.3",
        date: "2026-10-05",
        highlights: [
          "保存的 SSH 目的地终于有了像样的编辑器：页面恢复滚动、对话框不再透出底色，三种接入方式——系统 ssh 配置、私钥文件、存储的口令——并排可选。",
          "私钥文件通过原生对话框选择，编辑器里只显示文件名：完整路径永不显示在界面上，带密钥内容的值在保存前就会被拒绝。",
          "连接默认值已按宿主自身限额预填（超时 60000 ms、输出 256 KiB、流 64 KiB），清空的输入框回落默认值，保存不再因此失败。",
          "委派露出真容：Task 行实时显示耗时并标注运行中的模型，输入框上方逐行列出仍在工作的子智能体——点任意一行跳到它的卡片。",
          "父智能体的回合结束而子智能体仍在工作时，它们落地的报告会自动送达，父智能体随之自行恢复（resume-after-idle）。",
        ],
      },
    {
      version: "0.16.2",
      date: "2026-10-05",
      highlights: [
        "新增保存的 SSH 目的地：把应用指向一台主机，在向它发送任何内容之前先看清它的主机密钥，再让智能体在上面执行命令——智能体永远不能新建或放宽一条连接，它执行的每条命令都会写进审计记录。",
        "桌面控制默认关闭：在你到设置里打开之前，读取屏幕与移动指针都不可用；平台拒绝时，每一项都会报出各自的错误码。",
        "用量视图按项目、按自然时段、按预计后续支出读你的花费，并且可以在同一个面板里给某一个月设定上限。",
        "通过 MCP 安装的工具现在执行前会请求批准，和 shell、文件工具一样。",
        "在聊天记录里，流式回复在渲染时不再顶动布局；重发或编辑过的提示会与屏幕上已有的那条合并，而不是出现两次；同一会话的副本折叠成一条。",
      ],
    },
  {
    version: "0.15.18",
    date: "2026-10-04",
    highlights: [
      "从按钮上打开的菜单与选择器，现在从那个按钮上长出来——设置类菜单、项目与插件菜单，以及输入框的模型与推理选择器，都会从离打开它们的那个控件最近的角缩放出现，无论它在屏幕的哪个位置。",
      "触摸轻点不再把悬停高亮留在原地；紧凑控件按下时会微微下沉，松开时再缓回。",
      "如果你的系统要求减少动效，应用现在会在所有地方遵守它：最后几条循环动画——吉祥物辉光、录音指示点与转圈、警告闪烁、重载转圈、以及忙碌开关——都会停住，而不是每一帧都在重绘。",
      "首次运行清单的每一步完成时，勾会带着一小圈光晕落定；清单全部完成后是淡出离开，而不是凭空消失。",
      "深色主题下，输入框的模式标签片不再比旁边的图标按钮暗一档。",
    ],
  },
  {
    version: "0.15.17",
    date: "2026-10-04",
    highlights: [
      "浅色主题下，禁用的发送键终于看得出来是禁用的 —— 此前它和启用状态一模一样，无法判断这条消息能不能发出去。",
      "输入框在你打字时会抬起并加深阴影，浅色和深色主题都生效；此前这个聚焦状态从未真正作用到界面上。",
      "输入框的模式胶囊与工具条图标在悬停时会提亮，两套主题都生效，不再停在静止态的墨色。",
      "使用统计图表改为每条序列一种颜色，图例带上各自的期内总量与占比，输入、输出、缓存一眼可分，不再靠线宽区分。",
    ],
  },
  {
    version: "0.15.16",
    date: "2026-10-03",
    highlights: [
      "使用统计的「当天」改为按小时显示，不再是一个孤零零的点：按活跃时段画出的曲线、Y 轴数值、峰值标注，以及跟随指针的读数条，并给出对应时段的精确用量。",
      "某个时段只有一个桶可画时，改为显示该时段的构成而不是空画框里的一点 —— 输入、输出、缓存创建、缓存命中，各自给出数值与占比。",
      "当回复因为模型的输出上限被推理占满而中断时，现在会明确说明并指向该上限，而不是建议你重试一个不会改变结果的请求。",
    ],
  },

  {
    version: "0.15.15",
    date: "2026-10-03",
    highlights: [
      "macOS 版的「检查更新」恢复可用：发布包现在会附上 electron-updater 在每台 Mac 上都会请求的那一份 `latest-mac.yml`，之前的版本漏掉了它。",
      "仍停留在 0.15.14 的 Mac 需要手动装一次本版本；之后更新会像 Windows 和 Linux 一样在应用内完成。",
      "设置里关于更新的那句提示现在只在开发版本显示，并说明是「没有可检查的更新源」，不再让人以为正式版关掉了更新。",
    ],
  },

  {
    "version": "0.15.14",
    "date": "2026-10-03",
    "highlights": [
      "安装版的「软件更新」恢复可用：应用会在后台检查本仓库的 GitHub Releases，下载新版本，并在重启后完成安装。",
      "便携版、ZIP 与 deb 安装仍只提醒并打开发布页；设置里的「更新方式」可在自动下载安装与仅手动检查之间选择。",
    ],
  },

  {
    version: "0.15.13",
    date: "2026-10-03",
    highlights: [
      "「测试连接」现在会探测真实对话所用的那条路由，模型列表能拉、但对话请求被拒的服务商不会再测出绿灯。",
      "服务商前面的 CDN/WAF 用自己的拦截页回应请求时，现在会报告「被边缘拦截」，不再甩锅给你的 API 密钥。",
    ],
  },

  {
    version: "0.15.12",
    date: "2026-10-02",
    highlights: [
      "失败或被中止的那一轮，已经流出的正文、推理和工具步骤都会保留下来，不会坍缩成空的，标题也会标成「已中断」。",
      "重试状态在退避期间会显示还要等多久，等完就改为「正在重试」，不再一直卡在「将在 0 秒后重试」。",
    ],
  },

  {
    version: "0.15.11",
    date: "2026-10-02",
    highlights: [
      "自己消息里的链接现在可以选中和复制了。",
      "窗口最小可缩到 800×560，并始终被限制在屏幕可用范围内，高缩放比例下也不会超出屏幕。",
      "聊天记录里的文件路径现在会完整显示，Read/Write/Edit 找不到目标文件时会给出清晰的「文件不存在」提示。",
    ],
  },

  {
    version: "0.15.10",
    date: "2026-09-28",
    highlights: [
      "插件市场列表改为随机顺序展示，不再按名称排序。",
      "输入框的模型选择改为双栏浏览：收藏置顶、最近使用、能力过滤与跨服务商搜索。",
      "可以把任意草稿存成常用指令，之后在输入框上方一键填入，还能导出/导入整套常用指令与他人分享。",
      "可以把一长段对话总结后新开对话续聊——总结会预填到新对话输入框供你过目，项目内对话的总结也会留在该项目里。",
    ],
  },

  {
    version: "0.15.9",
    date: "2026-09-27",
    highlights: [
      "移除 macOS DMG 和 ZIP 包中已过时的首次启动助手与说明文件。",
    ],
  },

  {
    version: "0.15.6",
    date: "2026-09-23",
    highlights: [
      "在原有 DeepSeek、xAI 和 OpenAI 服务中直接开启原生搜索，无需切换入口或改写连接配置。",
      "支持 OpenAI 与 ChatGPT/Codex 模型目录中的 GPT-6 Astra、Sol 和 Luna。",
    ],
  },

  {
    version: "0.15.5",
    date: "2026-09-23",
    highlights: [
      "支持 OpenAI 与 ChatGPT/Codex 模型目录中的 GPT-6 Astra、Sol 和 Luna。",
    ],
  },

  {
    version: "0.15.2",
    date: "2026-09-21",
    highlights: [
      "支持聊天生图与图片编辑，可设置唯一生图模型，并通过内置 imagegen 技能批量生成。",
      "让工具活动跟随对话宽度排列，并妥善收纳过长的活动名称。",
      "切换会话后，如果粘贴操作稍后完成，文件附件也会保留。",
      "编辑提供商时保留已选的默认模型；模型被移除后安全回退。",
      "优化嵌套思考和工具活动的展开收起，更易阅读、导航和恢复。",
      "改进 Composer 布局、推理强度控制和工作区主题一致性。",
      "设置里新增可选的无尽重试：网络或临时服务故障会一直重试到成功。",
    ],
  },

  {
    version: "0.15.1",
    date: "2026-09-19",
    highlights: [
      "在设置里通过 SSH 配对和管理远程主机，支持密码登录、安装和启动时重连。",
      "在 AI 设置卡片里配置提示词增强：模板、模型和推理强度。",
      "拖动已选模型即可排序，并新增「省略思考」档位，不再向供应商覆盖思考级别。",
      "可调整或折叠侧边栏，双击分隔条即可恢复默认侧边栏或面板宽度。",
      "项目改为分组归档加检查器管理，导入页按类型拆成独立工作台。",
      "可扫描并批量导入其他 Agent 工具里的 Skills 和 MCP 服务器。",
      "macOS 菜单栏额外项改用原生状态项，并提供有上限的托盘会话快捷入口。",
      "官方 macOS 构建改为签名、公证，并支持应用内更新。",
      "已签名的 macOS DMG 改为双图标拖入 Applications 安装，未签名打开说明只保留在 ZIP 里。",
      "仅在主动打开时显示 Review 面板，打开会话时落在最新一轮。",
      "卡住的发送队列可自动恢复，并忽略伪造来源的转向消息。",
    ],
  },

  {
    version: "0.15.0",
    date: "2026-09-17",
    highlights: [
      "排队消息支持调整顺序、编辑、锁定，以及提升为下一条立即发送。",
      "创建项目时可直接克隆 Git 仓库。",
      "可在对话列内拖动正文宽度。",
      "技能市场安装失败会显示原因并支持重试，而不再是失效按钮。",
      "插件声明的提供商显示为原生行，可填写 API 密钥，并支持受信任的自定义 Agent。",
      "插件可申请实时连接、全局快捷键和能力权限，并支持带备份的官方渠道安装。",
      "插件可注册主题变量、主题资源，以及透明浮动小组件。",
      "删除项目时一并删除其拥有的会话，并需二次点击确认。",
      "子智能体支持按顺序回退的模型列表，已结束的可在同一 Task 卡片上继续，并可在设置中开关内置子智能体。",
      "工具行中的文件引用会打开对应视图，展开详情时保持阅读位置；Plan 审批悬停使用不透明底板。",
    ],
  },

  {
    version: "0.14.9",
    date: "2026-09-17",
    highlights: [
      "排队消息支持调整顺序、编辑、锁定，以及提升为下一条立即发送。",
      "创建项目时可直接克隆 Git 仓库。",
      "可在对话列内拖动正文宽度。",
      "技能市场安装失败会显示原因并支持重试，而不再是失效按钮。",
      "插件声明的提供商显示为原生行，可填写 API 密钥，并支持受信任的自定义 Agent。",
      "插件可申请实时连接、全局快捷键和能力权限，并支持带备份的官方渠道安装。",
      "插件可注册主题变量、主题资源，以及透明浮动小组件。",
      "删除项目时一并删除其拥有的会话，并需二次点击确认。",
      "子智能体支持按顺序回退的模型列表，并可在设置中开关随应用提供的内置子智能体。",
      "工具行中的文件引用会打开对应视图，展开详情时保持阅读位置；Plan 审批悬停使用不透明底板。",
    ],
  },


  {
    version: "0.14.8",
    date: "2026-09-14",
    highlights: [
      "在 MCP 市场中浏览并安装官方注册表和自定义来源的 MCP 服务器。",
      "在 Skill 市场中从精选来源和 GitHub 浏览并安装技能，安装走公开 HTTPS 并受大小限制。",
      "将文件视图作为内置 File Manager 插件随应用分发，内置插件也可继续接收市场更新。",
      "新增工作面板预览模式，将对话列最小宽度提升到 450px，三栏布局优先保证主对话区。",
      "发现独立会话、发送宿主所有的协作消息，并打开协作链接。",
      "子智能体可继承父级工具，设置中列出随应用提供的内置子智能体，新增 UI 设计师内置，并在创建过程显示独立状态。",
      "用 Alt+Enter 在进行中的回合追加引导，粘贴的文本文件可在输入框中展开编辑。",
      "重新设计项目创建：支持多文件夹工作区、项目级记忆和可视化记忆编辑。",
      "从导入的 pi 扩展安装其声明的依赖和技能，安装过程由宿主安全边界约束。",
      "为模型上下文窗口和最大输出提供预设芯片，在工具芯片上显示 Read 行范围，压缩失败后仍可恢复上下文。",
    ],
  },
  {
    version: "0.14.6",
    date: "2026-09-10",
    highlights: [
      "当安装的版本比本地数据更旧，或在 Apple Silicon 上运行 Intel 版本时给出明确提示，而不是静默失败。",
      "新增本地 MCP 桌面控制平面，经审核的插件只有在原生确认后才能控制桌面。",
      "新增子智能体预设模板、按服务商限定的模型选择器，并在委派卡片上显示实际思考级别。",
      "可为已配置模型设置别名并复制模型 ID，模型自身的接口协议优先于服务商级设置。",
      "Edit 工具改为按行锚定的操作，取代文本匹配，并提供针对具体错误的恢复指引。",
      "服务商请求最多重试十次并显示倒计时，自主模式下仅有进展的回合也能继续恢复。",
      "重新设计 macOS 安装器，新增 Windows 便携版和 Linux RPM 包，恢复 GNOME 托盘与 Dock 图标。",
      "可从侧边栏复制会话 ID 或打开会话文件夹，仅图标的操作均有本地化提示。",
      "活动行显示实时进程状态与安静间隔，新增固定在视口的工作面板切换按钮。",
      "强制执行工作区忽略规则，解析悬空符号链接，并在每次重定向时重新检查插件网络出口。",
      "遵循代理绕过规则，保留粘贴的私用区字形，文件预览不再阻塞输入区。",
    ],
  },
  {
    version: "0.14.5",
    date: "2026-09-09",
    highlights: [
      "为每个 macOS DMG 和 ZIP 标注原生 arm64 或 x64 架构。",
    ],
  },
  {
    version: "0.14.4",
    date: "2026-09-09",
    highlights: [
      "为插件新增有上限的大文件范围读取和绑定真实拖拽手势的文件授权。",
      "将 macOS 签名和公证改为明确的可选流程，并为可信未签名构建提供打开指引。",
    ],
  },
  {
    version: "0.14.3",
    date: "2026-09-09",
    highlights: [
      "为 Intel macOS 发布下载添加明确后缀，方便区分安装包架构。",
    ],
  },
  {
    version: "0.14.2",
    date: "2026-09-08",
    highlights: [
      "新增上下文用量检查器，跟随当前模型显示上下文窗口和压缩提示。",
      "改进服务商和模型配置，支持可搜索选择、批量操作，并提供更清晰的获取错误提示。",
      "支持自动总结会话标题，并可重命名项目；项目名称会在重启后保留。",
      "优化子智能体侧边面板，显示实时状态、紧凑任务气泡和模型信息，并支持跳转到最新输出。",
      "为交互式提问和审批提供原生通知，同时不再将普通完成消息放入通知收件箱。",
      "新增韩语界面，并改进本地化设置、剪贴板历史和安全链接处理。",    ],
  },
  {
    version: "0.14.1",
    date: "2026-09-08",
    highlights: [
      "未配置委派模型时，让子智能体继承主 Agent 当前使用的模型。",
      "避免主 Agent 回显当前模型 ID 时被误判为不可用的委派模型。",
    ],
  },
  {
    version: "0.14.0",
    date: "2026-09-08",
    highlights: [
      "支持按服务商配置出站 HTTP 代理，校验代理设置，并明确处理不支持的 SOCKS4 凭据。",
      "可从 CC Switch 和本地智能体存储导入服务商配置与模型配置。",
      "支持自定义服务商请求头和 User-Agent，新增 MiniMax 预设，并改进模型获取错误提示。",
      "通过统一文件选择器添加附件，复制到会话临时目录，并支持行内图片。",
      "新增繁体中文、德语、西班牙语和法语界面，并支持搜索外观与服务商设置。",
      "统一调整阅读字号、文字和图标大小，并在委派卡片中显示所选子智能体模型。",
    ],
  },
  {
    version: "0.13.11",
    date: "2026-09-07",
    highlights: [
      "插件可列出模型、读取当前会话，并请求宿主代发补全，不会拿到凭据。",
    ],
  },
  {
    version: "0.13.10",
    date: "2026-09-07",
    highlights: [
      "退出前弹出确认对话框（快捷键、托盘或菜单退出），防止意外丢失数据。",
    ],
  },
  {
    version: "0.13.9",
    date: "2026-09-06",
    highlights: [
      "版本号更新，用于发布基础设施。",
    ],
  },
  {
    version: "0.13.8",
    date: "2026-09-06",
    highlights: [
      "可搜索并预览项目文件（含图片），在独立查看页用默认应用打开。",
      "工作面板浏览器改为随应用打包的插件，隔离方式与其他插件视图相同。",
      "用 Enter 接受的 @ 文件芯片会保留，规划进行中模式芯片会脉冲提示。",
      "聊天、插件和预览只打开 http(s) 与 mailto 链接。",
    ],
  },
  {
    version: "0.13.7",
    date: "2026-09-06",
    highlights: [
      "重启后保留已完成的 AI 回复，不再只显示用户消息。",
      "后台子智能体一直运行到你或父智能体停止它们。",
      "智能体可将 Bash 超时设为最长六小时，长时间任务不会在 60 秒被杀掉。",
    ],
  },
  {
    version: "0.13.6",
    date: "2026-09-06",
    highlights: [
      "粘贴文件后的用户消息按内容宽度显示，不再被撑满整列。",
    ],
  },
  {
    version: "0.13.5",
    date: "2026-09-06",
    highlights: [
      "移除 A2A 代理和对等对话工具。",
      "修复 A2A 移除后智能体运行时测试失败的问题。",
    ],
  },
  {
    version: "0.13.4",
    date: "2026-09-05",
    highlights: [
      "设置 → 常规新增土耳其语，语言改为可搜索选择器。",
      "主题改为与语言相同的可搜索选择器，插件主题也在同一列表中。",
      "添加服务商时服务列表改为平铺可搜索，并加入小米、智谱和 Z.AI。",
      "设置 → 信息可提交问题反馈，并自动带上当前版本和操作系统。",
      "流式转录合并时保持对话回合的时间顺序。",
    ],
  },
  {
    version: "0.13.3",
    date: "2026-09-05",
    highlights: [
      "新建任务会立刻显示空会话，不再在宿主读写期间继续展示上一条转录。",
      "读文件填满窗口时视为完整而非截断，截断标记只用于真正被裁切的结果。",
      "切换重新生成的版本时保留之后的对话回合，不再用过期归档覆盖后续内容。",
    ],
  },
  {
    version: "0.13.2",
    date: "2026-09-05",
    highlights: [
      "输入框重新挂载或窗口隐藏后再打开时，未发送的草稿和附件芯片仍会保留。",
      "新会话使用模型绑定的默认思考级别，而不再总是选最强档。",
      "展开的子智能体运行会跟随最新输出，上翻后可点回到最新。",
      "在回合进行中固定思考级别时，思考菜单仍保持可用。",
      "窄窗口下添加服务商的输入框能完整显示并保持焦点可见。",
      "macOS 启动闪屏与侧边栏使用同一套毛玻璃，避免先闪出不透明面板。",
    ],
  },
  {
    version: "0.13.1",
    date: "2026-09-05",
    highlights: [
      "在输入行插入原子附件芯片，并将默认输入高度设为三行。",
      "对流式回复做检查点，退出、sidecar 断开或点停止时仍保留已生成内容，且不会重写转录。",
      "成功完成的任务不再进入通知收件箱。",
      "去掉界面中的内联边框与分隔线，滚动条仅在悬停或滚动时显示。",
      "首页空状态使用浅色与深色主题的 GIF 吉祥物。",
    ],
  },
  {
    version: "0.13.0",
    date: "2026-09-04",
    highlights: [
      "侧边栏会话行新增悬浮卡片，显示所属空间、分支和更新时间。",
      "macOS 侧边栏切换到窗口下方材质，增强毛玻璃深度。",
      "移除 macOS 侧边栏的底部分隔线，呈现无边框玻璃效果。",
      "首页空状态按浅色/深色主题播放八帧挥手吉祥物动画。",
      "修复侧边栏首次渲染时因变量前向引用导致的崩溃。",
    ],
  },
  {
    version: "0.12.4",
    date: "2026-09-04",
    highlights: [
      "将右侧工作面板保留在应用窗口内部，让 MainChat 像左侧边栏一样重新分配空间。",
      "支持通过内部拖拽条或键盘调整工作面板宽度，同时保持窗口边界不变。",
      "会话切换时去重分页转录读取，让导航更流畅。",
      "为 macOS 增加原生侧边栏表面效果，不改变侧边栏布局逻辑。",
    ],
  },
  {
    version: "0.12.3",
    date: "2026-09-03",
    highlights: [
      "根据当前选定模型发布的上下文窗口显示准确的上下文用量。",
      "在服务商设置、编辑器和运行时之间保持模型级上下文限制一致。",
      "切换模型和进行中的回合时，保持编辑器上下文提示稳定。",
    ],
  },
  {
    version: "0.12.2",
    date: "2026-09-03",
    highlights: [
      "修复用户消息行在宿主往返完成前出现的问题。",
      "发送前清空草稿提示以防止内容残留。",
      "长对话记录在骨架遮罩下结算以获得更流畅的渲染效果。",
    ],
  },
  {
    version: "0.12.1",
    date: "2026-09-03",
    highlights: [
      "保存服务商设置并重启应用后，仍可使用已启用的子智能体委派模型。",
      "重新打开会话时继续显示正在生成的回复。",
    ],
  },
  {
    version: "0.12.0",
    date: "2026-09-02",
    highlights: [
      "让并发子智能体通过 Agent2Agent（A2A）协议协作：以 Agent Card 发现正在运行的同伴，交换可持久化的任务与类型化消息，并流式接收任务更新——取代原先的进程内同伴消息。",
    ],
  },
  {
    version: "0.11.4",
    date: "2026-09-01",
    highlights: [
      "新增原生 macOS Intel DMG 与 ZIP 安装包，并与 Apple Silicon 版本同时发布。",
      "统一两种原生架构的 macOS 更新源，应用内更新发现保持一致。",
    ],
  },
  {
    version: "0.11.3",
    date: "2026-08-31",
    highlights: [
      "为每个子智能体从委派目录中分配独立模型，或让它继承父会话的选择。",
      "让并发子智能体通过主题筛选的线程化同伴消息互相通信。",
      "运行结构化圆桌讨论，多个子智能体围绕一个话题跨轮次辩论并总结结果。",
      "统一模型配置控件——委派复选框、自定义模型区块和字体大小——跨面板保持一致。",
      "用更清晰的图标提示替代委派提示文字。",
    ],
  },
  {
    version: "0.11.2",
    date: "2026-08-31",
    highlights: [
      "在最近的会话之间切换不再闪屏：每个会话保留自己的面板，回来时与离开时完全一致，滚动位置也保留。",
      "回到之前上翻过的会话会停在原来的位置，而首次打开的会话仍然定位到最新一轮。",
      "新会话加载期间可以继续阅读当前会话，不再看到转录变暗。",
      "即使没有改动文本，也能重试已编辑的提示。",
      "自动上下文压缩后继续处理当前任务，而不是让智能体捡起更早的请求。",
    ],
  },
  {
    version: "0.11.0",
    date: "2026-08-30",
    highlights: [
      "通过单一的自动发现表单配置服务商：优先向 AI 服务索取其自有模型列表，失败时回退到内置目录。",
      "在可搜索的模型列表中选择模型，直接查看来自 models.dev 目录的能力标签与上下文长度。",
      "为每个模型绑定单独覆盖附件能力与默认思考级别，并且只显示该模型实际公开的思考级别。",
      "单个子智能体委派以独立卡片呈现并展示生命周期行，展开的委派运行内部滚动而不再拉长转录。",
      "历史仍在加载时也能访问会话大纲，会话列表加载过程中显示骨架屏而不是空列表。",
      "向输入框粘贴大段文本时自动转存为会话文件，同时保持输入不触发重排。",
      "跨显示器拖拽窗口后保留放下的位置，macOS 目标页面继续保留标题栏区域。",
      "文件与搜索工具调用被拒、以及命令超时按毫秒给出时，不再白费一个回合。",
    ],
  },
  {
    version: "0.10.9",
    date: "2026-08-28",
    highlights: [
      "在设置中通过统一的能力工作台管理技能、子智能体与 MCP 服务，支持层级筛选、搜索与二次确认删除。",
      "让能力工作台与设置顶栏在浅色和深色主题下都清晰一致，工具栏与空状态控件尺寸正确。",
      "长会话在滚动、切换会话与悬停缩略图时保持流畅，转录内容不再跳动。",
      "完整加载旧版本写入的转录行，历史会话不再显示为空。",
      "重新生成或编辑重发时按所选消息截断转录，并确保分叉会话始终出现在侧边栏中。",
      "以任意响应判断子智能体是否存活，为每个内置子智能体设置回合上限，等待超时报告为仍在运行而非失败。",
      "服务商请求出现临时失败时，按 1/2/4/8 秒等待重试最多四次并共用同一回合预算，流式过程中报告真实的重试次数。",
    ],
  },
  {
    version: "0.10.8",
    date: "2026-08-26",
    highlights: [
      "让无边框窗口中的 Windows 原生控件与面板操作保持隔离。",
      "为临时会话提供相互隔离的临时工作区，避免文件与项目工作混在一起。",
      "在命令启动器中恢复提示增强功能，并使用更清晰的机器人模型图标。",
      "侧边栏滚动条仅在悬停时显示，同时在静止时保持低调。",
    ],
  },
  {
    version: "0.10.7",
    date: "2026-08-25",
    highlights: [
      "让输入框的发送和停止控件保持在同一稳定位置，确保草稿与运行中的回合始终对齐。",
      "通过命令启动器继续使用提示增强功能，不再显示独立的工具栏图标。",
      "让侧边栏滚动条在静止时更低调，同时在导航时保持易于发现。",
    ],
  },
  {
    version: "0.10.6",
    date: "2026-08-25",
    highlights: [
      "根据输入框中精确选中的模型显示 Thinking 能力，即使新会话尚未创建也能立即生效。",
      "新会话会以所选推理模型发布的最高强度开始。",
    ],
  },
  {
    version: "0.10.5",
    date: "2026-08-25",
    highlights: [
      "让无边框窗口中的 Windows 控件与面板操作保持隔离。",
      "可靠打开 Windows 项目文件夹和文件，包括带扩展长度前缀的路径。",
      "编辑 CRLF 文件时保持原有换行风格不变。",
    ],
  },
  {
    version: "0.10.4",
    date: "2026-08-25",
    highlights: [
      "对话模型选择器只显示已配置的供应商模型，发现不可用时仍保留已保存的模型。",
      "为无边框窗口控制区绘制不透明背景，避免页面内容穿透原生控件区域。",
      "打开工作面板时保持聊天宽度稳定，收起后恢复仅聊天窗口边界。",
    ],
  },
  {
    version: "0.10.3",
    date: "2026-08-25",
    highlights: [
      "优化一次性提示增强功能，保留当前草稿和文件引用。",
      "让输入框的发送和停止操作始终与当前草稿及运行中的会话保持一致。",
      "跨 TaskWait 轮次和渲染器重新加载继续保留后台代理的关联信息。",
      "分支会话创建后立即保留其历史记录和对话内容。",
    ],
  },
  {
    version: "0.10.2",
    date: "2026-08-24",
    highlights: [
      "收起侧边栏时，让聊天内容和输入框保持舒适的居中宽度。",
      "准备大尺寸图片附件时无需将整个文件载入内存，重新加载历史记录时同样适用。",
    ],
  },
  {
    version: "0.10.1",
    date: "2026-08-24",
    highlights: [
      "任务运行期间发送的消息会按顺序排队，不会丢失当前草稿。",
      "为后台子代理增加空闲和总时长超时限制，并明确显示代理超时状态。",
      "长会话历史改用分页加载，向上滚动时按需获取更早的消息。",
    ],
  },
  {
    version: "0.10.0",
    date: "2026-08-21",
    highlights: [
      "支持为每个供应商配置多个模型，并在输入框中直接切换。",
      "在重新设计的设置工作室中管理代理能力，作用域分组和菜单更清晰。",
      "向插件开放主机剪贴板历史能力。",
      "让空会话持久保留，重启后可以继续显示和复用。",
      "优化模型选择菜单：供应商层级更清晰，滚动时保持稳定。",
      "Read 工具始终返回文件总行数，可靠地分页读取大文件。",
      "更可靠地在流式恢复与重试中识别限流错误。",
      "从 Files 面板打开文件时，在文件管理器中显示选中的文件。",
    ],
  },
  {
    version: "0.9.1",
    date: "2026-08-20",
    highlights: [
      "让置顶项目在侧边栏中使用不同图标，更容易识别。",
      "修复子代理完成后活动状态仍卡在“运行中”的问题。",
      "让插件页面和面板的界面风格更贴合应用其余部分。",
      "降低输入框打字和发送消息时的延迟。",
      "让长对话滚动更流畅，并避免切换会话时闪烁。",
      "恢复空白首页的说明文字和底部对齐的输入框布局。",
    ],
  },
  {
    version: "0.9.0",
    date: "2026-08-20",
    highlights: [
      "在内置 Files 面板中浏览项目文件，并使用操作系统默认应用打开文件。",
      "为工作面板添加隔离的插件视图，并展示插件市场的来源信息和撤回版本状态。",
      "移除内置交互式终端；Bash 输出仍保留在对话中，交互式 Shell 使用外部终端。",
      "原地重试供应商限流，不产生重复的助手消息；重试额度耗尽后提供“继续”操作。",
      "使用紧凑的上下文摘要，一眼查看模型、工具、缓存和压缩使用情况。",
      "通过输入框中的本地化斜杠命令提示，了解五个核心会话命令。",
      "统一首页与会话输入框的布局，让欢迎语和命令提示平滑轮换。",
    ],
  },
  {
    version: "0.8.1",
    date: "2026-08-19",
    highlights: [
      "支持登录多个供应商账号，并为每个供应商选择实际使用的账号。",
      "根据模型能力决定是否支持图片附件。",
      "在输入框中直接选择支持该功能的模型的推理强度。",
      "每个数据目录只运行一个 QianNing Agent 实例，避免会话冲突。",
      "重新整理设置分组，简化供应商账号管理。",
      "让内置子代理遵循父级对话的权限模式。",
    ],
  },
  {
    version: "0.8.0",
    date: "2026-08-17",
    highlights: [
      "将子代理放到后台委派，并在不阻塞对话的情况下等待结果。",
      "将并行子代理上限提升到 10，并按每个代理的权限范围执行委派任务。",
      "内置探索与修复子代理，覆盖常见的后台任务。",
      "首次关闭窗口时询问是最小化到托盘还是退出，并记住该选择。",
      "让插件面板跟随应用的语言和颜色模式。",
      "在同一轮对话中重试中途遇到的限流错误，而不是直接中断回复。",
      "在 sidecar 中断后恢复已批准的 Plan 执行。",
      "避免 sidecar 崩溃通知破坏已经关闭的窗口。",
    ],
  },
  {
    version: "0.7.0",
    date: "2026-08-15",
    highlights: [
      "将插件文件访问限制在其声明的作用域内，删除的文件会移入废纸篓以便恢复。",
      "在插件权限展示处显示其声明的文件作用域。",
      "将插件网络请求限制在其声明的域名白名单内。",
      "将未知的插件面板通道转发给插件，让更深度的集成保持可用。",
      "修复侧边栏折叠时的闪烁问题。",
      "让代理的编辑操作锚定在明确的行范围内，被中断时能优雅恢复，不再静默结束回合。",
      "统一卡片排版字体层级，界面更加一致。",
      "将桌面壳与代理运行时升级到最新的 Electron 和 pi 版本。",
    ],
  },
  {
    version: "0.6.0",
    date: "2026-08-14",
    highlights: [
      "点击即可打开上下文使用情况检查器，查看 token 和缓存统计。",
      "新增快捷键切换工作面板可见性。",
      "新任务草稿在发送第一条消息前不会保留在历史记录中。",
      "添加自定义全局字体选择器，内置 OFL 字体，支持个性化排版。",
      "在启动器中记住最近使用的插件，加快访问速度。",
      "为开发者模式添加复制会话路径的上下文菜单。",
      "修复字体选择器裁剪和系统默认重置问题。",
      "关闭窗口后保持 macOS QianNing Agent 在 Dock 和 Cmd+Tab 中可见。",
      "发送消息后收起输入框时保持聊天记录停留在最新位置。",
      "为工作面板添加真实的空状态界面和更清晰的引导。",
    ],
  },
  {
    version: "0.5.11",
    date: "2026-08-13",
    highlights: [
      "为插件市场添加离线可用性和元数据刷新功能。",
      "为 composer 添加按对话缓存草稿功能，加快会话恢复速度。",
      "本地化插件面板标题并适配面板窗口框架。",
      "修复深色表面上的吉祥物键颜色。",
      "减少 macOS 启动器快捷键延迟，交互更灵敏。",
    ],
  },
  {
    version: "0.5.10",
    date: "2026-08-13",
    highlights: [
      "优化插件面板窗口控制栏和安全区，避免插件内容被原生控件遮挡。",
      "优化插件页的信息层级并精简概览文案，让扩展工作流更加清晰。",
      "使用正确的 macOS 托盘模板图标，让菜单栏显示更加清晰。",
    ],
  },
  {
    version: "0.5.9",
    date: "2026-08-13",
    highlights: [
      "让 Goal 模式统一使用自动权限处理，工作流更加稳定一致。",
      "预热全局插件启动器以缩短打开时间，即使当前焦点在其他应用也能快速唤起。",
      "为插件面板提供原生窗口控制栏，稳定支持最小化、最大化和关闭操作。",
      "重构双语文档站，补齐英文与简体中文的指南和技术规范。",
    ],
  },
  {
    version: "0.5.8",
    date: "2026-08-12",
    highlights: [
      "修复 Windows 下的 Alt+Space 全局插件启动器，即使当前焦点在其他应用也能唤起。",
      "最小化后可通过系统托盘访问 QianNing Agent，并支持 macOS、Windows 和 Linux。",
      "优化浅色和深色主题下原生选择菜单的可读性。",
    ],
  },
  {
    version: "0.5.7",
    date: "2026-08-12",
    highlights: [
      "新增 asktool 提问能力，支持单选、多选、自定义回答、跳过和拒绝回答。",
      "通过已回答、未回答和已跳过指示器展示多问题进度。",
      "将交互式提问放置在与 Plan 和 Goal 审批相同的 Composer 审批区域。",
      "简化审批确认卡片，并记住下次请求使用的审批模式。",
    ],
  },
  {
    version: "0.5.6",
    date: "2026-08-11",
    highlights: [
      "通过全局键盘启动器打开已安装插件，无需离开当前工作区。",
      "可收起展开的思考、工具和子代理详情，让长对话更易阅读。",
      "任务运行期间仍可调整下一轮配置，并在停止后查看吞吐统计。",
      "优化全局圆角层级，让界面分组更清晰。",
    ],
  },
  {
    version: "0.5.5",
    date: "2026-08-11",
    highlights: [
      "在对话中直接展示并行子代理及其任务关系。",
      "让粘贴的文件引用保持紧凑，并在停止任务后恢复文件标签。",
      "创建会话时保持模式控件可用，发送消息后让对话继续停留在最新位置。",
      "原生工具收到错误文件路径时可更稳妥地恢复。",
      "优化侧边栏底部操作和用户消息中换行链接的排版。",
    ],
  },
  {
    version: "0.5.4",
    date: "2026-08-08",
    highlights: [
      "优化空首页宠物的待机节奏，让动作切换更自然，并在鼠标悬停时连续播放。",
    ],
  },
  {
    version: "0.5.0",
    date: "2026-08-07",
    highlights: [
      "通过 Task 工具运行有界子代理，支持用户自定义代理、固定模型、归属标记与会话持久化。",
      "可在扩展页面管理子代理，支持注册表重载，并提供更清晰的只读状态。",
      "在空闲期间准备并安装上下文检查点，同时保留完整对话历史，并显示压缩行和提醒。",
      "新增作为第二种契约模式的 Goal 模式，并在模式命令后保留粘贴的文件引用。",
      "宿主重新连接后自动恢复子代理及其他宿主面板，并降低例行拆除时的诊断噪声。",
      "优化工作面板与扩展页面的元信息、控件和深色主题对比度。",
    ],
  },
  {
    version: "0.4.3",
    date: "2026-08-05",
    highlights: [
      "完善 Agent-only 规划流程，支持持久化 Markdown 规划、审批与排队执行。",
      "新增项目级 MCP 服务器和 Skill，并用一个扩展作用域控件统一管理。",
      "强化跨工作区的外部路径权限与原生搜索范围控制。",
      "规划审批完成后自动收起审批界面，命令切换可直接更新当前会话模式。",
      "长对话会自动压缩上下文：完整记录始终保留，压缩位置在对话中标记出来，并会提醒你以便决定是否另开会话。",
    ],
  },
  {
    version: "0.4.2",
    date: "2026-08-03",
    highlights: [
      "在聊天记录头部显示上下文缓存命中率，提升透明度。",
    ],
  },
  {
    version: "0.4.1",
    date: "2026-08-02",
    highlights: [
      "将 GitHub Releases 与自动更新链接统一到正式的 QianNing Agent 仓库。",
      "更新项目、插件和发布文档中的仓库名称，统一使用 QianNing Agent。",
    ],
  },
  {
    version: "0.4.0",
    date: "2026-08-01",
    highlights: [
      "插件现可贡献技能、主题、MCP 服务器、常驻服务以及插件间消息总线。",
      "插件 SDK 声明所有新增能力类型，作者可通过清单激活。",
      "宿主核心校验能力贡献并自动派生每插件权限。",
      "智能体系统提示词现包含插件声明的技能，支持工具感知对话。",
      "插件页面重新设计，新增模板选择器、保存时热重载与开发工具。",
      "从模板创建插件后会自动将脚手架文件夹作为项目打开。",
      "统一工作面板头部菜单，控件与上下文操作更清晰。",
      "样式拆分为按表面分文件，清理重复与无用 CSS。",
    ],
  },
  {
    version: "0.3.0",
    date: "2026-07-31",
    highlights: [
      "设置页项目归档改用分组布局（置顶 / 全部 / 已归档），每组显示计数，并支持实时搜索与排序。",
      "工作面板停靠宽度收窄，布局更协调。",
      "修复浅色主题下开关控件样式异常。",
    ],
  },
  {
    version: "0.2.11",
    date: "2026-07-31",
    highlights: [
      "全局搜索现可同时查找聊天、页面、设置，以及内置和插件命令。",
      "外观设置改用主题与语言预览卡片，自动语言会正确跟随操作系统。",
      "设置页新增独立的“全局 AI”和“快捷键”分区，导航更清晰。",
      "智能体可自动加载分层的 AGENTS.md/CLAUDE.md 项目指令，并支持编辑全局与项目 AGENTS.md。",
      "项目归档支持按会话标题搜索，并按最新活动展示会话数量、更新时间和更多历史。",
      "修复沙箱化预加载回归导致的桌面应用启动故障。",
      "将审计后的 macOS 应用解压体积缩减约 55%，同时保留离线语法高亮与原生终端能力。",
    ],
  },
  {
    version: "0.2.10",
    date: "2026-07-30",
    highlights: [
      "添加 Codex/WorkBuddy 风格对话顶栏，改进控制按钮。",
      "刷新聊天记录和 Markdown 样式，提升可读性。",
      "统一工作面板头部，添加上下文菜单并动画化侧边栏折叠。",
      "合并工具启动器为单个创建下拉菜单，界面更简洁。",
      "工作面板在固定窗口内停靠，不再扩展窗口。",
      "优化顶栏控制：去重切换按钮、保护控件、macOS 对齐。",
    ],
  },
  {
    version: "0.2.8",
    date: "2026-07-29",
    highlights: [
      "更新提示与设置页现可打开完整的本地化发布说明。",
      "工作面板展开与收起动画更加顺滑。",
      "长对话可更可靠地压缩超大工具结果批次。",
    ],
  },
  {
    version: "0.2.7",
    date: "2026-07-28",
    highlights: [
      "助手 Markdown 回复可内联渲染图片、音频与视频。",
      "远程图片可正常显示（内容安全策略已更新）。",
      "媒体标记经消毒过滤，仅允许安全标签。",
    ],
  },
  {
    version: "0.2.6",
    date: "2026-07-28",
    highlights: [
      "在回合边界做上下文检查点压缩，长对话不再隐藏历史。",
      "会话切换更顺畅：缓存最近对话，并保持稳定过渡帧。",
      "停靠工具保持固定宽度，聊天区域在工作面板旁仍可读。",
      "项目菜单可在系统文件管理器中打开项目文件夹。",
      "输入框提示行不再显示品牌图标。",
    ],
  },
  {
    version: "0.2.5",
    date: "2026-07-28",
    highlights: [
      "工作面板导航重做，工具轨更清晰。",
      "窗口缩放感知面板布局，尺寸变化更可预期。",
      "流式渲染隔离，交互更跟手。",
      "具备推理能力的新会话默认使用最高思考级别。",
      "发送后对话列表保持贴在最新消息。",
    ],
  },
  {
    version: "0.2.4",
    date: "2026-07-28",
    highlights: [
      "输入框芯片的下行字母完整可见。",
      "更新 pi-ai，支持包括 Claude Opus 5 在内的新模型。",
    ],
  },
  {
    version: "0.2.3",
    date: "2026-07-28",
    highlights: [
      "界面文案改为更直白的用户语言（含多语言）。",
      "选中态、中文标签与悬停动效打磨。",
      "工作面板与设置页浅色表面细化。",
      "预发布安装现可发现更新的正式版 GitHub Release。",
    ],
  },
  {
    version: "0.2.2",
    date: "2026-07-27",
    highlights: [
      "插件市场支持官方远程目录与详情页。",
      "插件面板隔离，高风险 API 受权限门控。",
      "分区工具栏支持右键新建项目或会话。",
      "启动闪屏、更顺滑动效与 i18n 打磨。",
      "工作面板顶栏支持右键打开工具。",
    ],
  },
  {
    version: "0.2.1",
    date: "2026-07-27",
    highlights: [
      "工作面板工具按会话保留。",
      "“审查更改”入口仅属于产生编辑的那次会话。",
    ],
  },
  {
    version: "0.2.0",
    date: "2026-07-27",
    highlights: [
      "侧边栏区分项目与会话，任务状态更清晰。",
      "可分支或编辑助手回复；消息工具栏改为图标按钮。",
      "文件编辑成功后提供工作区审查入口。",
      "键盘快捷键映射，以及用于 DevTools 的开发者模式。",
      "以 pi 模型目录作为提供商模型的权威来源。",
      "思考级别控件放在输入区模式旁。",
    ],
  },
  {
    version: "0.1.1",
    date: "2026-07-26",
    highlights: [
      "首次公开发布：本地优先的 AI 编程助手桌面客户端。",
      "Chat / Agent 模式，支持流式回复、思考级别与模型管理。",
      "工作区工具含权限确认、终端、浏览器与 Git 审查。",
      "Rust 宿主负责存储、密钥、会话与通知。",
      "插件基础能力，界面支持 English / 简体中文。",
      "可检查 GitHub Releases 更新（支持的平台可应用内更新）。",
    ],
  },
];

const zhTWEntries: ChangelogEntry[] = [
  {
    version: "3.0.2",
    date: "2026-12-25",
    highlights: [
      "工作區評審、計畫審批、稽核日誌與逐字稿恢復更安全：Git 差異命令忽略倉庫 hooks、fsmonitor 與 textconv 輔助程式；Plan/Goal 審批跟隨所屬工作階段的權限；稽核寫入前會遮蔽憑證類欄位名稱；被撕裂的逐字稿尾端不再導致訊息更新失敗。",
      "Windows 工具更貼近真實終端：PowerShell 管線物件依主控台格式輸出，同時保留原生命令 stderr 與結束碼；Read/Edit 會保留帶 BOM 的 UTF-16 LE/BE 檔案原始編碼與位元組順序。",
    ],
  },
  {
    version: "3.0.1",
    date: "2026-12-24",
    highlights: [
      "畫布專案頁與編輯器頂欄改為預留視窗標題列高度，並在窄寬度下自動換行；標題、匯入 JSON、開啟工作台與新增影片等操作不再被遮擋或裁切。",
      "已有輸出的圖片節點在檢查器新增「圖生影片節點」操作，除了從預覽對話方塊派生外，也可以直接建立影片節點。",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-12-23",
    highlights: [
      "全新無限畫布：把素材庫裡的圖片和影片放到視覺化畫板上，用文字節點寫提示詞，連接參考圖與影片首尾幀，每次算圖仍是素材庫參照。",
      "多選與框選、對齊/等距與吸附輔助線、可摺疊並可整組拖曳的分組畫框、文字節點、縮放握把、方向鍵微移、節點搜尋、尋找取代，以及重新開啟畫布後仍可用的單步復原/重做。",
      "直接在畫布節點上生成，依序把選取節點送入現有工作台服務排隊，支援進度、重試、暫停/繼續、停止、失敗即停；重新開啟後等待工作以暫停狀態恢復。",
      "輸出支援大圖預覽與分頁、開啟/另存新檔/在資料夾顯示/複製路徑、圖片尺寸與影片長度、依節點標題命名批次匯出，以及整張畫布的 JSON 匯入、合併和匯出。",
      "畫布文件儲存於 host-core schema v31，使用樂觀 revision 檢查；素材庫缺少資源時降級為佔位提示，復原歷史和等待佇列依畫布保存，500 節點路徑移除了重複的線性搜尋。",
      "Windows 可透過由應用程式執行檔啟動的 askpass 輔助程式，以密碼登入 SSH 主機；密碼只保存在短暫的 0600 檔案中，不會出現在 SSH 命令列。",
    ],
  },
  {
    version: "2.17.1",
    date: "2026-12-15",
    highlights: [
      "Connections 的 Host 指標列現在會在連線開啟期間每 10 秒重新整理一次，排隊數、待審批和 RSS 保持最新，不再停在連線建立時。",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-12-15",
    highlights: [
      "Host 級遠端 kill switch：在遠端資料目錄建立 `remote-control.disabled` 會取消排隊回合、中斷線上遠端連線並拒絕新連線；正在執行的回合和本機會話不受影響。刪除該檔案後恢復。",
    ],
  },
  {
    version: "2.16.2",
    date: "2026-12-14",
    highlights: [
      "Connections 卡片會顯示配對 Host 的執行快照：線上用戶端、工作階段、排隊回合、待審批和 RSS；連線中斷時清空。",
    ],
  },
  {
    version: "2.16.1",
    date: "2026-12-13",
    highlights: [
      "外掛詳情會給帶簽章的 catalog 版本顯示 Signed 標記，並說明主機殼會在安裝前校驗簽章。",
    ],
  },
  {
    version: "2.16.0",
    date: "2026-12-13",
    highlights: [
      "外掛市場套件可以攜帶 Ed25519 發佈者簽章。主機在下載前校驗，並在首次簽章安裝時固定發佈者公鑰；後續換 key 或去掉簽章的更新都會被拒絕。Schema 不變。",
    ],
  },
  {
    version: "2.15.5",
    date: "2026-12-13",
    highlights: [
      "遠端權限上限現在真正落到工具閘門：回合會凍結 effective 模式，更寬的值不能放大執行權限。Schema v30。",
    ],
  },
  {
    version: "2.15.4",
    date: "2026-12-13",
    highlights: [
      "長工作階段中刪除訊息改由 host-core 在本機完成，不再把剩餘整段對話塞進 64 MiB 的主機請求上限。",
      "專案「⋯」選單先測量自身高度再定位，最後一項不會再被視窗裁掉。",
    ],
  },
  {
    version: "2.15.3",
    date: "2026-12-12",
    highlights: [
      "Android APK 建置會先嘗試 Maven Central 鏡像，避免共用 CI runner 因 HTTP 429 遺失 APK。",
    ],
  },
  {
    version: "2.15.2",
    date: "2026-12-12",
    highlights: [
      "外掛宿主程序現在執行於 Node 權限模型下：直接寫入檔案、子程序、worker 與原生擴充都會被拒絕，能力仍透過宿主 broker 提供。",
    ],
  },
  {
    version: "2.15.1",
    date: "2026-12-11",
    highlights: [
      "Claude Code 與 OpenCode 現在會串流顯示回覆、續接已儲存的會話，並把輸入/輸出/快取用量寫入 transcript。",
      "OpenCode 現在讀取真實的 part 文字與 step_finish token 欄位，不再丟棄。",
    ],
  },
  {
    version: "2.15.0",
    date: "2026-12-11",
    highlights: [
      "Claude Code 與 OpenCode 現在可以和 Codex 一樣作為 worktree 內的一等會話執行，共用同一套 transcript、搜尋、匯出與 Stop 行為。",
      "Codex 回覆在執行過程中串流進入 transcript，適配器會拒絕不支援的 CLI 版本。",
      "Worktree 可以把變更套用到專案但不提交；衝突會列出檔案，並保留 checkout 以便修復。",
    ],
  },
  {
    version: "2.14.0",
    date: "2026-12-10",
    highlights: [
      "Codex 現在是一等會話執行環境：在 worktree 裡新增 Codex 任務，執行緒跨重啟保留，每輪對話進入正常 transcript。Schema v29。",
    ],
  },
  {
    version: "2.13.0",
    date: "2026-12-09",
    highlights: [
      "Worktree 裡的 Codex 檢閱對話現在會在關閉視窗或重啟應用後保留，並可手動清除。它仍然獨立於主 transcript。",
    ],
  },
  {
    version: "2.12.0",
    date: "2026-12-08",
    highlights: [
      "Worktree 中的 Codex 檢閱支援在同一執行緒內追問。對話只保留在視窗裡，不會儲存。",
    ],
  },
  {
    version: "2.11.0",
    date: "2026-12-08",
    highlights: [
      "Worktree 檢閱可以在 checkout 中執行一次性、唯讀的 Codex 檢閱。它不能修改檔案，結果只顯示在視窗裡。",
    ],
  },
  {
    version: "2.10.0",
    date: "2026-12-07",
    highlights: [
      "Worktree 檢閱視窗除了 squash，也可以建立正常的 `--no-ff` 合併提交；衝突仍會在專案提交前中止。",
    ],
  },
  {
    version: "2.9.0",
    date: "2026-12-07",
    highlights: [
      "設定頁現在偵測已安裝的 Claude Code、Codex、OpenCode，只做版本 handshake，不啟用 prompt 或工具呼叫。",
      "可明確忘掉 orphaned worktree 中繼資料；此操作不刪除目錄，路徑重新出現時會拒絕。",
      "Worktree 基底分支支援 origin/develop 等遠端追蹤參照，merge 前置檢查會比較實際分支名稱。",
    ],
  },
  {
    version: "2.8.0",
    date: "2026-12-07",
    highlights: [
      "每個專案可以為隔離任務指定本地基底分支；留空使用目前檢出分支，分支不存在時在寫入工作階段前就拒絕。",
      "手機端工作階段清單和抽屜用 worktree 分支標記隔離工作階段，不增加合併或丟棄控制。",
    ],
  },
  {
    version: "2.7.1",
    date: "2026-12-07",
    highlights: [
      "複製到 worktree 的 `.env` 和 `.env.local` 現在會加入忽略清單，checkpoint 和 squash merge 都不會提交它們。真實 Electron E2E 已驗證環境檔案進入檢出但不會進入合併提交。",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-12-07",
    highlights: [
      "在 worktree 視窗中按需把 `.env` 和 `.env.local` 複製到隔離任務檢出。固定白名單會拒絕符號連結、限制檔案為 256 KB，並且不覆寫檢出中已存在的檔案。",
    ],
  },
  {
    version: "2.6.2",
    date: "2026-12-06",
    highlights: [
      "worktree 的 status、diff、merge、discard、prepare 現在能到達 host RPC handler；修復前建立 worktree 後，介面會收到 method not found。",
      "新增真實 Electron worktree E2E：建立隔離工作階段、查看 diff、合併，並驗證檢出目錄被移除。",
    ],
  },
  {
    version: "2.6.1",
    date: "2026-12-06",
    highlights: [
      "自動 worktree 依賴準備現在只支援 Node、Cargo 和 Go；Python 安裝保持手動 checkout，避免一鍵操作執行依賴的建置後端程式碼。",
      "專案在載入 git 分支之前不能開啟「新任務預設 worktree」；已經開啟的專案仍可關閉。",
      "worktree 審閱彈窗現在可以填寫可選的 squash 提交訊息，不再總是使用 host 預設值。",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-12-06",
    highlights: [
      "新任務現在可以跑在獨立的 git 工作樹裡：先看 diff、開啟檢出目錄、安裝依賴，然後一次 squash 合併，或直接丟棄。",
      "專案可以把「新任務使用獨立工作樹」設為預設；側邊欄和懸停卡片都會標記隔離工作階段。",
      "新的檢出可以從固定的 lockfile 白名單安裝依賴，Node 生命週期腳本預設關閉；不支援的工程類型保持手動處理。",
    ],
  },
  {
    version: "2.5.1",
    date: "2026-12-05",
    highlights: [
      "連線頁的提示列補上正常內距，圖示、內文和按鈕不再貼著邊緣。",
      "內建主題軌道改為自動換行，不再隱藏捲軸；所有主題都在畫面內，窄視窗下也能直接點到最後一項。",
      "新增海鹽、青瓷、石墨、暮霞、靛青五套內建配色，主題格狀清單增至十二項，右側空白被填滿。",
    ],
  },
  {
    version: "2.5.0",
    date: "2026-12-05",
    highlights: [
      "技能庫現在會記錄每個技能的使用次數，並支援在不移動檔案的前提下封存、鎖定與置頂。鎖定會阻止內容修改；封存會讓技能退出使用中的目錄；置頂會讓它排在目錄最前。",
      "每次修改技能都會保留上一版文件。新增的一步回復可以還原它，設定裡的選單也把這些操作放在一起。",
      "技能包的匯入更安全：建立、修改、匯入與包內資源寫入都會拒絕內嵌憑證；JavaScript/TypeScript 資源在接收前會解析本機執行、動態載入與 `process.env` 等構造。",
      "SQLite 寫入現在有明確的等待上限；大表回填在重新啟動後會從上次停下的位置繼續，而不是從頭再來。",
    ],
  },
  {
    version: "2.4.2",
    date: "2026-11-19",
    highlights: [
      "回覆一旦開始自我重複，就會在重複處停下。沒有進入迴圈的那部分內容會留在對話裡，本輪以一個可重試的錯誤結束，而不是把輸出額度一路燒到底。",
      "Bash 長輸出預覽現在同時保留開頭和結尾。截斷只落在合法的 UTF-8 邊界上，標記裡會寫明被截斷的單行內部丟了多少位元組，所以結尾的斷言結果或錯誤標記不會再被丟掉、提示卻寫著什麼都沒省略。",
    ],
  },
  {
    version: "2.4.1",
    date: "2026-11-16",
    highlights: [
      "手機端資訊頁恢復成一個更新入口。桌面更新列原本也渲染在手機上，而那裡沒有 electron-updater，它只能顯示「此安裝包不支援自動安裝更新」。",
      "手機更新改為提前下載：檢查到新版本就先把安裝包放進快取，安裝只負責把完成的檔案交給系統安裝程式。",
      "下載失敗不再拋出傳輸錯誤。`download-failed:timeout` 換成這一列本來就有的「連不上發佈頁」。",
    ],
  },
  {
    version: "2.4.0",
    date: "2026-11-12",
    highlights: [
      "又兩個通道：元寶與 Raft——收發都做完了。三十三個候選裡現在二十七個可用。",
      "元寶走 protobuf over WebSocket：一條連線、簽章握手、每幀都回 ack，迴圈跑在 Host 裡、緊貼著傳送那一側，所以這套線格式只寫一次。",
      "Raft 是拉取式的：Host 每次拉一批有界收件匱，回答發現的訊息，投遞完成後才提交該批的游標。它的傳送是本倉庫唯一不走交付帳本的路徑，因為服務端沒有公開的 HTTP 傳送路由。",
      "修掉了一個能把整個視窗拖垮的啟動故障：主行程自己算目錄，不再依賴打包器的逐 chunk shim——分塊圖一變，那個 shim 可能悄悄不注入。",
    ],
  },
  {
    version: "2.3.1",
    date: "2026-11-10",
    highlights: [
      "又兩個通道：Mac 上的 iMessage 走 BlueBubbles，SimpleX 走你自己跑的守護程序——收發都做完了。",
      "BlueBubbles 就是 iMessage 用戶端一直在用的那座橋：伺服器跑在登入了「訊息」的 Mac 上，這台機器是它的用戶端。回覆會被識別成橋自己的回聲，不會被讀回來當成指令。",
      "SimpleX 是第一個收發都只走 WebSocket 的通道：身分歸守護程序所有，所以沒有公開位址，也沒有要存的憑證。",
      "設定頁規格文件的消息章節已經追上現實——25 個通道、共用接收器裡每個平台的簽章方案、以及那些條件式傳送（微信 48 小時、QQ 每月配額、WhatsApp 需對方先傳、Graph 一小時自續期）。",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-10",
    highlights: [
      "新增十個通道——飛書、企業微信應用、LINE、Twilio 簡訊、Google Chat、Microsoft Teams、WhatsApp Cloud、微信公眾號、QQ 機器人、Microsoft Graph——收發都做完了。",
      "這十個通道共用同一個回呼接收器：每個平台只提供驗簽與投影，於是重播視窗、持久化去重、請求體上限都只寫一遍。",
      "Microsoft Graph 的訂閱會自己續期：壽命一小時，在五分之四處續期，平台說沒了就重建。",
      "平台列表裡每個名字下的那句狀態現在是真的：能用的可以直接設定，不能用的寫明缺什麼。",
    ],
  },
  {
    version: "2.2.9",
    date: "2026-11-08",
    highlights: [
      "手機上點開對話，不會再在上面壓著一排對話列表——對話覆蓋列表，這才是更深一層該有的樣子。",
      "手機端的正文開始渲染 markdown：標題、列表、程式碼、引用都是排好的文字，不再是原始的井號和反引號。",
      "手機上每條對話都能重新命名或刪除，操作跑在電腦上（session/rename、session/delete），改完從電腦重新拉列表。",
    ],
  },
  {
    version: "2.2.8",
    date: "2026-11-08",
    highlights: [
      "手機開啟很長的對話時，現在只向電腦要最近 200 條，不再一次拉全部——HTTP 層終於把 query 參數轉發給操作了。",
    ],
  },
  {
    version: "2.2.7",
    date: "2026-11-08",
    highlights: [
      "配對的兩行回到一行：輸入框和權杖佔剩下寬度，按鈕固定在一行右端不再被擠下去；權杖過長時用省略號收尾，懸停看全文。",
    ],
  },
  {
    version: "2.2.6",
    date: "2026-11-08",
    highlights: [
      "可以在手機上開新對話了：進入一台電腦後，標題列右側有「新增」，對話建在那台電腦上，用它自己的預設模型。",
    ],
  },
  {
    version: "2.2.5",
    date: "2026-11-07",
    highlights: [
      "配對這兩塊改成上下排：設備名稱輸入框有了自己的邊框，一眼看得出它在哪裡；按鈕落在行末，「簽發權杖」不再被擠到逐字換行。",
      "配對 QR 碼縮到 132px——手機在旁邊掃得到，也不再佔掉周圍的位置。",
    ],
  },
  {
    version: "2.2.4",
    date: "2026-11-07",
    highlights: [
      "手機端可以自己更新了：設定裡會去發佈頁問最新版本，有更新的就下載並交給系統安裝程式，側載的包不用再手動重下。",
      "遠端存取那兩個按鈕的標籤不再豎排——控制欄被壓窄時，中文曾經逐字換行。",
    ],
  },
  {
    version: "2.2.3",
    date: "2026-11-07",
    highlights: [
      "一輪停下來等確認時，手機上也會出現審批卡：只畫那台電腦真正接受的決定，回答直接送回正在跑的那一輪。",
      "回答邊寫邊顯示，不再等整段落定才出現一塊——手機讀的是 host 的即時條目，不只是定稿後的紀錄。",
      "工具輸出只剩一行工具名；host 自己的系統訊息留在電腦上，不再混進對話正文。",
    ],
  },
  {
    version: "2.2.2",
    date: "2026-11-07",
    highlights: [
      "手機上的遠端存取頁改成三層：電腦、這台電腦的對話、一段對話。返回是回上一級，不是整個退出去。",
      "配對只要貼上電腦複製的那條連結——位址和權杖都在裡面；掃碼也一樣，掃到就連。想手動填位址和權杖，仍有一個開關。",
      "幾千個對話不再一次鋪開：先顯示開頭，邊打字邊篩選，往下滑再續。",
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-06",
    highlights: [
      "桌面端重新啟動後，遠端存取不會再自己關掉。設定裡開著的監聽會在啟動時恢復；網卡還沒起來時會一直重試，不會讓手機一直去敲一個沒人回應的埠。",
      "手機上的遠端存取頁重做了。一台電腦就是一張卡，點開能看到它自己的對話清單，點進某段對話能讀歷史、也能繼續說話。",
      "連不上電腦時不再印出埠號和毫秒數，直接告訴你該去檢查什麼。",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-11-06",
    highlights: [
      "外觀中心改成畫廊了：每個外觀直接顯示在它真正繪製的那塊表面上，選外觀時背後跑的是活的動態桌布，不是一張靜止圖。編輯、匯入、刪除都長在各自的卡片上，不用再記外觀叫什麼名字。",
      "動態桌布專案可以是 Scene，也可以是網頁，能直接當成外觀背景——從資料夾、從 ZIP、或者拖進視窗都行。沒有預覽畫面的專案會在匯入時自動擷取一張，所以每張卡片看到的都是它將來會畫出來的樣子。",
      "內建 5 張精選桌布，隨安裝包一起走，署名就放在它們旁邊。",
      "手機版切到背景不會再把長回答掐斷，排定的任務也準時啟動，不再晚幾分鐘。",
      "安卓首次啟動用三屏說清楚：通知、任務執行時不休眠、排程準點。每一屏都顯示系統目前的真實狀態，也都可以略過。",
      "「千凝」狐狸外觀已退役。",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-27",
    highlights: [
      "出網脫敏，預設關閉。開啟後，本該帶著 API 金鑰、連線字串或證件號離開本機的請求，到模型那裡變成型別化佔位符；手機號碼則變成另一個同格式的號碼——模型沒有可反應的東西，真實值在回覆被讀到之前就換回來。改寫失敗時請求直接失敗，而不是帶著原文送出去。",
      "開關下方的一行會顯示本機存了多少筆，並提供清空。清空立即生效、無法復原，也不會改寫已經顯示替代內容的舊訊息。",
    ],
  },

  {
    version: "2.0.0",
    date: "2026-10-26",
    highlights: [
      "訊息平台多了三條不是「又一個聊天轉接器」的入口。Signal 接入的是加密頻道，誰能在這段對話裡說話由產品自己判斷，而不是交給傳輸層。本機訊息端點用一個 token 就是全部身分，沒有聊天用戶端也能讓自動化開啟工作階段。共用的入站 webhook 給每個受支援的平台一個公開位址 `/webhooks/<platform>`，帶時間戳與投遞 id 簽章，並且在回合開始前就回 200——答案再慢也不會掉訊息。",
      "內嵌視覺化：agent 可以把一段有界的 HTML、SVG、JSON、CSV 或文字產物留在對話裡，渲染成卡片。預設關閉，預覽跑在沒有指令碼、也碰不到應用程式本身的沙箱裡。第二個開關才允許產物自帶的指令碼——仍然是不透明來源、仍然禁止網路——「儲存為視覺化」讓一條完成的回答直接成為產物，不必讓模型再寫一次。",
      "技能從「被廣告」變成「被送達」。目錄按群組呈現，每條描述壓進 120 字元預算；保守的詞法比對最多把一份正文隨首輪一起帶入。整組成員都依賴未設定的模型時，這一組完全不進清單；`pnpm skills:usage` 讀取本機載入次數，下一輪裁剪就有依據。",
      "只有 abort 被接受，回合才算中止。取消請求拋錯、逾時或被拒時，過去仍會把回合結算成「已停止」，而工作還在繼續；現在結算跟隨真正的答覆，請求失敗就以自己的錯誤碼結束。中止一個 runtime 並不認識的工作階段，也不會再把「什麼都沒做」報成成功。",
      "託管的網頁搜尋回到 1.4.0 核心。pi-ai 1.4.0 移除了 provider 的 server tool，runtime 用公開 hook 還原搜尋區塊、回放與轉接器綁定，而不是去補丁。同一次升級也修好了 Responses 串流在終止事件之後中斷，以及工作階段還原時跨模型思考被折疊的問題。",
      "一些小修正。結束確認歸應用程式自己管，現在從系統匣結束也會問。自訂的 OpenAI 相容端點不再收到它從未宣告支援的 `reasoning_effort`。",
    ],
  },
      {
        version: "1.0.0",
        date: "2026-10-19",
        highlights: [
        "九個訊息頻道現在真的連上了真實服務，而且是雙向的：Telegram、Slack、Discord、Mattermost、Matrix、IRC、Home Assistant、ntfy 和郵件，每一個都能把一輪回答發出去、把下一條訊息收回來，走的是產品自己實作的傳輸，而不是一個只懂摘要的 webhook。憑據從不進入儲存的紀錄 —— 它按自己的引用寫進宿主的金鑰庫，關掉一個頻道只會清掉它的設定，令牌還留在原處。頁面列出產品目錄涵蓋的全部三十三個平台；這個版本還跑不了的二十四個，會說明自己缺的是哪一類能力 —— 一條對外的長連線、一個公網回調位址、一輪輪詢或本機橋接、一種根本不是聊天頻道的傳輸，還是平台側的審核 —— 因為只說「暫不支援」而不說原因，是用戶沒法據以行動的事實。",
        "應用內建八十三項技能，此前只有三項；而且應用改為從資源目錄裡發現它們，不再依賴一份手工維護的清單，所以裝上的技能就是會被提供的技能。它們涵蓋的正是這個產品被真正用到的活 —— 別人交到你手上的文件、圖片與聲音、讀懂一台機器並找出它為什麼壞、以及維護一份不是你寫的產品 —— 每一項都帶有來源說明，並在 CI 裡檢查，而不是沒有出處的轉載文字。",
        "遠端會話現在和本機的一樣完整。它的終端經由中繼承載，工作區在真正持有檔案的那台主機上解析，連線斷開後會自己回來：正在看的會話與終端按每條串流自己持有的游標重新訂閱，而不是重放一份桌面端從來沒有過的積壓。桌面端的工具也會被中繼進遠端會話，並帶一條刻意的拒絕：需要工作區或檔案系統的外掛工具會被拒絕，因為兩台機器並不共享同一個檔案系統，拒絕的理由會回到客戶端而不是被吞掉。一個工具失敗就是一個工具失敗，永遠不會變成一輪會話失敗。",
        "誰可以操作一個會話，現在是宿主強制執行的事實，而不是調用方可以自稱的角色。會話帶有歸屬者，凡是針對會話的操作，都在所有調用方共用的那條路徑上被裁決一次：主體持有 owner 角色，或者本身就是歸屬者，才被放行；沒有紀錄歸屬者的會話透過 owner 角色抵達，於是所有既有會話的行為和從前完全一致。順帶複現並堵上了兩個真實的漏洞：turn 與審批操作此前從一份記憶體索引裡解析會話，而那份索引會為任何 id 憑空造出狀態；終端的重新附著此前按調用方點名的會話授權，而不是按終端自己所屬的會話。遠端協議沒有新增任何操作、參數或錯誤碼，仍然存在的兩處殘餘被寫進紀錄、標為已接受，而不是被說成已經關閉。",
        "設定不再把同一台機器描述兩遍。連線與遠端主機本來就是同一件事的兩層 —— 代理可以在哪裡幹活，以及我們的宿主執行時是否正在那台機器上跑 —— 所以現在每台機器一張卡片：一套新增流程、一次刪除並說明刪掉了什麼、以及列上即時顯示連線狀態。雲同步從導覽裡拿掉了，但沒有被刪除。訊息平台是它自己的主題，報告三件因為三種不同原因才會失敗的事 —— 是否啟用、是否仍然缺少設定、網關是否在執行 —— 每一項都來自儲存狀態，而不是從另外兩項推出來，這才讓一個頻道不會因為隔孫頻道的迴圈恰好活著而顯得健康。",
        ],
      },
      {
        version: "0.20.0",
        date: "2026-10-10",
        highlights: [
        "媒體庫的條目現在會記下這次算圖是哪一家服務商產出的，而不只是模型名稱。同一個模型名稱可能由不只一家提供，因此一條只寫「gpt-image-1」的紀錄，沒辦法告訴你眼前這張圖出自哪份訂閱，想重跑一次只能靠猜。服務商在算圖被接受的那一刻就記下來 —— 那也正是它真正被確定的時刻：被拒絕或失敗的請求不記服務商，因為那時根本還沒解析出任何一家。舊條目原樣不動，依舊只顯示模型名稱，與從前完全一致。",
        "圖片條目改用算圖的小副本開頭，不再去解碼整張原圖。在算圖落地那一刻就把副本寫好，歷史列表才是廉價的：每一列載入的是一張 64 像素的小圖，而不是好幾 MB 的原件，開啟媒體庫也不再等於把每張算圖按原尺寸解一遍。副本由寫出算圖的同一個行程寫入、落在庫裡算圖檔的旁邊、隨算圖一起被移除，而且純屬裝飾 —— 沒有副本的條目直接回退到算圖本身。",
        "片段條目現在也有圖了，取自片段自己。剛跑完的片段先前完全沒有封面，因為沒有任何一處把封面寫到磁碟上 —— 儘管應用明明能解碼它來播放。現在算圖結束時就把那一格取下來，保存在庫裡片段的旁邊，於是翻歷史時不用開啟任何一條，就能認出哪個片段是哪個。沒有取到格的片段保持它一貫的樸素列 —— 沒有破圖，也沒有佔位符。",
        ],
      },
      {
        version: "0.19.0",
        date: "2026-10-09",
        highlights: [
        "對話提示詞可以只儲存一次，然後在任何對話裡重複使用。每開一個新對話都要重打同一段人格設定，這個摩擦就是它存在的理由：提示詞編輯器現在帶一個已儲存提示詞架，把正在編輯的文字命名存下，之後從架上挑一條填回編輯器——當前對話或新對話都行。這個架子刻意不是第二個人格作用域：它把來源文字存在宿主既有的鍵值儲存裡，套用一條只會填入對話框的草稿，再由你把它儲存為那條對話自己的提示詞，絕不會自動作用於任何對話。",
        "全新安裝跟隨系統主題，不再在亮色桌面上以深色開啟。沒存過偏好時，外殼本來就會跟隨作業系統，但宿主的預設設定物件把 “dark” 遞了進去，回退分支因此永不生效，深色才是新安裝實際聽從的值。現在預設值要的是 “system”，首幀也改為讀取系統自身的偏好，而不是硬塗深色，所以亮色桌面不會再在什麼都還沒存之前閃一下深色底板。深色仍是外殼設計所依據的主調色盤；已經存過主題的安裝不受影響——這正是「預設值」的意思。",
        "媒體庫可以管理了，算圖失敗也會說明原因。每條歷史列都有自己的移除控制項，清單標頭有清空與開啟資料夾，以及目前項目數與該上限；每次移除都要二次確認，並且進入作業系統的資源回收筒，而不是刪掉你付過費的東西。失敗或取消的執行會記下錯誤碼並以句子呈現，而不是留一行空白；圖片列以其首個成功結果的 32px 縮圖開頭；一列也不會再把預覽指向一個從未寫出的檔案。",
        "撰寫草稿在切換頁面和重啟之後都還在。提示詞和參數是你的勞動，因為切一次頁面就要把同一場算圖再描述一遍，是應用程式主動選擇接受的損失；現在這份狀態與其他純介面狀態一起放在本機儲存裡，被封鎖或損壞的記錄等同於沒有草稿，而不會讓頁面打不開；兩種能力各自保留草稿，所以切換分頁不會把一邊的提示詞帶到另一邊。",
        "算圖完成的影片就在產生它的頁面裡播放。介面讀不了檔案路徑，所以媒體庫透過一套受限的資源協定提供給它：只有相對於庫根的路徑能越過邊界，每個請求都按段解析、在拼接前就拒絕 `.` 與 `..`，找到檔案後還會再核一次真實路徑，因此庫內埋下的連結無法把請求指回庫外；並且回應位元組範圍，拖曳進度可用。面板與外掛資源各自保留原有協定。",
        ],
      },
      {
        version: "0.18.1",
        date: "2026-10-08",
        highlights: [
        "媒體工作台頁面被拆成頁面本體與它組合的各個子視圖，從而落回倉庫的模組體量預算之內。外觀與行為沒有任何改變。",
        "生影片與媒體工作台兩份規格補上了中文鏡像，並列入規格索引，文件檢查重新變綠。",
        "這是 0.18.0 之上的補丁版：上一版帶著一個失敗的文件檢查和一頁超預算的檔案出門。安裝包從本版開始產出。",
        ],
      },
      {
        version: "0.18.0",
        date: "2026-10-08",
        highlights: [
          "媒體工作台一件事做完：不用先開對話，直接選模型、一次最多四條，按下就跑。",
          "解析度有「智慧」檔，選中時請求裡根本不帶尺寸，服務商無法按更大的檔位計費；比例與解析度各自獨立，都能回落到服務商自己的預設值。",
          "每次跑完的渲染都存進應用媒體庫，重啟後歷史還在，素材歸你自己：在結果裡直接預覽、「另存新檔…」，或是在資料夾中顯示。",
          "本機的 OpenAI 相容服務會被標為「本機」，其模型在生圖和生影片裡都提供；影片支援首幀與尾幀、一次最多四條、最長 15 秒、最高 4K。",
        ],
      },
      {
        version: "0.17.3",
        date: "2026-10-07",
        highlights: [
          "訊息框能召喚的每種指令都有標註，不再只有技能。輸入 `/compact`、外掛指令或擴充指令時，草稿裡是普通文字，對話記錄裡是沒有標註的 chip，於是代理明明會執行的指令，看起來和你自己寫的句子一模一樣。現在草稿標記、對話記錄 chip 和 `/` 選單列都顯示同樣的三部分——在地化的類型徽標、指令標題、確切的 `/name`——而且每種類型有自己的著色，應用指令、外掛指令、擴充指令、技能、範本一眼就能分辨。三個介面共用同一張標籤表，同一條指令不可能有兩種標註。",
          "內建技能改用我們自己的名字：`pi-desktop/imagegen` 與 `pi-desktop/plugin-development` 現在是 `qianning/imagegen` 與 `qianning/plugin-development`。技能的 id 同時是指令名，還會寫進你已經送出的記錄，因此新舊 id 都能解析：目錄只列出現在的名字，舊 id 保留為查找別名——改名之前送出的那一輪，標註依然是對的。",
          "第一方指令按介面語言命名，而不是主機送來的英文：`/new`、`/compact`、`/agent-mode`、`/plan-mode`、`/goal-mode` 顯示在地化標題，分類顯示為在地化的 `工作階段` / `Session`。只重複指令名的標題只列印一次；展開後的範本本文，其文字是提示詞而不是指令名，保持原有的普通可換行 chip。",
        ],
      },
      {
        version: "0.17.2",
        date: "2026-10-07",
        highlights: [
          "寫在句子中間呼叫的技能也算技能。`继续/qn-novel-write`——斜線前面沒有空格——看起來就是普通文字，指令選單不彈，整句還會當普通文字送出；選單、草稿與送出解析各自判斷什麼叫指令。現在三處統一為同一條規則：草稿裡任意位置的斜線都算指令，中文與全形標點結束它前面的詞，網址（`https://…`）、磁碟路徑與 `@path` 仍是普通文字，較長的技能名稱優先於較短的前綴。被呼叫的技能在草稿裡繪製成自己的權杖——在地化標籤、技能名稱、原樣的 `/名稱`——送出後在對話記錄裡同樣標註。",
          "結束應用程式，以及關閉視窗時的那句詢問，都不再彈出與產品毫無關係的原生訊息方塊。兩個問題都改為詢問目前視窗，並用產品自己的對話方塊繪製——圓角卡片、品牌色確認按鈕、預設停在取消——原生對話方塊只在沒有可見視窗能作答時作為後備：沒有視窗、內容已銷毀、自動化探針、視窗隱藏或最小化、送出失敗，或者沉默二十秒；此時應用程式內的卡片會被撤掉，避免已經被接管的提問還能被空點一下。只有主視窗能為某個請求作答，過期回應無法結束應用程式。",
          "只委派了序列工作中一個步驟的會話，不再把自己停住。等待本來就不阻塞，是行為像在阻塞：它一直停到子代理回報為止，於是長時間執行的子代理看起來像會話卡死。委派規則現在要求它繼續推進請求的其餘部分，只在下一步確實依賴那份回報時才等待，並透過工作清單查看子代理狀態，而不是阻塞等待。",
        ],
      },
      {
        version: "0.17.1",
        date: "2026-10-06",
        highlights: [
          "在 Windows 上，開發執行現在使用自己的應用程式識別碼，而不再使用安裝版的識別碼，原始碼檢出再也不會取代已安裝 `QianNing Agent` 的工作列按鈕與圖示。",
          "本次為維護版本：工作區測試執行器會跑完每個套件的測試並回報所有失敗，而不是在第一個失敗就停下；行程生命週期與串流檢查點兩組測試改為等待真實狀態，不再依賴固定時間預算，因此機器繁忙時也不會回報並不存在的失敗。",
        ],
      },
      {
        version: "0.17.0",
        date: "2026-10-06",
        highlights: [
          "產品名在**任何語言、任何地區**都是 `QianNing Agent`。**千凝**是開發者本人（筆名 `QianNing`），同時也是兩個**保持原名**的功能：桌面寵物`千凝狐`與內建主題`千凝主題`。",
          "內建提示詞現在把智慧體描述為跑在**你自己的電腦上**的通用智慧體——讀寫檔案、執行指令、抓取網頁、處理文件與資料——而不只是寫程式的工具，更不是活在別的軟體裡的附屬功能。",
          "內建提示詞新增置頂的 `## Scope` 段，智慧體不再把自身能力範圍收窄到寫程式；`## Following the codebase` 只在任務**確實涉及程式碼庫**時適用。",
          "`## Verification` 要求真驗證——跑一遍、開啟你寫的檔案、把結果讀回來——而不是把建置或測試當作唯一可接受的證明。",
          "README 與中文文件統一使用 `QianNing Agent` 作為產品名；內建提示詞的段落清單也從六段更正為七段。",
        ],
      },
      {
        version: "0.16.4",
        date: "2026-10-05",
        highlights: [
          "內建系統提示詞按職責重寫為六段——協作約定、語氣與格式、遵循程式碼庫、工具使用、安全、驗證——不再是一整塊平鋪的規則：回答先給結論，程式碼引用寫成可點擊的 `path/to/file.ts:42`，並被要求用真實指令驗證，而不是從 diff 上推斷成功。",
          "每個工作階段都會帶上產品身分，無論跑的是內建人格還是自訂人格：寫中文時一律用「千凝」，絕不音譯；程式碼、識別字、註解與提交訊息保持英文。",
          "宿主自己的工具現在能到達模型：`Computer` 與 `Connection` 在每次提問前從宿主工具目錄鏡像過來，設定裡的開關下一句話就生效，不必重開工作階段；Plan 與 Goal 模式下這兩個工具保持唯讀。",
          "設定裡的連線卡片新增目標列，一鍵跳到「連線」頁；智慧體存取開關也改成了它真正控制的名字。",
          "Windows 上重新可以瀏覽專案根目錄：原先的判斷硬編碼了 `/` 分隔符，導致每個子目錄都被拒絕，現在改用平台自己的分隔符與大小寫規則。",
        ],
      },
      {
        version: "0.16.3",
        date: "2026-10-05",
        highlights: [
          "已儲存的 SSH 目的地終於有了像樣的編輯器：頁面恢復捲動、對話框不再透出底色，三種接取方式——系統 ssh 組態、私鑰檔案、已儲存的口令——並排可選。",
          "私鑰檔案透過原生對話框選取，編輯器裡只顯示檔名：完整路徑永不顯示在介面上，含金鑰內容的值在儲存前就會被拒絕。",
          "連線預設值已依宿主自身上限預填（逾時 60000 ms、輸出 256 KiB、串流 64 KiB），清空的輸入框回到預設值，儲存不再因此失敗。",
          "委派露出真容：Task 列即時顯示耗時並標示運行中的模型，輸入框上方逐列列出仍在工作的子智慧體——點任一行跳到它的卡片。",
          "父智慧體的回合結束而子智慧體仍在工作時，它們落地的報告會自動送達，父智慧體隨之自行恢復（resume-after-idle）。",
        ],
      },
    {
      version: "0.16.2",
      date: "2026-10-05",
      highlights: [
        "新增儲存的 SSH 目的地：把應用指向一台主機，在向它送出任何內容之前先看清它的主機金鑰，再讓智慧體在上面執行指令——智慧體永遠不能建立或放寬一條連線，它執行的每道指令都會寫進稽核記錄。",
        "桌面控制預設關閉：在你到設定裡開啟之前，讀取畫面與移動指標都無法使用；平台拒絕時，每一項都會回報各自的錯誤碼。",
        "用量檢視按專案、按日曆期間、按預期後續支出讀你的花費，而且可以在同一個面板裡為某個月設定上限。",
        "透過 MCP 安裝的工具現在執行前會要求核准，和 shell、檔案工具一樣。",
        "在聊天記錄裡，串流回覆在繪製時不再推動版面；重送或編輯過的提示會與畫面上既有的那則合併，而不是出現兩次；同一工作階段的副本會收合成一筆。",
      ],
    },
  {
    version: "0.15.18",
    date: "2026-10-04",
    highlights: [
      "從按鈕開啟的選單與選擇器，現在會從那個按鈕長出來——設定類選單、專案與外掛選單，以及輸入框的模型與推理選擇器，都會從最靠近開啟它們的那個控制項的角落縮放出現，無論它在螢幕的哪個位置。",
      "觸控輕點不再把懸停高亮留在原地；緊湊控制項按下時會微微下沉，放開時再緩回。",
      "如果你的系統要求減少動效，應用程式現在會在所有地方遵守它：最後幾條循環動畫——吉祥物光暈、錄音指示點與轉圈、警告閃爍、重載轉圈、以及忙碌開關——都會停住，而不是每一畫格都在重繪。",
      "首次執行清單的每一步完成時，勾會帶著一小圈光暈落定；清單全部完成後是淡出離開，而不是憑空消失。",
      "深色主題下，輸入框的模式標籤片不再比旁邊的圖示按鈕暗一階。",
    ],
  },
  {
    version: "0.15.17",
    date: "2026-10-04",
    highlights: [
      "淺色主題下，停用的傳送鍵終於看得出來是停用的 —— 先前它和啟用狀態一模一樣，無法判斷這則訊息能不能送出去。",
      "輸入框在你打字時會抬起並加深陰影，淺色與深色主題都生效；先前這個聚焦狀態從未真正作用到介面上。",
      "輸入框的模式膠囊與工具列圖示在游標移入時會提亮，兩套主題都生效，不再停在靜止態的墨色。",
      "使用統計圖表改為每條序列一種顏色，圖例帶上各自的期內總量與佔比，輸入、輸出、快取一眼可分，不再靠線寬區分。",
    ],
  },
  {
    version: "0.15.16",
    date: "2026-10-03",
    highlights: [
      "使用統計的「當天」改為按小時顯示，不再是一個孤零零的點：依活躍時段畫出的曲線、Y 軸數值、峰值標註，以及跟隨指標的讀數條，並給出對應時段的精確用量。",
      "某個時段只有一個桶可畫時，改為顯示該時段的構成而不是空畫框裡的一點 —— 輸入、輸出、快取建立、快取命中，各自給出數值與佔比。",
      "當回覆因為模型輸出上限被推理佔滿而中斷時，現在會明確說明並指向該上限，而不是建議你重試一個不會改變結果的請求。",
    ],
  },

  {
    version: "0.15.15",
    date: "2026-10-03",
    highlights: [
      "macOS 版的「檢查更新」恢復可用：發佈包現在會附上 electron-updater 在每台 Mac 上都會請求的那一份 `latest-mac.yml`，先前的版本漏掉了它。",
      "仍停留在 0.15.14 的 Mac 需要手動安裝一次本版本；之後更新會像 Windows 與 Linux 一樣在應用程式內完成。",
      "設定裡關於更新的那句提示現在只在開發版本顯示，並說明是「沒有可檢查的更新來源」，不再讓人以為正式版關掉了更新。",
    ],
  },

  {
    "version": "0.15.14",
    "date": "2026-10-03",
    "highlights": [
      "安裝版的「軟體更新」恢復可用：應用程式會在背景檢查本倉庫的 GitHub Releases，下載新版本，並在重新啟動後完成安裝。",
      "免安裝版、ZIP 與 deb 安裝仍只提醒並開啟發佈頁；設定裡的「更新方式」可在自動下載安裝與僅手動檢查之間選擇。",
    ],
  },

  {
    version: "0.15.13",
    date: "2026-10-03",
    highlights: [
      "「測試連線」現在會探測真實對話所用的那條路由，模型清單能拉、但對話請求被拒的服務商不會再測出綠燈。",
      "服務商前面的 CDN/WAF 用自己的攔截頁回應請求時，現在會回報「被邊緣攔截」，不再把責任推給你的 API 金鑰。",
    ],
  },

  {
    version: "0.15.12",
    date: "2026-10-02",
    highlights: [
      "失敗或被中止的那一輪，已經串流出的正文、推理與工具步驟都會保留下來，不會收合看似空白，標題也會標成「已中斷」。",
      "重試狀態在退避期間會顯示還要等多久，等待結束後改為「正在重試」，不再一直停在「將在 0 秒後重試」。",
    ],
  },

  {
    version: "0.15.11",
    date: "2026-10-02",
    highlights: [
      "自己訊息裡的連結現在可以選取和複製了。",
      "視窗最小可縮到 800×560，並始終被限制在螢幕可用範圍內，高縮放比例下也不會超出螢幕。",
      "聊天記錄裡的檔案路徑現在會完整顯示，Read/Write/Edit 找不到目標檔案時會給出清晰的「檔案不存在」提示。",
    ],
  },

  {
    version: "0.15.10",
    date: "2026-09-28",
    highlights: [
      "外掛市集改為隨機順序顯示，不再按名稱排序。",
      "輸入框的模型選擇改為雙欄瀏覽：收藏置頂、最近使用、能力篩選與跨服務商搜尋。",
      "可以把任意草稿存成常用指令，之後在輸入框上方一鍵填入，還能匯出/匯入整套常用指令與他人分享。",
      "可以把一長段對話總結後新開對話續聊——總結會預填到新對話輸入框供你過目，專案內對話的總結也會留在該專案裡。",
    ],
  },

  {
    version: "0.15.9",
    date: "2026-09-27",
    highlights: [
      "Remove obsolete first-launch helper files from macOS DMG and ZIP packages.",
    ],
  },

  {
    version: "0.15.6",
    date: "2026-09-23",
    highlights: [
      "在原有 DeepSeek、xAI 和 OpenAI 服務中直接啟用原生搜尋，無須切換入口或改寫連線設定。",
      "支援 OpenAI 與 ChatGPT/Codex 模型目錄中的 GPT-6 Astra、Sol 與 Luna。",
    ],
  },

  {
    version: "0.15.5",
    date: "2026-09-23",
    highlights: [
      "支援 OpenAI 與 ChatGPT/Codex 模型目錄中的 GPT-6 Astra、Sol 與 Luna。",
    ],
  },

  {
    version: "0.15.2",
    date: "2026-09-21",
    highlights: [
      "支援聊天生圖與圖片編輯，可設定唯一生圖模型，並透過內建 imagegen 技能批次生成。",
      "讓工具活動跟隨對話寬度排列，並妥善收納過長的活動名稱。",
      "切換工作階段後，即使貼上操作稍後完成，檔案附件也會保留。",
      "編輯提供商時保留已選的預設模型；模型被移除後安全回退。",
      "優化巢狀思考和工具活動的展開收合，更易閱讀、導覽和恢復。",
      "改進 Composer 版面、推理強度控制和工作區主題一致性。",
      "設定裡新增可選的無盡重試：網路或暫時性服務故障會持續重試到成功。",
    ],
  },

  {
    version: "0.15.1",
    date: "2026-09-19",
    highlights: [
      "在設定裡透過 SSH 配對和管理遠端主機，支援密碼登入、安裝和啟動時重連。",
      "在 AI 設定卡片裡設定提示詞增強：模板、模型和推理強度。",
      "拖曳已選模型即可排序，並新增「省略思考」檔位，不再向供應商覆寫思考層級。",
      "可調整或摺疊側邊欄，雙擊分隔條即可恢復預設側邊欄或面板寬度。",
      "專案改為分組封存加檢查器管理，匯入頁依類型拆成獨立工作台。",
      "可掃描並批次匯入其他 Agent 工具裡的 Skills 和 MCP 伺服器。",
      "macOS 選單列額外項改用原生狀態項，並提供有上限的托盤工作階段捷徑。",
      "官方 macOS 建置改為簽名、公證，並支援應用程式內更新。",
      "已簽名的 macOS DMG 改為雙圖示拖入 Applications 安裝，未簽名開啟說明只保留在 ZIP 裡。",
      "僅在主動開啟時顯示 Review 面板，開啟工作階段時落在最新一輪。",
      "卡住的傳送佇列可自動恢復，並忽略偽造來源的轉向訊息。",
    ],
  },

  {
    version: "0.15.0",
    date: "2026-09-17",
    highlights: [
      "排隊訊息支援調整順序、編輯、鎖定，以及提升為下一則立即傳送。",
      "建立專案時可直接複製 Git 儲存庫。",
      "可在對話欄內拖曳正文寬度。",
      "技能市場安裝失敗會顯示原因並支援重試，而不再是失效按鈕。",
      "外掛宣告的提供商顯示為原生列，可填寫 API 金鑰，並支援受信任的自訂 Agent。",
      "外掛可申請即時連線、全域快速鍵和能力權限，並支援帶備份的官方渠道安裝。",
      "外掛可註冊主題變數、主題資源，以及透明浮動小工具。",
      "刪除專案時一併刪除其擁有的工作階段，並需二次點選確認。",
      "子智慧體支援依序回退的模型清單，已結束的可在同一 Task 卡片上繼續，並可在設定中開關內建子智慧體。",
      "工具列中的檔案引用會開啟對應檢視，展開詳情時保持閱讀位置；Plan 審批懸停使用不透明底板。",
    ],
  },

  {
    version: "0.14.9",
    date: "2026-09-17",
    highlights: [
      "排隊訊息支援調整順序、編輯、鎖定，以及提升為下一則立即傳送。",
      "建立專案時可直接複製 Git 儲存庫。",
      "可在對話欄內拖曳正文寬度。",
      "技能市場安裝失敗會顯示原因並支援重試，而不再是失效按鈕。",
      "外掛宣告的提供商顯示為原生列，可填寫 API 金鑰，並支援受信任的自訂 Agent。",
      "外掛可申請即時連線、全域快速鍵和能力權限，並支援帶備份的官方渠道安裝。",
      "外掛可註冊主題變數、主題資源，以及透明浮動小工具。",
      "刪除專案時一併刪除其擁有的工作階段，並需二次點選確認。",
      "子智慧體支援依序回退的模型清單，並可在設定中開關隨應用程式提供的內建子智慧體。",
      "工具列中的檔案引用會開啟對應檢視，展開詳情時保持閱讀位置；Plan 審批懸停使用不透明底板。",
    ],
  },


  {
    version: "0.14.8",
    date: "2026-09-14",
    highlights: [
      "在 MCP 市場中瀏覽並安裝官方登錄檔和自訂來源的 MCP 伺服器。",
      "在 Skill 市場中從精選來源和 GitHub 瀏覽並安裝技能，安裝走公開 HTTPS 並受大小限制。",
      "將檔案檢視作為內建 File Manager 外掛隨應用程式發佈，內建外掛也可繼續接收市場更新。",
      "新增工作面板預覽模式，將對話欄最小寬度提升到 450px，三欄版面優先保證主對話區。",
      "發現獨立工作階段、傳送宿主所有的協作訊息，並開啟協作連結。",
      "子智慧體可繼承父級工具，設定中列出隨應用程式提供的內建子智慧體，新增 UI 設計師內建，並在建立過程顯示獨立狀態。",
      "用 Alt+Enter 在進行中的回合追加引導，貼上的文字檔可在輸入框中展開編輯。",
      "重新設計專案建立：支援多資料夾工作區、專案級記憶和視覺化記憶編輯。",
      "從匯入的 pi 擴充功能安裝其宣告的相依套件和技能，安裝過程由宿主安全邊界約束。",
      "為模型上下文視窗和最大輸出提供預設晶片，在工具晶片上顯示 Read 行範圍，壓縮失敗後仍可復原上下文。",
    ],
  },
  {
    version: "0.14.6",
    date: "2026-09-10",
    highlights: [
      "當安裝的版本比本機資料更舊，或在 Apple Silicon 上執行 Intel 版本時給出明確提示，而不是靜默失敗。",
      "新增本機 MCP 桌面控制平面，經審核的外掛只有在原生確認後才能控制桌面。",
      "新增子智慧體預設範本、按服務商限定的模型選擇器，並在委派卡片上顯示實際思考級別。",
      "可為已設定模型設定別名並複製模型 ID，模型自身的介面協定優先於服務商層級設定。",
      "Edit 工具改為按行錨定的操作，取代文字比對，並提供針對具體錯誤的恢復指引。",
      "服務商請求最多重試十次並顯示倒數，自主模式下僅有進展的回合也能繼續恢復。",
      "重新設計 macOS 安裝器，新增 Windows 可攜版和 Linux RPM 套件，恢復 GNOME 系統匣與 Dock 圖示。",
      "可從側邊欄複製會話 ID 或開啟會話資料夾，僅圖示的操作均有本地化提示。",
      "活動列顯示即時程序狀態與安靜間隔，新增固定在視口的工作面板切換按鈕。",
      "強制執行工作區忽略規則，解析懸空符號連結，並在每次重新導向時重新檢查外掛網路出口。",
      "遵循代理略過規則，保留貼上的私用區字形，檔案預覽不再阻塞輸入區。",
    ],
  },
  {
    version: "0.14.5",
    date: "2026-09-09",
    highlights: [
      "為每個 macOS DMG 和 ZIP 標註原生 arm64 或 x64 架構。",
    ],
  },
  {
    version: "0.14.4",
    date: "2026-09-09",
    highlights: [
      "為外掛新增有上限的大型檔案範圍讀取，以及繫結真實拖放手勢的檔案授權。",
      "將 macOS 簽署與公證改為明確的選用流程，並為可信的未簽署版本提供開啟指引。",
    ],
  },
  {
    version: "0.14.3",
    date: "2026-09-09",
    highlights: [
      "為 Intel macOS 發布下載加入明確後綴，方便區分安裝包架構。",
    ],
  },
  {
    version: "0.14.2",
    date: "2026-09-08",
    highlights: [
      "新增上下文用量檢查器，跟隨目前模型顯示上下文視窗和壓縮提示。",
      "改進服務商和模型設定，支援可搜尋選擇、批次操作，並提供更清晰的擷取錯誤提示。",
      "支援自動總結會話標題，並可重新命名專案；專案名稱會在重新啟動後保留。",
      "最佳化子智慧體側邊面板，顯示即時狀態、精簡任務氣泡和模型資訊，並支援跳轉到最新輸出。",
      "為互動式提問和核准提供原生通知，同時不再將一般完成訊息放入通知收件匣。",
      "新增韓語介面，並改進本地化設定、剪貼簿歷史和安全連結處理。",
    ],
  },
  {
    version: "0.14.1",
    date: "2026-09-08",
    highlights: [
      "未設定委派模型時，讓子智慧體繼承主 Agent 目前使用的模型。",
      "避免主 Agent 回傳目前模型 ID 時，被誤判為不可用的委派模型。",
    ],
  },
  {
    version: "0.14.0",
    date: "2026-09-08",
    highlights: [
      "支援按服務商設定對外 HTTP 代理，驗證代理設定，並明確處理不支援的 SOCKS4 憑據。",
      "可從 CC Switch 和本機智慧體儲存匯入服務商設定與模型設定。",
      "支援自訂服務商請求標頭和 User-Agent，新增 MiniMax 預設，並改進模型擷取錯誤提示。",
      "透過統一檔案選擇器新增附件，複製到會話暫存目錄，並支援行內圖片。",
      "新增繁體中文、德語、西班牙語和法語介面，並支援搜尋外觀與服務商設定。",
      "統一調整閱讀字號、文字和圖示大小，並在委派卡片中顯示所選子智慧體模型。",
    ],
  },
  {
    version: "0.13.11",
    date: "2026-09-07",
    highlights: [
      "外掛可列出模型、讀取當前會話，並請求宿主代發補全，不會拿到憑據。",
    ],
  },
  {
    version: "0.13.10",
    date: "2026-09-07",
    highlights: [
      "退出前彈出確認對話方塊（快捷鍵、托盤或選單退出），防止意外丟失資料。",
    ],
  },
  {
    version: "0.13.9",
    date: "2026-09-06",
    highlights: [
      "版本號更新，用於釋出基礎設施。",
    ],
  },
  {
    version: "0.13.8",
    date: "2026-09-06",
    highlights: [
      "可搜尋並預覽專案檔案（含圖片），在獨立檢視頁用預設應用開啟。",
      "工作面板瀏覽器改為隨應用打包的外掛，隔離方式與其他外掛檢視相同。",
      "用 Enter 接受的 @ 檔案晶片會保留，規劃進行中模式晶片會脈衝提示。",
      "聊天、外掛和預覽只打開 http(s) 與 mailto 連結。",
    ],
  },
  {
    version: "0.13.7",
    date: "2026-09-06",
    highlights: [
      "重啟後保留已完成的 AI 回覆，不再只顯示使用者訊息。",
      "後臺子智慧體一直執行到你或父智慧體停止它們。",
      "智慧體可將 Bash 超時設為最長六小時，長時間任務不會在 60 秒被殺掉。",
    ],
  },
  {
    version: "0.13.6",
    date: "2026-09-06",
    highlights: [
      "貼上檔案後的使用者訊息按內容寬度顯示，不再被撐滿整列。",
    ],
  },
  {
    version: "0.13.5",
    date: "2026-09-06",
    highlights: [
      "移除 A2A 代理和對等對話工具。",
      "修復 A2A 移除後智慧體執行時測試失敗的問題。",
    ],
  },
  {
    version: "0.13.4",
    date: "2026-09-05",
    highlights: [
      "設定 → 常規新增土耳其語，語言改為可搜尋選擇器。",
      "主題改為與語言相同的可搜尋選擇器，外掛主題也在同一列表中。",
      "新增服務商時服務列表改為平鋪可搜尋，並加入小米、智譜和 Z.AI。",
      "設定 → 資訊可提交問題反饋，並自動帶上當前版本和作業系統。",
      "流式轉錄合併時保持對話回合的時間順序。",
    ],
  },
  {
    version: "0.13.3",
    date: "2026-09-05",
    highlights: [
      "新建任務會立刻顯示空會話，不再在宿主讀寫期間繼續展示上一條轉錄。",
      "讀檔案填滿視窗時視為完整而非截斷，截斷標記只用於真正被裁切的結果。",
      "切換重新生成的版本時保留之後的對話回合，不再用過期歸檔覆蓋後續內容。",
    ],
  },
  {
    version: "0.13.2",
    date: "2026-09-05",
    highlights: [
      "輸入框重新掛載或視窗隱藏後再開啟時，未傳送的草稿和附件晶片仍會保留。",
      "新會話使用模型繫結的預設思考級別，而不再總是選最強檔。",
      "展開的子智慧體執行會跟隨最新輸出，上翻後可點回到最新。",
      "在回合進行中固定思考級別時，思考選單仍保持可用。",
      "窄視窗下新增服務商的輸入框能完整顯示並保持焦點可見。",
      "macOS 啟動閃屏與側邊欄使用同一套毛玻璃，避免先閃出不透明面板。",
    ],
  },
  {
    version: "0.13.1",
    date: "2026-09-05",
    highlights: [
      "在輸入行插入原子附件晶片，並將預設輸入高度設為三行。",
      "對流式回覆做檢查點，退出、sidecar 斷開或點停止時仍保留已生成內容，且不會重寫轉錄。",
      "成功完成的任務不再進入通知收件箱。",
      "去掉介面中的內聯邊框與分隔線，捲軸僅在懸停或滾動時顯示。",
      "首頁空狀態使用淺色與深色主題的 GIF 吉祥物。",
    ],
  },
  {
    version: "0.13.0",
    date: "2026-09-04",
    highlights: [
      "側邊欄會話行新增懸浮卡片，顯示所屬空間、分支和更新時間。",
      "macOS 側邊欄切換到視窗下方材質，增強毛玻璃深度。",
      "移除 macOS 側邊欄的底部分隔線，呈現無邊框玻璃效果。",
      "首頁空狀態按淺色/深色主題播放八幀揮手吉祥物動畫。",
      "修復側邊欄首次渲染時因變數前向引用導致的崩潰。",
    ],
  },
  {
    version: "0.12.4",
    date: "2026-09-04",
    highlights: [
      "將右側工作面板保留在應用視窗內部，讓 MainChat 像左側邊欄一樣重新分配空間。",
      "支援通過內部拖拽條或鍵盤調整工作面板寬度，同時保持視窗邊界不變。",
      "會話切換時去重分頁轉錄讀取，讓導航更流暢。",
      "為 macOS 增加原生側邊欄表面效果，不改變側邊欄佈局邏輯。",
    ],
  },
  {
    version: "0.12.3",
    date: "2026-09-03",
    highlights: [
      "根據當前選定模型釋出的上下文視窗顯示準確的上下文用量。",
      "在服務商設定、編輯器和執行時之間保持模型級上下文限制一致。",
      "切換模型和進行中的回合時，保持編輯器上下文提示穩定。",
    ],
  },
  {
    version: "0.12.2",
    date: "2026-09-03",
    highlights: [
      "修復使用者訊息行在宿主往返完成前出現的問題。",
      "傳送前清空草稿提示以防止內容殘留。",
      "長對話記錄在骨架遮罩下結算以獲得更流暢的渲染效果。",
    ],
  },
  {
    version: "0.12.1",
    date: "2026-09-03",
    highlights: [
      "儲存服務商設定並重啟應用後，仍可使用已啟用的子智慧體委派模型。",
      "重新開啟會話時繼續顯示正在生成的回覆。",
    ],
  },
  {
    version: "0.12.0",
    date: "2026-09-02",
    highlights: [
      "讓併發子智慧體通過 Agent2Agent（A2A）協議協作：以 Agent Card 發現正在執行的同伴，交換可持久化的任務與型別化訊息，並流式接收任務更新——取代原先的程序內同伴訊息。",
    ],
  },
  {
    version: "0.11.4",
    date: "2026-09-01",
    highlights: [
      "新增原生 macOS Intel DMG 與 ZIP 安裝包，並與 Apple Silicon 版本同時釋出。",
      "統一兩種原生架構的 macOS 更新源，應用內更新發現保持一致。",
    ],
  },
  {
    version: "0.11.3",
    date: "2026-08-31",
    highlights: [
      "為每個子智慧體從委派目錄中分配獨立模型，或讓它繼承父會話的選擇。",
      "讓併發子智慧體通過主題篩選的執行緒化同伴訊息互相通訊。",
      "執行結構化圓桌討論，多個子智慧體圍繞一個話題跨輪次辯論並總結結果。",
      "統一模型配置控制元件——委派核取方塊、自定義模型區塊和字型大小——跨面板保持一致。",
      "用更清晰的圖示提示替代委派提示文字。",
    ],
  },
  {
    version: "0.11.2",
    date: "2026-08-31",
    highlights: [
      "在最近的會話之間切換不再閃屏：每個會話保留自己的面板，回來時與離開時完全一致，滾動位置也保留。",
      "回到之前上翻過的會話會停在原來的位置，而首次開啟的會話仍然定位到最新一輪。",
      "新會話載入期間可以繼續閱讀當前會話，不再看到轉錄變暗。",
      "即使沒有改動文本，也能重試已編輯的提示。",
      "自動上下文壓縮後繼續處理當前任務，而不是讓智慧體撿起更早的請求。",
    ],
  },
  {
    version: "0.11.0",
    date: "2026-08-30",
    highlights: [
      "通過單一的自動發現表單配置服務商：優先向 AI 服務索取其自有模型列表，失敗時回退到內建目錄。",
      "在可搜尋的模型列表中選擇模型，直接檢視來自 models.dev 目錄的能力標籤與上下文長度。",
      "為每個模型繫結單獨覆蓋附件能力與預設思考級別，並且只顯示該模型實際公開的思考級別。",
      "單個子智慧體委派以獨立卡片呈現並展示生命週期行，展開的委派執行內部滾動而不再拉長轉錄。",
      "歷史仍在載入時也能訪問會話大綱，會話列表載入過程中顯示骨架屏而不是空列表。",
      "向輸入框貼上大段文本時自動轉存為會話檔案，同時保持輸入不觸發重排。",
      "跨顯示器拖拽視窗後保留放下的位置，macOS 目標頁面繼續保留標題欄區域。",
      "檔案與搜尋工具呼叫被拒、以及命令超時按毫秒給出時，不再白費一個回合。",
    ],
  },
  {
    version: "0.10.9",
    date: "2026-08-28",
    highlights: [
      "在設定中通過統一的能力工作臺管理技能、子智慧體與 MCP 服務，支援層級篩選、搜尋與二次確認刪除。",
      "讓能力工作臺與設定頂欄在淺色和深色主題下都清晰一致，工具欄與空狀態控制元件尺寸正確。",
      "長會話在滾動、切換會話與懸停縮圖時保持流暢，轉錄內容不再跳動。",
      "完整載入舊版本寫入的轉錄行，歷史會話不再顯示為空。",
      "重新生成或編輯重發時按所選訊息截斷轉錄，並確保分叉會話始終出現在側邊欄中。",
      "以任意響應判斷子智慧體是否存活，為每個內建子智慧體設定回合上限，等待超時報告為仍在執行而非失敗。",
      "服務商請求出現臨時失敗時，按 1/2/4/8 秒等待重試最多四次並共用同一回合預算，流式過程中報告真實的重試次數。",
    ],
  },
  {
    version: "0.10.8",
    date: "2026-08-26",
    highlights: [
      "讓無邊框視窗中的 Windows 原生控制元件與面板操作保持隔離。",
      "為臨時會話提供相互隔離的臨時工作區，避免檔案與專案工作混在一起。",
      "在命令啟動器中恢復提示增強功能，並使用更清晰的機器人模型圖示。",
      "側邊欄捲軸僅在懸停時顯示，同時在靜止時保持低調。",
    ],
  },
  {
    version: "0.10.7",
    date: "2026-08-25",
    highlights: [
      "讓輸入框的傳送和停止控制元件保持在同一穩定位置，確保草稿與執行中的回合始終對齊。",
      "通過命令啟動器繼續使用提示增強功能，不再顯示獨立的工具欄圖示。",
      "讓側邊欄捲軸在靜止時更低調，同時在導航時保持易於發現。",
    ],
  },
  {
    version: "0.10.6",
    date: "2026-08-25",
    highlights: [
      "根據輸入框中精確選中的模型顯示 Thinking 能力，即使新會話尚未建立也能立即生效。",
      "新會話會以所選推理模型釋出的最高強度開始。",
    ],
  },
  {
    version: "0.10.5",
    date: "2026-08-25",
    highlights: [
      "讓無邊框視窗中的 Windows 控制元件與面板操作保持隔離。",
      "可靠開啟 Windows 專案資料夾和檔案，包括帶擴充套件長度字首的路徑。",
      "編輯 CRLF 檔案時保持原有換行風格不變。",
    ],
  },
  {
    version: "0.10.4",
    date: "2026-08-25",
    highlights: [
      "對話模型選擇器只顯示已配置的供應商模型，發現不可用時仍保留已儲存的模型。",
      "為無邊框視窗控制區繪製不透明背景，避免頁面內容穿透原生控制元件區域。",
      "開啟工作面板時保持聊天寬度穩定，收起後恢復僅聊天視窗邊界。",
    ],
  },
  {
    version: "0.10.3",
    date: "2026-08-25",
    highlights: [
      "最佳化一次性提示增強功能，保留當前草稿和檔案引用。",
      "讓輸入框的傳送和停止操作始終與當前草稿及執行中的會話保持一致。",
      "跨 TaskWait 輪次和渲染器重新載入繼續保留後臺代理的關聯資訊。",
      "分支會話建立後立即保留其歷史記錄和對話內容。",
    ],
  },
  {
    version: "0.10.2",
    date: "2026-08-24",
    highlights: [
      "收起側邊欄時，讓聊天內容和輸入框保持舒適的居中寬度。",
      "準備大尺寸圖片附件時無需將整個檔案載入記憶體，重新載入歷史記錄時同樣適用。",
    ],
  },
  {
    version: "0.10.1",
    date: "2026-08-24",
    highlights: [
      "任務執行期間傳送的訊息會按順序排隊，不會丟失當前草稿。",
      "為後臺子代理增加空閒和總時長超時限制，並明確顯示代理超時狀態。",
      "長會話歷史改用分頁載入，向上滾動時按需獲取更早的訊息。",
    ],
  },
  {
    version: "0.10.0",
    date: "2026-08-21",
    highlights: [
      "支援為每個供應商配置多個模型，並在輸入框中直接切換。",
      "在重新設計的設定工作室中管理代理能力，作用域分組和選單更清晰。",
      "向外掛開放主機剪貼簿歷史能力。",
      "讓空會話持久保留，重啟後可以繼續顯示和複用。",
      "最佳化模型選擇選單：供應商層級更清晰，滾動時保持穩定。",
      "Read 工具始終返回檔案總行數，可靠地分頁讀取大檔案。",
      "更可靠地在流式恢復與重試中識別限流錯誤。",
      "從 Files 面板開啟檔案時，在檔案管理器中顯示選中的檔案。",
    ],
  },
  {
    version: "0.9.1",
    date: "2026-08-20",
    highlights: [
      "讓置頂專案在側邊欄中使用不同圖示，更容易識別。",
      "修復子代理完成後活動狀態仍卡在“執行中”的問題。",
      "讓外掛頁面和麵板的介面風格更貼合應用其餘部分。",
      "降低輸入框打字和傳送訊息時的延遲。",
      "讓長對話滾動更流暢，並避免切換會話時閃爍。",
      "恢復空白首頁的說明文字和底部對齊的輸入框佈局。",
    ],
  },
  {
    version: "0.9.0",
    date: "2026-08-20",
    highlights: [
      "在內建 Files 面板中瀏覽專案檔案，並使用作業系統預設應用開啟檔案。",
      "為工作面板新增隔離的外掛檢視，並展示外掛市場的來源資訊和撤回版本狀態。",
      "移除內建互動式終端；Bash 輸出仍保留在對話中，互動式 Shell 使用外部終端。",
      "原地重試供應商限流，不產生重複的助手訊息；重試額度耗盡後提供“繼續”操作。",
      "使用緊湊的上下文摘要，一眼檢視模型、工具、快取和壓縮使用情況。",
      "通過輸入框中的本地化斜槓命令提示，瞭解五個核心會話命令。",
      "統一首頁與會話輸入框的佈局，讓歡迎語和命令提示平滑輪換。",
    ],
  },
  {
    version: "0.8.1",
    date: "2026-08-19",
    highlights: [
      "支援登入多個供應商賬號，併為每個供應商選擇實際使用的賬號。",
      "根據模型能力決定是否支援圖片附件。",
      "在輸入框中直接選擇支援該功能的模型的推理強度。",
      "每個資料目錄只執行一個 QianNing Agent 例項，避免會話衝突。",
      "重新整理設定分組，簡化供應商賬號管理。",
      "讓內建子代理遵循父級對話的許可權模式。",
    ],
  },
  {
    version: "0.8.0",
    date: "2026-08-17",
    highlights: [
      "將子代理放到後臺委派，並在不阻塞對話的情況下等待結果。",
      "將並行子代理上限提升到 10，並按每個代理的許可權範圍執行委派任務。",
      "內建探索與修復子代理，覆蓋常見的後臺任務。",
      "首次關閉視窗時詢問是最小化到托盤還是退出，並記住該選擇。",
      "讓外掛面板跟隨應用的語言和顏色模式。",
      "在同一輪對話中重試中途遇到的限流錯誤，而不是直接中斷回覆。",
      "在 sidecar 中斷後恢復已批准的 Plan 執行。",
      "避免 sidecar 崩潰通知破壞已經關閉的視窗。",
    ],
  },
  {
    version: "0.7.0",
    date: "2026-08-15",
    highlights: [
      "將外掛檔案訪問限制在其宣告的作用域內，刪除的檔案會移入廢紙簍以便恢復。",
      "在外掛許可權展示處顯示其宣告的檔案作用域。",
      "將外掛網路請求限制在其宣告的域名白名單內。",
      "將未知的外掛面板通道轉發給外掛，讓更深度的整合保持可用。",
      "修復側邊欄摺疊時的閃爍問題。",
      "讓代理的編輯操作錨定在明確的行範圍內，被中斷時能優雅恢復，不再靜默結束回合。",
      "統一卡片排版字型層級，介面更加一致。",
      "將桌面殼與代理執行時升級到最新的 Electron 和 pi 版本。",
    ],
  },
  {
    version: "0.6.0",
    date: "2026-08-14",
    highlights: [
      "點選即可開啟上下文使用情況檢查器，檢視 token 和快取統計。",
      "新增快捷鍵切換工作面板可見性。",
      "新任務草稿在傳送第一條訊息前不會保留在歷史記錄中。",
      "新增自定義全域性字型選擇器，內建 OFL 字型，支援個性化排版。",
      "在啟動器中記住最近使用的外掛，加快訪問速度。",
      "為開發者模式新增複製會話路徑的上下文選單。",
      "修復字型選擇器裁剪和系統預設重置問題。",
      "關閉視窗後保持 macOS QianNing Agent 在 Dock 和 Cmd+Tab 中可見。",
      "傳送訊息後收起輸入框時保持聊天記錄停留在最新位置。",
      "為工作面板新增真實的空狀態介面和更清晰的引導。",
    ],
  },
  {
    version: "0.5.11",
    date: "2026-08-13",
    highlights: [
      "為外掛市場新增離線可用性和後設資料重新整理功能。",
      "為 composer 新增按對話快取草稿功能，加快會話恢復速度。",
      "本地化外掛面板標題並適配面板視窗框架。",
      "修復深色表面上的吉祥物鍵顏色。",
      "減少 macOS 啟動器快捷鍵延遲，互動更靈敏。",
    ],
  },
  {
    version: "0.5.10",
    date: "2026-08-13",
    highlights: [
      "最佳化外掛面板視窗控制欄和安全區，避免外掛內容被原生控制元件遮擋。",
      "最佳化外掛頁的資訊層級並精簡概覽文案，讓擴充套件工作流更加清晰。",
      "使用正確的 macOS 托盤模板圖示，讓選單欄顯示更加清晰。",
    ],
  },
  {
    version: "0.5.9",
    date: "2026-08-13",
    highlights: [
      "讓 Goal 模式統一使用自動許可權處理，工作流更加穩定一致。",
      "預熱全域性外掛啟動器以縮短開啟時間，即使當前焦點在其他應用也能快速喚起。",
      "為外掛面板提供原生視窗控制欄，穩定支援最小化、最大化和關閉操作。",
      "重構雙語文件站，補齊英文與簡體中文的指南和技術規範。",
    ],
  },
  {
    version: "0.5.8",
    date: "2026-08-12",
    highlights: [
      "修復 Windows 下的 Alt+Space 全域性外掛啟動器，即使當前焦點在其他應用也能喚起。",
      "最小化後可通過系統托盤訪問 QianNing Agent，並支援 macOS、Windows 和 Linux。",
      "最佳化淺色和深色主題下原生選擇選單的可讀性。",
    ],
  },
  {
    version: "0.5.7",
    date: "2026-08-12",
    highlights: [
      "新增 asktool 提問能力，支援單選、多選、自定義回答、跳過和拒絕回答。",
      "通過已回答、未回答和已跳過指示器展示多問題進度。",
      "將互動式提問放置在與 Plan 和 Goal 審批相同的 Composer 審批區域。",
      "簡化審批確認卡片，並記住下次請求使用的審批模式。",
    ],
  },
  {
    version: "0.5.6",
    date: "2026-08-11",
    highlights: [
      "通過全域性鍵盤啟動器開啟已安裝外掛，無需離開當前工作區。",
      "可收起展開的思考、工具和子代理詳情，讓長對話更易閱讀。",
      "任務執行期間仍可調整下一輪配置，並在停止後檢視吞吐統計。",
      "最佳化全域性圓角層級，讓介面分組更清晰。",
    ],
  },
  {
    version: "0.5.5",
    date: "2026-08-11",
    highlights: [
      "在對話中直接展示並行子代理及其任務關係。",
      "讓貼上的檔案引用保持緊湊，並在停止任務後恢復檔案標籤。",
      "建立會話時保持模式控制元件可用，傳送訊息後讓對話繼續停留在最新位置。",
      "原生工具收到錯誤檔案路徑時可更穩妥地恢復。",
      "最佳化側邊欄底部操作和使用者訊息中換行連結的排版。",
    ],
  },
  {
    version: "0.5.4",
    date: "2026-08-08",
    highlights: [
      "最佳化空首頁寵物的待機節奏，讓動作切換更自然，並在滑鼠懸停時連續播放。",
    ],
  },
  {
    version: "0.5.0",
    date: "2026-08-07",
    highlights: [
      "通過 Task 工具執行有界子代理，支援使用者自定義代理、固定模型、歸屬標記與會話持久化。",
      "可在擴充套件頁面管理子代理，支援登錄檔過載，並提供更清晰的只讀狀態。",
      "在空閒期間準備並安裝上下文檢查點，同時保留完整對話歷史，並顯示壓縮行和提醒。",
      "新增作為第二種契約模式的 Goal 模式，並在模式命令後保留貼上的檔案引用。",
      "宿主重新連線後自動恢復子代理及其他宿主面板，並降低例行拆除時的診斷噪聲。",
      "最佳化工作面板與擴充套件頁面的元資訊、控制元件和深色主題對比度。",
    ],
  },
  {
    version: "0.4.3",
    date: "2026-08-05",
    highlights: [
      "完善 Agent-only 規劃流程，支援持久化 Markdown 規劃、審批與排隊執行。",
      "新增專案級 MCP 伺服器和 Skill，並用一個擴充套件作用域控制元件統一管理。",
      "強化跨工作區的外部路徑許可權與原生搜尋範圍控制。",
      "規劃審批完成後自動收起審批介面，命令切換可直接更新當前會話模式。",
      "長對話會自動壓縮上下文：完整記錄始終保留，壓縮位置在對話中標記出來，並會提醒你以便決定是否另開會話。",
    ],
  },
  {
    version: "0.4.2",
    date: "2026-08-03",
    highlights: [
      "在聊天記錄頭部顯示上下文快取命中率，提升透明度。",
    ],
  },
  {
    version: "0.4.1",
    date: "2026-08-02",
    highlights: [
      "將 GitHub Releases 與自動更新連結統一到正式的 QianNing Agent 倉庫。",
      "更新專案、外掛和釋出文件中的倉庫名稱，統一使用 QianNing Agent。",
    ],
  },
  {
    version: "0.4.0",
    date: "2026-08-01",
    highlights: [
      "外掛現可貢獻技能、主題、MCP 伺服器、常駐服務以及外掛間訊息匯流排。",
      "外掛 SDK 宣告所有新增能力型別，作者可通過清單啟用。",
      "宿主核心校驗能力貢獻並自動派生每外掛許可權。",
      "智慧體系統提示詞現包含外掛宣告的技能，支援工具感知對話。",
      "外掛頁面重新設計，新增模板選擇器、儲存時熱過載與開發工具。",
      "從模板建立外掛後會自動將腳手架資料夾作為專案開啟。",
      "統一工作面板頭部選單，控制元件與上下文操作更清晰。",
      "樣式拆分為按表面分檔案，清理重複與無用 CSS。",
    ],
  },
  {
    version: "0.3.0",
    date: "2026-07-31",
    highlights: [
      "設定頁專案歸檔改用分組佈局（置頂 / 全部 / 已歸檔），每組顯示計數，並支援即時搜尋與排序。",
      "工作面板停靠寬度收窄，佈局更協調。",
      "修復淺色主題下開關控制元件樣式異常。",
    ],
  },
  {
    version: "0.2.11",
    date: "2026-07-31",
    highlights: [
      "全域性搜尋現可同時查詢聊天、頁面、設定，以及內建和外掛命令。",
      "外觀設定改用主題與語言預覽卡片，自動語言會正確跟隨作業系統。",
      "設定頁新增獨立的“全域性 AI”和“快捷鍵”分割槽，導航更清晰。",
      "智慧體可自動載入分層的 AGENTS.md/CLAUDE.md 專案指令，並支援編輯全域性與專案 AGENTS.md。",
      "專案歸檔支援按會話標題搜尋，並按最新活動展示會話數量、更新時間和更多歷史。",
      "修復沙箱化預載入迴歸導致的桌面應用啟動故障。",
      "將審計後的 macOS 應用解壓體積縮減約 55%，同時保留離線語法高亮與原生終端能力。",
    ],
  },
  {
    version: "0.2.10",
    date: "2026-07-30",
    highlights: [
      "新增 Codex/WorkBuddy 風格對話頂欄，改進控制按鈕。",
      "重新整理聊天記錄和 Markdown 樣式，提升可讀性。",
      "統一工作面板頭部，新增上下文選單並動畫化側邊欄摺疊。",
      "合併工具啟動器為單個建立下拉選單，介面更簡潔。",
      "工作面板在固定視窗內停靠，不再擴充套件視窗。",
      "最佳化頂欄控制：去重切換按鈕、保護控制元件、macOS 對齊。",
    ],
  },
  {
    version: "0.2.8",
    date: "2026-07-29",
    highlights: [
      "更新提示與設定頁現可開啟完整的本地化釋出說明。",
      "工作面板展開與收起動畫更加順滑。",
      "長對話可更可靠地壓縮超大工具結果批次。",
    ],
  },
  {
    version: "0.2.7",
    date: "2026-07-28",
    highlights: [
      "助手 Markdown 回覆可內聯渲染圖片、音訊與影片。",
      "遠端圖片可正常顯示（內容安全策略已更新）。",
      "媒體標記經消毒過濾，僅允許安全標籤。",
    ],
  },
  {
    version: "0.2.6",
    date: "2026-07-28",
    highlights: [
      "在回合邊界做上下文檢查點壓縮，長對話不再隱藏曆史。",
      "會話切換更順暢：快取最近對話，並保持穩定過渡幀。",
      "停靠工具保持固定寬度，聊天區域在工作面板旁仍可讀。",
      "專案選單可在系統檔案管理器中開啟專案資料夾。",
      "輸入框提示行不再顯示品牌圖示。",
    ],
  },
  {
    version: "0.2.5",
    date: "2026-07-28",
    highlights: [
      "工作面板導航重做，工具軌更清晰。",
      "視窗縮放感知面板佈局，尺寸變化更可預期。",
      "流式渲染隔離，互動更跟手。",
      "具備推理能力的新會話預設使用最高思考級別。",
      "傳送後對話列表保持貼在最新訊息。",
    ],
  },
  {
    version: "0.2.4",
    date: "2026-07-28",
    highlights: [
      "輸入框晶片的下行字母完整可見。",
      "更新 pi-ai，支援包括 Claude Opus 5 在內的新模型。",
    ],
  },
  {
    version: "0.2.3",
    date: "2026-07-28",
    highlights: [
      "介面文案改為更直白的使用者語言（含多語言）。",
      "選中態、中文標籤與懸停動效打磨。",
      "工作面板與設定頁淺色表面細化。",
      "預釋出安裝現可發現更新的正式版 GitHub Release。",
    ],
  },
  {
    version: "0.2.2",
    date: "2026-07-27",
    highlights: [
      "外掛市場支援官方遠端目錄與詳情頁。",
      "外掛面板隔離，高風險 API 受許可權門控。",
      "分割槽工具欄支援右鍵新建專案或會話。",
      "啟動閃屏、更順滑動效與 i18n 打磨。",
      "工作面板頂欄支援右鍵開啟工具。",
    ],
  },
  {
    version: "0.2.1",
    date: "2026-07-27",
    highlights: [
      "工作面板工具按會話保留。",
      "“審查更改”入口僅屬於產生編輯的那次會話。",
    ],
  },
  {
    version: "0.2.0",
    date: "2026-07-27",
    highlights: [
      "側邊欄區分專案與會話，任務狀態更清晰。",
      "可分支或編輯助手回覆；訊息工具欄改為圖示按鈕。",
      "檔案編輯成功後提供工作區審查入口。",
      "鍵盤快捷鍵對映，以及用於 DevTools 的開發者模式。",
      "以 pi 模型目錄作為提供商模型的權威來源。",
      "思考級別控制元件放在輸入區模式旁。",
    ],
  },
  {
    version: "0.1.1",
    date: "2026-07-26",
    highlights: [
      "首次公開發布：本地優先的 AI 程式設計助手桌面客戶端。",
      "Chat / Agent 模式，支援流式回覆、思考級別與模型管理。",
      "工作區工具含許可權確認、終端、瀏覽器與 Git 審查。",
      "Rust 宿主負責儲存、金鑰、會話與通知。",
      "外掛基礎能力，介面支援 English / 簡體中文。",
      "可檢查 GitHub Releases 更新（支援的平臺可應用內更新）。",
    ],
  },
];

/** Locale → newest-first product notes. */
export const CHANGELOG: Record<ChangelogLocale, readonly ChangelogEntry[]> = {
  en: enEntries,
  "zh-CN": zhCNEntries,
  "zh-TW": zhTWEntries,
  tr: trEntries,
  de: deEntries,
  es: esEntries,
  fr: frEntries,
  ko: koEntries,
  "pt-BR": ptBREntries,
};

/** Normalize `v0.2.7` / whitespace to the catalog key form. */
export function normalizeChangelogVersion(
  version: string | null | undefined,
): string {
  return String(version ?? "")
    .trim()
    .replace(/^v/i, "");
}

export function resolveChangelogLocale(
  input?: string | null,
): ChangelogLocale {
  const value = (input || "").replaceAll("_", "-").toLowerCase();
  if (
    value === "zh-tw" ||
    value.startsWith("zh-tw-") ||
    value === "zh-hant" ||
    value.startsWith("zh-hant-") ||
    value === "zh-hk" ||
    value.startsWith("zh-hk-") ||
    value === "zh-mo" ||
    value.startsWith("zh-mo-")
  ) {
    return "zh-TW";
  }
  if (value.startsWith("zh")) return "zh-CN";
  if (value === "tr" || value.startsWith("tr-")) return "tr";
  if (value === "de" || value.startsWith("de-")) return "de";
  if (value === "es" || value.startsWith("es-")) return "es";
  if (value === "fr" || value.startsWith("fr-")) return "fr";
  if (value === "ko" || value.startsWith("ko-")) return "ko";
  if (value === "pt" || value.startsWith("pt-")) return "pt-BR";
  return "en";
}

export function getChangelogEntry(
  version: string | null | undefined,
  locale: ChangelogLocale = "en",
): ChangelogEntry | undefined {
  const key = normalizeChangelogVersion(version);
  if (!key) return undefined;
  const catalog = CHANGELOG[locale] ?? CHANGELOG.en;
  return catalog.find((entry) => entry.version === key);
}

/**
 * Format highlights as plain multi-line text for UpdateState / compact UI.
 * Returns undefined when the version has no catalog entry or empty highlights.
 */
export function formatChangelogNotes(
  version: string | null | undefined,
  localeInput?: string | null,
): string | undefined {
  const locale = resolveChangelogLocale(localeInput);
  const entry =
    getChangelogEntry(version, locale) ??
    (locale === "en" ? undefined : getChangelogEntry(version, "en"));
  if (!entry?.highlights.length) return undefined;
  return entry.highlights.map((line) => `• ${line}`).join("\n");
}
