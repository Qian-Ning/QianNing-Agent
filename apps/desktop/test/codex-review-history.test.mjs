import assert from "node:assert/strict";
import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import test from "node:test";
import ts from "typescript";

import { ErrorCodes } from "../../../packages/shared/src/errors.ts";
import { IPC, IPC_WHITELIST } from "../../../packages/shared/src/protocol.ts";

function load(relative, imports) {
  const file = new URL(relative, import.meta.url);
  const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
    fileName: file.pathname,
  });
  const module = { exports: {} };
  new Function("require", "exports", "module", outputText)((id) => {
    assert.ok(Object.hasOwn(imports, id), `unexpected IPC dependency: ${id}`);
    return imports[id];
  }, module.exports, module);
  return module.exports;
}

const collaboration = load("../electron/main/services/session-collaboration.ts", {
  "node:crypto": crypto,
  "../agent-host-bridge": {},
  "../plugin-agent-complete": {},
});

test("Codex review history survives a dialog reopen and clears explicitly", async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "qn-codex-history-"));
  const checkout = path.join(dataDir, "worktrees", "session-1");
  fs.mkdirSync(checkout, { recursive: true });
  const { registerSessionIpc } = load("../electron/main/ipc/session-ipc.ts", {
    electron: { shell: { openExternal: async () => undefined } },
    "node:fs": fs,
    "node:path": path,
    "@pi-desktop/shared": { ErrorCodes, IPC, IPC_WHITELIST },
    "../importers": {},
    "../services/session-collaboration": collaboration,
    "../services/session-search": {
      searchSessionsAcrossSources: async () => ({ hits: [], nextOffset: null }),
    },
    "./worktree-prepare": { prepareWorktree: async () => ({ command: "", output: "" }) },
  });
  const handlers = new Map();
  const host = {
    call: async (method) =>
      method === "worktree.status" ? { worktree: { path: checkout } } : {},
  };
  const sidecar = {
    call: async (_method, params) => ({
      ok: true,
      output: params.prompt === "follow up" ? "second answer" : "first answer",
      threadId: "thread-1",
    }),
  };
  registerSessionIpc({
    registrar: { handle: (channel, handler) => handlers.set(channel, handler) },
    getHost: () => host,
    getSidecar: () => sidecar,
    dataDir,
    activeTurns: new Map(),
    sessionProjects: new Map(),
    persistenceOutbox: { dropSession: () => undefined },
    logger: { app: () => undefined },
    plugins: { broadcastEvent: () => undefined },
    sessionCapabilityContext: () => ({}),
    enrichSession: (session) => session,
    acquireSessionOperation: async () => () => undefined,
    stripWinLongPrefix: (value) => value,
    skillsRevision: () => "test",
  });

  try {
    await handlers.get(IPC.invoke.worktreeCodexReview)({ sessionId: "session-1" });
    await handlers.get(IPC.invoke.worktreeCodexReview)({
      sessionId: "session-1",
      prompt: "follow up",
      threadId: "thread-1",
    });
    const history = await handlers.get(IPC.invoke.worktreeCodexHistory)({
      sessionId: "session-1",
    });
    assert.equal(history.threadId, "thread-1");
    assert.deepEqual(
      history.turns.map((turn) => [turn.role, turn.text]),
      [
        ["codex", "first answer"],
        ["user", "follow up"],
        ["codex", "second answer"],
      ],
    );

    await handlers.get(IPC.invoke.worktreeCodexHistoryClear)({ sessionId: "session-1" });
    const cleared = await handlers.get(IPC.invoke.worktreeCodexHistory)({
      sessionId: "session-1",
    });
    assert.deepEqual(cleared, { turns: [] });
    assert.equal(
      fs.existsSync(path.join(dataDir, "codex-review", "session-1.json")),
      false,
    );
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});
