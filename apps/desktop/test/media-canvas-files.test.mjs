import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { register } from "node:module";
import { tmpdir } from "node:os";
import test from "node:test";

register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));
const { createMediaCanvasDocument } = await import("@pi-desktop/shared");
const { registerMediaCanvasIpc } = await import("../electron/main/ipc/media-canvas-ipc.ts");
const { IPC } = await import("@pi-desktop/shared/protocol");

test("canvas files: export writes JSON and import validates and returns it", async (t) => {
  const stub = await import("./helpers/electron-stub.mjs");
  const originalSave = stub.dialog.showSaveDialog;
  const originalOpen = stub.dialog.showOpenDialog;
  t.after(() => {
    stub.dialog.showSaveDialog = originalSave;
    if (originalOpen === undefined) delete stub.dialog.showOpenDialog;
    else stub.dialog.showOpenDialog = originalOpen;
  });
  const root = await mkdtemp(join(tmpdir(), "canvas-files-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const file = join(root, "canvas.json");
  const handlers = new Map();
  registerMediaCanvasIpc({
    registrar: { handle: (channel, fn) => handlers.set(channel, fn) },
    getHost: () => null,
    getMainWindow: () => null,
  });

  let saveOptions = null;
  stub.dialog.showSaveDialog = async (options) => {
    saveOptions = options;
    return { canceled: false, filePath: file };
  };
  const doc = createMediaCanvasDocument({ id: "canvas-1", title: "My: Canvas", now: "2026-12-21T00:00:00.000Z" });
  const exported = await handlers.get(IPC.invoke.mediaCanvasExport)({
    fileName: doc.title,
    json: JSON.stringify(doc, null, 2),
  });
  assert.equal(exported.ok, true);
  assert.equal(exported.path, file);
  assert.equal(saveOptions.defaultPath, "My_ Canvas.json");
  assert.deepEqual(JSON.parse(await readFile(file, "utf8")), doc);

  stub.dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [file] });
  const imported = await handlers.get(IPC.invoke.mediaCanvasImport)({});
  assert.equal(imported.ok, true);
  assert.deepEqual(imported.document, doc);

  await writeFile(join(root, "wrong.json"), JSON.stringify({ schemaVersion: 999 }));
  stub.dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [join(root, "wrong.json")] });
  const rejected = await handlers.get(IPC.invoke.mediaCanvasImport)({});
  assert.equal(rejected.ok, false);
  assert.equal(rejected.document, undefined);
});
