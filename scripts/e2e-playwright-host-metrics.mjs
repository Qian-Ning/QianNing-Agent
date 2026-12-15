#!/usr/bin/env node
/**
 * Window-level E2E for the Connections host metrics line, driven by Playwright's
 * Electron harness. Only the preload IPC boundary is a fixture; the component,
 * i18n catalog, and timer are the real renderer code.
 *
 * Prereqs: `pnpm build:js`.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

import { _electron as electron } from "playwright-core";
import { desktopPaths, resolveElectronBinary } from "./e2e/boot.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(root, "packages/agent-runtime/package.json"));
const { build } = require("esbuild");
const { appDir } = desktopPaths(root);
const electronBinary = process.env.PI_DESKTOP_ELECTRON_BIN || resolveElectronBinary(root).electronBinary;
const temp = mkdtempSync(join(tmpdir(), "pi-host-metrics-pw-"));

try {
  await build({
    entryPoints: [join(root, "scripts/e2e/host-metrics.tsx")],
    outfile: join(temp, "renderer.js"),
    bundle: true,
    platform: "browser",
    format: "esm",
    jsx: "automatic",
    define: { "process.env.NODE_ENV": '"production"' },
    alias: {
      "@pi-desktop/i18n": join(root, "packages/i18n/src/index.ts"),
      react: join(root, "apps/desktop/node_modules/react"),
      "react-dom": join(root, "apps/desktop/node_modules/react-dom"),
    },
    nodePaths: [join(root, "apps/desktop/node_modules")],
  });
  writeFileSync(
    join(temp, "index.html"),
    `<!doctype html><html><meta charset="utf-8"><body><div id="root"></div><script type="module" src="renderer.js"></script></body></html>`,
  );
  writeFileSync(
    join(temp, "main.cjs"),
    `const { app, BrowserWindow } = require("electron");
const path = require("node:path");
app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 560, height: 180, show: false });
  await win.loadFile(path.join(__dirname, "index.html"));
});`,
  );

  const app = await electron.launch({
    executablePath: electronBinary,
    args: [join(temp, "main.cjs")],
    cwd: appDir,
    env: { ...process.env, ELECTRON_RUN_AS_NODE: "" },
  });
  try {
    const page = await app.firstWindow();
    await page.waitForSelector('[data-testid="host-metrics"]', { timeout: 20_000 });
    const first = await page.textContent('[data-testid="host-metrics"]');
    assert.match(first ?? "", /1 clients · 1 sessions · 0 queued · 0 pending · 188 MB/);
    await page.waitForFunction(
      () => document.querySelector('[data-testid="host-metrics"]')?.textContent?.includes("2 sessions"),
      undefined,
      { timeout: 15_000 },
    );
    const second = await page.textContent('[data-testid="host-metrics"]');
    assert.match(second ?? "", /2 sessions/);
    console.log("PASS playwright-host-metrics-window — " + second);
  } finally {
    await app.close();
  }
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 8, retryDelay: 100 });
}
