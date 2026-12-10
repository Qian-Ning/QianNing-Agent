# ADR 0353: Per-conversation git worktree isolation

- Status: Accepted
- Date: 2026-12-05
- Deciders: QianNing Agent maintainers
- Implementation: schema v28, `crates/host-core/src/worktree.rs`, session worktree RPC, and the project/session menus

## Context

Every conversation currently runs in its project's real working directory. Two
conversations on the same project therefore edit the same files, and an agent
that half-completes a task leaves the project dirty even when the user never
approved the change. The permission gate protects individual writes from the
user's confirmation policy, but it does not separate one conversation's writes
from another's or from the user's own checkout.

A git worktree is the smallest isolation primitive that preserves the existing
agent contract: the session still has an ordinary filesystem path, ordinary
`git` commands work, and no runtime has to learn a new tool. The isolation is
path-level, not a sandbox; this record fixes that boundary explicitly.

## Decision

1. **Opt-in per conversation, never a silent default.** `session.create` accepts
   `worktree: true`. The new-session path that sets it is a project-level
   action; a session that does not request it keeps today's behaviour byte for
   byte. A project may opt in its future tasks from Project Edit (a
   renderer-local preference); an explicit per-session flag still wins, a
   project without a loaded git branch cannot enable it, and a global default
   remains a separate setting outside this slice. Project Edit may also name a
   local base branch or an `origin/<branch>` remote-tracking ref; leaving it
   empty keeps the currently checked-out branch, and an unknown branch fails
   creation before a session row is written. Merge preconditions compare the
   project's branch with the base after dropping an `origin/` prefix.
2. **Session identity and effective cwd are separate.** `projectPath` remains
   the real project root for grouping, project memory, skills, plugins, and
   workspace lists. A session gains optional `worktree` metadata; the agent
   runtime resolves its working directory from `worktree.path` when present,
   otherwise from `projectPath`. Code that groups sessions by `projectPath`
   therefore does not create a phantom project for every checkout.
3. **The checkout lives outside the project.** Metadata is stored in a new
   schema-v28 table `session_worktrees` keyed by session id, with
   `root`, `path`, `branch`, `base_branch`, `base_commit`, `state`,
   `created_at`, and `merged_at`. The checkout path is
   `<data_dir>/worktrees/<session_id>`, short enough for the Windows path limit
   and outside the user's project. Branch names are
   `qianning/worktree-<slug>-<short-session-id>`.
4. **Creation is from a committed base, not from a dirty tree.** Creation
   resolves the project root, current branch, and HEAD, then runs
   `git worktree add -b <branch> <path> <base-commit>`. Uncommitted changes and
   untracked files are not copied; the worktree starts at HEAD. If creation
   fails, no session row is written and no half-created checkout is left behind.
   The v1 checkout carries no dependency bootstrap: a project whose build needs
   `node_modules` or `.env` must install or copy those itself. A later
   `.qianning/worktree.json` setup contract can add links and setup commands
   without changing the session model.
5. **Merge never puts the real checkout into a conflicted state.** The merge
   operation runs only when the session is idle and the project root is on
   `base_branch` with no conflicting uncommitted changes. It checkpoints the
   worktree, merges `base_branch` into the worktree, and resolves any conflict
   there. Only after the worktree contains the base does the host merge it into
   the project with `git merge --squash` and create one commit, or with
   `git merge --no-ff` and a merge commit when the dialog selects that style.
   `worktree.apply` is the non-committing sibling: it turns the checkout's
   working-tree delta (tracked and untracked) into a binary patch through a
   temporary index, checks it against the project, applies it, and leaves the
   result uncommitted. It refuses when the project is dirty or has moved, so a
   partial apply cannot happen. A conflict in the project aborts the merge and
   leaves the worktree intact; the dialog names the conflicted files and keeps
   an "open checkout" action next to the error so the user can resolve them
   there and retry;
   the project working tree is restored. The v1 UI offers the squash and
   `--no-ff` styles plus an on-demand, capped unified diff; apply-without-commit
   remains a follow-up. The dialog can also run one read-only Codex review of
   the checkout under ADR 0354; that review does not write to the transcript.
6. **Discard is explicit and destructive.** `worktree.discard` force-removes the
   checkout and deletes its branch after the UI has confirmed the file count.
   Deleting a session performs the same cleanup. A startup sweep marks missing
   checkouts `orphaned` and `git worktree prune` removes stale registrations;
   it never guesses that an orphan is safe to delete. `worktree.forget` deletes
   only the metadata row for an orphaned checkout whose path is still missing;
   it deletes no directory and refuses when the path has reappeared.
7. **RPC surface.** Add `worktree.status`, `worktree.diff`, `worktree.merge`,
   `worktree.apply`,
   `worktree.discard`, and `worktree.forget` to host RPC, plus
   `session.create.worktree` and the optional `session.create.worktreeBase`. `status`
   returns branch, base, changed files, ahead count, project dirtiness, and a
   blocked reason; `diff` returns a capped unified diff for review, and `merge`
   accepts an optional commit message and `mergeMode` (`squash` or `no-ff`). The host RPC router
   dispatches `worktree.*` to the same session handler; a `session.`-only
   prefix leaves these methods unreachable even when they compile. New IPC
   channels mirror those operations and add `worktree.open`, which reveals the
   checkout in the OS file manager only after checking it is under the data
   directory, plus `worktree.prepare`, which runs one fixed dependency command
   for Node, Cargo or Go with lifecycle scripts disabled; Python and other
   build-backend installers stay on the manual path; the phone client does not
   gain these channels in this slice, but its session list shows a read-only
   branch marker for isolated tasks. `worktree.copyEnv` is an explicit user
   action that copies only `.env` and `.env.local` (fixed allowlist, regular
   files, 256 KB cap, symlinks refused) and never overwrites an existing file.
   Copied names are added to the checkout's shared `info/exclude`, so the
   checkpoint and squash merge cannot commit them.
8. **Isolation boundary.** This guarantees that writes made by the agent through
   its tools and its normal working directory land in the checkout, and that the
   real project is unchanged until the user merges. It does **not** stop Bash
   from `cd`-ing elsewhere or writing an absolute path outside the checkout, and
   it does not isolate ports, databases, caches, or external services. The UI
   calls this an independent worktree, never a sandbox.

## Consequences

- Two conversations on the same project can run concurrently without sharing
  their working tree, and a failed run can be discarded without cleaning the
  user's checkout.
- A worktree costs disk space and a branch per conversation; it is removed on
  merge, discard, or session deletion.
- Dependencies and ignored files are absent from a fresh checkout. The dialog
  can run one fixed, script-disabled dependency fetch for Node, Cargo or Go when
  it recognises the lockfile; Python and other build-backend installers stay
  manual, and the limitation is not hidden.
- Merge is a host operation, not an agent tool. It is auditable, bounded, and
  runs only from the UI.
- Sessions created before schema v28 have no `worktree` field and behave exactly
  as before.
- A session's `projectPath` and its effective cwd can differ; every launch path
  must resolve the worktree field rather than reading `projectPath` directly.

## Alternatives considered

- **Run two conversations in one checkout with per-file locks.** Rejected: file
  locks do not cover renames, generated files, build outputs, or a Bash command
  that writes outside the locked set.
- **Copy the project directory per conversation.** Rejected: it breaks git
  history, duplicates large ignored trees, and cannot merge with git semantics.
- **A container per conversation.** Rejected for this slice: it changes the
  runtime contract, requires image and volume management, and is too large for
  the first isolation step. The path-level boundary is stated honestly instead.
- **Make every new conversation isolated by default.** Rejected: it changes
  existing expectations and dependency setup for users who did not ask for it.
