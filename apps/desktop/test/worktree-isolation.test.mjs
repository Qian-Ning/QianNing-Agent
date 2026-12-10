import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

/**
 * Worktree mode is an opt-in path, so the wiring is the contract: a project
 * menu action creates the checkout, a session menu opens the merge/discard
 * dialog, and the dialog never merges without the host preflight. These are
 * static assertions because the actual git lifecycle is covered by host-core.
 */

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

const [sidebar, dialog, api, protocol, sessionIpc, sessionSlice, projectDialog, hoverCard, rpcMod, enLocale, schema, sessionTypes] =
  await Promise.all([
    read("../src/components/Sidebar.tsx"),
    read("../src/components/WorktreeDialog.tsx"),
    read("../src/lib/api.ts"),
    read("../../../packages/shared/src/protocol.ts"),
    read("../electron/main/ipc/session-ipc.ts"),
    read("../src/stores/slices/session-slice.ts"),
    read("../src/components/ProjectEditDialog.tsx"),
    read("../src/features/sessions/SessionHoverCard.tsx"),
    read("../../../crates/host-core/src/rpc/mod.rs"),
    read("../../../packages/i18n/src/locales/en/index.ts"),
    read("../../../crates/host-core/src/db/schema.rs"),
    read("../../../packages/shared/src/types/sessions.ts"),
  ]);

test("the project menu creates an isolated session", () => {
  assert.match(sidebar, /data-action="new-worktree-task"/);
  assert.match(sidebar, /newSession\(\{ projectPath: entry\.path, worktree: true \}\)/);
  assert.match(sidebar, /data-action="open-worktree"/);
  assert.match(sidebar, /function renderWorktreeMark/);
  assert.match(sidebar, /renderWorktreeMark\(session\)/);
});

test("the worktree dialog gates merge on host status", () => {
  assert.match(dialog, /api\s*\.worktreeStatus\(session\.id\)/);
  assert.match(dialog, /data-action="worktree-diff"/);
  assert.match(dialog, /data-action="worktree-merge"/);
  assert.match(dialog, /disabled=\{busy \|\| !status\?\.canMerge\}/);
  assert.match(dialog, /api\.mergeWorktree\(session\.id, mergeMessage\.trim\(\) \|\| undefined, mergeMode\)/);
  assert.match(dialog, /CodexReviewPanel/);
  assert.match(dialog, /MergeStyleField/);
  assert.match(api, /reviewWorktreeWithCodex/);
  assert.match(enLocale, /codexFollowUp/);
  assert.match(sidebar, /new-codex-task/);
  assert.match(protocol, /codexPrompt/);
  assert.match(protocol, /codexCancel/);
  assert.match(api, /cancelCodex/);
  assert.match(api, /assistantMessageId/);
  assert.match(sessionIpc, /codexPrompt/);
  assert.match(protocol, /worktreeCodexReview/);
  assert.match(protocol, /worktreeClaudeReview/);
  assert.match(protocol, /worktreeOpenCodeReview/);
  assert.match(protocol, /worktreeCodexHistory/);
  assert.match(api, /codexReviewHistory/);
  assert.match(api, /clearCodexReviewHistory/);
  assert.match(dialog, /mergeMode/);
  assert.match(dialog, /api\.discardWorktree\(session\.id\)/);
  assert.match(dialog, /api\.openWorktree\(sessionId\)/);
  assert.match(dialog, /api\.prepareWorktree\(sessionId\)/);
  assert.match(dialog, /api\.copyWorktreeEnv\(sessionId\)/);
  assert.match(dialog, /data-action="worktree-copy-env"/);
  assert.match(dialog, /data-env-result/);
});

test("the new channels are declared and used through api.ts", () => {
  assert.match(protocol, /worktreeStatus: "pi-desktop\/worktree\/status"/);
  assert.match(protocol, /worktreeDiff: "pi-desktop\/worktree\/diff"/);
  assert.match(protocol, /worktreeOpen: "pi-desktop\/worktree\/open"/);
  assert.match(protocol, /worktreePrepare: "pi-desktop\/worktree\/prepare"/);
  assert.match(protocol, /worktreeCopyEnv: "pi-desktop\/worktree\/copyEnv"/);
  assert.match(protocol, /worktreeForget: "pi-desktop\/worktree\/forget"/);
  assert.match(protocol, /worktreeMerge: "pi-desktop\/worktree\/merge"/);
  assert.match(protocol, /worktreeApply: "pi-desktop\/worktree\/apply"/);
  assert.match(protocol, /worktreeDiscard: "pi-desktop\/worktree\/discard"/);
  assert.match(api, /worktreeStatus: \(sessionId: string\)/);
  assert.match(api, /worktreeDiff: \(sessionId: string\)/);
  assert.match(api, /openWorktree: \(sessionId: string\)/);
  assert.match(api, /prepareWorktree: \(sessionId: string\)/);
  assert.match(api, /copyWorktreeEnv: \(sessionId: string\)/);
  assert.match(api, /forgetWorktree: \(sessionId: string\)/);
  assert.match(api, /mergeWorktree: \(/);
  assert.match(api, /discardWorktree: \(sessionId: string/);
});

test("open checkout stays inside the data directory", () => {
  assert.match(sessionIpc, /worktreeOpen/);
  assert.match(sessionIpc, /worktreePrepare/);
  assert.match(sessionIpc, /worktreeForget/);
  assert.match(sessionIpc, /relative\(root, resolve\(checkout\)\)/);
  assert.match(sessionIpc, /relativePath\.startsWith\("\.\."\)/);
  assert.match(sessionIpc, /isAbsolute\(relativePath\)/);
  assert.match(sessionIpc, /shell\.openPath\(checkout\)/);
});

test("the project default is resolved before session creation", () => {
  assert.match(sessionSlice, /projectUsesWorktreeDefault\(/);
  assert.match(sessionSlice, /projectWorktreeBase\(/);
  assert.match(sessionSlice, /worktreeBase/);
  assert.match(sessionSlice, /resolveWorktreeForRequest\(/);
  assert.match(sessionSlice, /worktreeScopeSuffix\(/);
  assert.match(sessionSlice, /const \{ worktree, worktreeBase \}/);
  assert.match(sessionSlice, /worktree,/);
  assert.doesNotMatch(sessionSlice, /await request;\s+await request;/);
});

test("the project dialog and hover card surface isolation", () => {
  assert.match(projectDialog, /SettingsToggle/);
  assert.match(projectDialog, /worktreeDefault: initialWorktreeDefault/);
  assert.match(projectDialog, /worktreeDefaultUnavailable/);
  assert.match(projectDialog, /New tasks start in a separate git worktree/);
  assert.match(hoverCard, /session\.worktree/);
  assert.match(enLocale, /worktreeDefault:/);
  assert.match(enLocale, /worktreeDefaultUnavailable:/);
  assert.match(enLocale, /badge: "Worktree"/);
});

test("worktree RPC methods reach the session handler", () => {
  assert.match(
    rpcMod,
    /method\.starts_with\("session\."\) \|\| method\.starts_with\("worktree\."\)/,
  );
});

test("the schema and shared type agree on the worktree metadata", () => {
  assert.match(schema, /CREATE TABLE session_worktrees/);
  assert.match(schema, /base_branch TEXT NOT NULL/);
  assert.match(sessionTypes, /export type SessionWorktree = \{/);
  assert.match(sessionTypes, /state: "active" \| "merged" \| "discarded" \| "orphaned"/);
});

test("the English catalog has the dialog and menu labels", () => {
  assert.match(enLocale, /newIsolatedTask: "New isolated task"/);
  assert.match(enLocale, /worktree: \{/);
  assert.match(enLocale, /merge: "Merge into project"/);
  assert.match(enLocale, /discard: "Discard worktree"/);
});
