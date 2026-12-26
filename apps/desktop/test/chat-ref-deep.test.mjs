import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { register } from "node:module";
import test from "node:test";
register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));
const { getWorkspaceFileRefListing } = await import("../electron/main/fs-index.ts");

test("chat reference listing walks nested files beyond the composer snapshot", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "qn-ref-deep-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "packages", "app", "src", "deep"), { recursive: true });
  await writeFile(join(root, "README.md"), "root");
  await writeFile(join(root, "packages", "app", "src", "deep", "target.ts"), "export {};");
  const listing = await getWorkspaceFileRefListing(root);
  assert.ok(listing);
  assert.deepEqual(listing.map((entry) => entry.path).sort(), [
    "README.md", "packages/app/src/deep/target.ts",
  ]);
});

test("resolver falls back to the deeper listing when the composer snapshot is truncated", async () => {
  const fsIndex = await readFile(new URL("../electron/main/fs-index.ts", import.meta.url), "utf8");
  const resolver = await readFile(new URL("../electron/main/chat-ref-resolve.ts", import.meta.url), "utf8");
  assert.match(fsIndex, /export async function getWorkspaceFileRefListing/);
  assert.match(fsIndex, /REF_LISTING_MAX_ENTRIES = 50_000/);
  assert.match(resolver, /if \(!index\.truncated\)/);
  assert.match(resolver, /const deep = await getWorkspaceFileRefListing\(rootPath\);/);
  assert.match(resolver, /const files = await listRootFiles\(root.kind, root.path\);\s*if \(!files\) return null;/);
});
