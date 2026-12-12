# ADR 0354: External agent runtime adapters

- Status: Partially implemented (detection, Codex review, Codex sessions)
- Date: 2026-12-07
- Deciders: QianNing Agent maintainers
- Implementation: `runtime.adapters.list`, the Settings detection card, and `packages/agent-runtime/src/runtime-adapters.ts`

## Context

The product currently has two runtimes: `DesktopAgentRuntime`, which owns host
turn rows and the persistence outbox, and the native Pi continuation runtime
(ADR 0254), which wraps a Pi `AgentSession`. Both execute the Pi loop in the
Node sidecar and both reach tools through the host permission bridge.

Users also run external coding agents such as Claude Code, Codex, and OpenCode.
Those processes have their own agent loop, transcript format, approval model,
and tool registry. They cannot be dropped into the current sidecar interface:
the sidecar exposes Pi `Agent` events, not a CLI's stdin/stdout protocol, and
host-core cannot enforce a permission decision inside a process it does not
own.

The tempting shortcut is to scrape a terminal or inject prompts into a CLI's
REPL. That produces a session the desktop cannot stop, cannot attribute, and
cannot safely resume. This record rejects that shortcut.

## Decision

1. **Runtime kind is session metadata, never a project default.** A session
   stores an optional `runtime` descriptor: `{ kind, adapter, adapterVersion,
   externalSessionRef? }`. Existing sessions omit it and keep their current
   executor byte for byte. An external runtime is chosen explicitly for one
   conversation; a project cannot silently switch every future task.

2. **External runtimes are supervised children of the Node sidecar.** The
   renderer and host-core never spawn or speak to the CLI. The sidecar owns the
   process, its pipes, its environment allowlist, and its stop/restart path.
   Rust host-core remains the authority for project paths, worktrees, and
   persistence; it does not become a process supervisor for third-party agents.

3. **One adapter contract, JSON Lines over stdio.** An adapter receives
   `start`, `prompt`, `abort`, and `close` commands, and emits `ready`, `text`,
   `tool`, `usage`, `error`, `done`, and `exit` events. Adapter-specific flags,
   config files, and transcript parsing stay inside the adapter package. The
   sidecar normalizes the events; the renderer never sees a vendor wire format.

4. **Capabilities are negotiated, not assumed.** Every adapter declares
   whether it supports tools, transcript replay, resume, images, and a working
   directory. The UI disables unsupported actions instead of pretending they
   work. An adapter that cannot resume must start a new external session after
   a sidecar restart; the desktop must say so rather than silently losing the
   conversation.

5. **The external process owns its approval model; the desktop owns the
   boundary around it.** The desktop cannot approve a file write performed
   inside an external CLI. Therefore an external session runs in a worktree
   checkout, is labelled `external runtime`, and its host-side merge, diff,
   discard, and open-checkout actions remain the only ways the real project is
   touched. The desktop must not claim that host tool permissions cover the
   external agent's tools.

6. **No secrets in the adapter contract.** Credentials are passed only through
   the existing provider/auth boundary or the child's inherited environment
   allowlist; prompts, events, logs, and persisted metadata never contain API
   keys, cookies, or device tokens. An adapter that needs a login flow reports
   a structured `auth_required` event, not a credential echo.

7. **Storage stays append-only where it already is.** With `externalSessionRef`
   set, the desktop stores the adapter reference and host-visible turn
   boundaries, while the adapter owns its own transcript. The renderer shows a
   live projection; it does not rewrite the external transcript into host
   message rows. A later import feature would be a separate, explicit copy.

8. **First implementation slice is detection and one read-only handshake.**
   The first code change may list installed adapters and perform `start`/`close`
   with capability reporting. Prompt execution, streaming, tools, resume, and
   persistence changes require a follow-up ADR amendment and their own tests.
   The implemented slice resolves `claude`, `codex`, and `opencode` on PATH,
   runs only `--version` with a four-second timeout, and reports every tool,
   transcript, resume, and image capability as `false`.

9. **The next slice is one-shot, read-only Codex review only.** The worktree
   review dialog may run `codex exec --json --sandbox read-only` with a fixed
   review prompt. The main process resolves the checkout from host metadata and
   enforces the worktree data-directory boundary; the renderer never supplies a
   path. There is no stdin, no file editing, a 120-second timeout, and the
   result is displayed in the dialog rather than written to the host transcript.
   A follow-up may resume the returned Codex thread ID. The dialog persists the
   thread id and turns in `codex-review/<session-id>.json` under the desktop data
   directory, so closing and reopening the dialog restores the conversation; the
   file is capped and cleared explicitly, and merge/discard/session delete
   removes it. It is not part of the host transcript, search index, usage
   accounting, or session export. Interactive sessions,
   streaming into chat, and transcript ownership beyond this sidecar file are
   still open decisions, not silently enabled by this slice.

10. **External runtimes own first-class sessions.** A session created with
    `source = "codex" | "claude-code" | "opencode"` requires a worktree and stores
    its opaque thread id in
    `session_codex_threads` (schema v29). A prompt is run by the main process
    through the same read-only adapter, then the user row and answer are written
    as ordinary host messages, so the normal transcript, search, export, and
    session lifecycle apply. A failed run writes no assistant row. Stop kills
    the child process through the sidecar, `turn.completed` usage is stored on
    the assistant row, and `item.updated` text is projected through
    `codex.event` while the run is in flight. The adapter requires a Codex
    version it knows how to drive (0.100 or newer in the 0.x line). This is
    still one prompt per turn; imported Codex sessions without a worktree are
    not accepted. Claude Code runs with `--permission-mode plan` and resumes its
    session with `--resume`; OpenCode runs with `--agent plan` and resumes with
    `--session`. Both stream partial text through the same `codex.event`
    projection, and their terminal usage (Claude `result.usage`, OpenCode
    `step_finish.part.tokens`) is stored on the assistant row. Claude, Codex and OpenCode sessions all use the same session
    row, transcript tables, worktree lifecycle and project menu; the runtime
    source on the session selects the adapter.

## Consequences

- Codex can now be a first-class session as well as a dialog-local review;
  other external runtimes are still detection-only. It defines the contract and
  the security boundary so the first implementation does not grow a second
  execution path through the renderer.
- External sessions need worktree isolation before they can be useful; the
  existing worktree lifecycle gives them a checkout, a diff, and a merge gate.
- The desktop will show some sessions as opaque. Search, context inspection,
  and token accounting will be less complete than for Pi sessions; adapters
  must report those limitations.
- Process lifecycle becomes a first-class sidecar concern: crashes, orphaned
  children, stdin backpressure, and restart must be tested before any UI ships.
- Vendors can change flags or output without a desktop release; each adapter
  must own a compatibility test and a clear unsupported-version error.
- Running an external agent still executes third-party code with the user's
  permissions inside the checkout. Path isolation is not a sandbox, and the UI
  must not imply otherwise.

## Alternatives

- **PTY scraping / keystroke injection.** Rejected: brittle, unattributable,
  impossible to stop cleanly, and it leaks terminal output into logs.
- **Embedding each vendor SDK in the sidecar.** Rejected for the first slice:
  it creates a second in-process agent loop and bypasses the adapter boundary.
- **Provider-only abstraction.** Insufficient: a provider adapter changes the
  model endpoint, not the agent loop, transcript, or approval semantics.
- **Run external CLIs from host-core.** Rejected: host-core owns persistence
  and host state, not multi-tenant third-party process supervision.
