import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("agent sidecar uses the V8 default heap limit", async () => {
  const source = await readFile(new URL("../electron/main/agent-sidecar.ts", import.meta.url), "utf8");
  assert.doesNotMatch(source, /--max-old-space-size/);
  assert.match(source, /"--use-system-ca"/);
  assert.match(source, /resolveSidecarEntry\(\)/);
});
