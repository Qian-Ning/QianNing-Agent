#!/usr/bin/env node
/**
 * Worktree lifecycle through the real preload/IPC and the real host.
 *
 * A throwaway git repository is seeded through the host: an isolated session
 * creates a checkout, the checkout gains one untracked file, the review dialog
 * must show that diff and copy the project's `.env`, then merge it into the
 * repository without committing the env file. The run
 * uses a throwaway profile/data directory; it never opens the developer's data
 * or the installed application.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { assertDesktopBuild, repositoryRoot, resolveElectronBinary } from "./e2e/boot.mjs";
import { Host, resolveHostBinary } from "./e2e/host.mjs";

const root = repositoryRoot();
const { appDir } = assertDesktopBuild(root);
const { electronBinary } = resolveElectronBinary(root);
const hostBinary = resolveHostBinary();
const temp = await mkdtemp(join(tmpdir(), "pi-worktree-e2e-"));
const repo = join(temp, "project");
const port = Number(process.env.PI_DESKTOP_CHROME_CDP_PORT || 9351);
const pending = new Map();
let sequence = 0;
let socket;
let child;
let output = "";
let failed = false;

async function waitFor(predicate, label) {
  const end = Date.now() + 30_000;
  while (Date.now() < end) {
    if (await predicate()) return;
    await delay(100);
  }
  throw new Error(`Timed out: ${label}`);
}
function send(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`CDP timeout: ${method}`));
    }, 15_000);
    pending.set(id, { resolve, reject, timer });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
async function settle() {
  await evaluate(`(async () => {
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
  })()`);
}
async function click(selector) {
  await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) throw new Error("Missing target: " + ${JSON.stringify(selector)});
    el.click();
  })()`);
  await settle();
}
function git(args, cwd = repo) {
  return execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
}

try {
  await mkdir(repo, { recursive: true });
  git(["init", "-b", "main"]);
  git(["config", "user.name", "Worktree E2E"]);
  git(["config", "user.email", "worktree-e2e@qianning.local"]);
  await writeFile(join(repo, "README.md"), "worktree e2e\n");
  await writeFile(join(repo, ".gitignore"), ".env\n.env.local\n");
  git(["add", "README.md", ".gitignore"]);
  git(["commit", "-m", "seed"]);
  await writeFile(join(repo, ".env"), "TOKEN=e2e\n");

  const host = new Host(hostBinary, join(temp, "data"));
  let session;
  try {
    await host.start();
    await host.call("workspace.set", { path: repo });
    const created = await host.call("session.create", {
      title: "worktree e2e",
      projectPath: repo,
      worktree: true,
    });
    session = created.session;
    assert.ok(session.worktree?.path, "host did not return worktree metadata");
    const checkout = session.worktree.path;
    await writeFile(join(checkout, "checkout.txt"), "from the worktree\n");
  } finally {
    await host.stop();
  }

  const env = {
    ...process.env,
    PI_DESKTOP_DATA_DIR: join(temp, "data"),
    PI_DESKTOP_HOST_BIN: hostBinary,
    PI_DESKTOP_START_MAXIMIZED: "0",
    ELECTRON_RENDERER_URL: "",
  };
  delete env.ELECTRON_RUN_AS_NODE;
  child = spawn(
    electronBinary,
    [`--remote-debugging-port=${port}`, `--user-data-dir=${join(temp, "profile")}`, "."],
    { cwd: appDir, env, stdio: ["ignore", "pipe", "pipe"], detached: process.platform !== "win32" },
  );
  child.stdout.on("data", (data) => {
    output = (output + data).slice(-4000);
  });
  child.stderr.on("data", (data) => {
    output = (output + data).slice(-4000);
  });

  let target;
  await waitFor(async () => {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`, {
        signal: AbortSignal.timeout(1000),
      });
      target = (await response.json()).find(
        (entry) =>
          entry.type === "page" &&
          entry.url.includes("out/renderer/index.html") &&
          !entry.url.includes("surface="),
      );
      return !!target;
    } catch {
      return false;
    }
  }, "renderer target");
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    const entry = pending.get(message.id);
    if (!entry) return;
    clearTimeout(entry.timer);
    pending.delete(message.id);
    if (message.error) entry.reject(new Error(JSON.stringify(message.error)));
    else entry.resolve(message.result);
  };

  await waitFor(
    () => evaluate(`!!document.querySelector('.main-pane') && !document.querySelector('.startup-splash')`),
    "ready shell",
  );
  await evaluate(`window.__PI_DESKTOP__.selectSession(${JSON.stringify(session.id)})`);
  await waitFor(
    () =>
      evaluate(
        `!!document.querySelector(${JSON.stringify(
          `[data-sidebar-session-row="${session.id}"]`,
        )})`,
      ),
    "worktree session row",
  );
  await settle();

  const badge = await evaluate(
    `document.querySelector(${JSON.stringify(
      `[data-sidebar-session-row="${session.id}"] .thread-item-worktree`,
    )})?.getAttribute('title')`,
  );
  assert.equal(badge, session.worktree.branch, "sidebar did not mark the isolated session");
  console.log("PASS sidebar marks the isolated session");

  await click(
    `[data-sidebar-session-row="${session.id}"] [data-action="session-menu"]`,
  );
  await waitFor(
    () => evaluate(`!!document.querySelector('[data-action="open-worktree"]')`),
    "worktree menu item",
  );
  await click('[data-action="open-worktree"]');
  await waitFor(
    () => evaluate(`!!document.querySelector('#worktree-dialog-title')`),
    "worktree dialog",
  );
  await settle();
  assert.ok(
    await evaluate(`document.body.innerText.includes(${JSON.stringify(session.worktree.branch)})`),
    "dialog did not show the worktree branch",
  );
  assert.ok(
    await evaluate(`document.body.innerText.includes(${JSON.stringify(session.worktree.path)})`),
    "dialog did not show the checkout path",
  );
  console.log("PASS review dialog shows the worktree");

  await click('[data-action="worktree-diff"]');
  await waitFor(
    () => evaluate(`!!document.querySelector('.worktree-dialog-diff')`),
    "diff preview",
  );
  const diff = await evaluate(
    `document.querySelector('.worktree-dialog-diff')?.textContent || ''`,
  );
  assert.ok(diff.includes("checkout.txt"), "diff did not include the worktree change");
  console.log("PASS review dialog shows the diff");

  await click('[data-action="worktree-copy-env"]');
  await waitFor(
    () =>
      evaluate(
        `document.querySelector('[data-env-result]')?.textContent?.includes(".env") === true`,
      ),
    "env handoff result",
  );
  assert.equal(
    await readFile(join(session.worktree.path, ".env"), "utf8"),
    "TOKEN=e2e\n",
    "the checkout did not receive the project env file",
  );
  assert.equal(await readFile(join(repo, ".env"), "utf8"), "TOKEN=e2e\n");
  console.log("PASS review dialog copies the project env file");

  await click('[data-action="worktree-merge"]');
  await waitFor(
    () =>
      evaluate(`!document.querySelector('#worktree-dialog-title')`),
    "dialog closes after merge",
  );
  const merged = await readFile(join(repo, "checkout.txt"), "utf8");
  assert.equal(merged.replace(/\r\n/g, "\n"), "from the worktree\n", "merge did not write the file into the project");
  assert.equal(await readFile(join(repo, ".env"), "utf8"), "TOKEN=e2e\n");
  assert.ok(!git(["show", "--name-only", "--format=", "HEAD"]).includes(".env"), "merge committed the env file");
  await waitFor(
    async () => {
      try {
        await readFile(join(session.worktree.path, "checkout.txt"), "utf8");
        return false;
      } catch {
        return true;
      }
    },
    "checkout removed after merge",
  );
  console.log("PASS merge writes the project and removes the checkout");
} catch (error) {
  failed = true;
  console.error(error);
  console.error(output);
} finally {
  socket?.close();
  for (const entry of pending.values()) clearTimeout(entry.timer);
  if (child && child.exitCode === null) {
    const exited = once(child, "exit");
    child.kill();
    await Promise.race([exited, delay(5_000)]);
    if (process.platform !== "win32") {
      try {
        process.kill(-child.pid, "SIGKILL");
      } catch {
        // The group is already gone; that is the normal case.
      }
    }
  }
  await rm(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
process.exitCode = failed ? 1 : 0;
