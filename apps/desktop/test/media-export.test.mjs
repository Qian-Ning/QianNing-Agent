import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { register } from "node:module";
import { tmpdir } from "node:os";
import test from "node:test";

register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));
const { exportMediaFiles } = await import("../electron/main/services/media-export.ts");

test("batch export copies files without overwriting existing names", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "media-export-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const first = join(root, "first", "clip.png");
  const second = join(root, "second", "clip.png");
  const out = join(root, "out");
  await mkdir(join(root, "first"), { recursive: true });
  await mkdir(join(root, "second"), { recursive: true });
  await mkdir(out, { recursive: true });
  await writeFile(first, Buffer.from("first"));
  await writeFile(second, Buffer.from("second"));
  await writeFile(join(root, "out", "clip.png"), Buffer.from("existing"));

  const result = await exportMediaFiles([first, second, join(root, "missing.png")], join(root, "out"));

  assert.equal(result.exported.length, 2);
  assert.equal(result.failed, 1);
  assert.equal(await readFile(join(root, "out", "clip.png"), "utf8"), "existing");
  assert.equal(await readFile(join(root, "out", "clip (1).png"), "utf8"), "first");
  assert.equal(await readFile(join(root, "out", "clip (2).png"), "utf8"), "second");
  assert.equal(result.exported[0], join(root, "out", "clip (1).png"));
});
