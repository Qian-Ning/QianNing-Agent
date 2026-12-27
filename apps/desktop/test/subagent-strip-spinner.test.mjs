import assert from "node:assert/strict";
import test from "node:test";
import { loadStyles } from "./helpers/styles.mjs";

const styles = await loadStyles();
const rules = [...styles.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .map((match) => ({ selector: match[1].trim().replace(/\s+/g, " "), body: match[2] }));

test("the shared tool spinner still right-aligns transcript rows", () => {
  const base = rules.find((rule) => rule.selector === ".tool-spinner");
  assert.notEqual(base, undefined);
  assert.match(base.body, /margin-left:\s*auto;/);
});

test("the subagent status strip keeps its spinner left-aligned (#2966)", () => {
  const override = rules.find((rule) => rule.selector === ".subagent-strip .tool-spinner");
  assert.notEqual(override, undefined);
  assert.match(override.body, /margin-left:\s*0;/);
});
