import assert from "node:assert/strict";
import test from "node:test";

import { droppedExports, fakePlatformLines, main, publicExports } from "../../../scripts/check-repo-guards.mjs";

test("publicExports reads direct exports and re-export aliases", () => {
  const names = publicExports(`
    export const alpha = 1;
    export function beta() {}
    export { gamma, delta as epsilon } from "./other.js";
    export type { Zeta } from "./types.js";
    export * from "./ignored.js";
  `);
  assert.deepEqual([...names].sort(), ["Zeta", "alpha", "beta", "epsilon", "gamma"]);
});

test("a public export present only at the base is a drop", () => {
  const before = "export { alpha, beta } from './x.js';";
  const after = "export { beta } from './x.js';";
  assert.deepEqual(droppedExports(before, after), ["alpha"]);
});

test("host fakes are found unless the line opts out", () => {
  const assignment = "process." + 'platform = "darwin";';
  const define = "Object.defineProperty(process, " + '"platform", { value: "win32" });';
  const optOut = "process." + 'platform = "linux"; // os-marker: ok - data-only branch';
  const hits = fakePlatformLines(
    [
      assignment,
      define,
      optOut,
      'if (process.platform === "darwin") return;',
    ].join("\n"),
  );
  assert.deepEqual(
    hits.map((hit) => hit.line),
    [1, 2],
  );
});

test("the current tree passes the repo guards", () => {
  assert.equal(main("HEAD", "HEAD"), 0);
});
