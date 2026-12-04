import assert from "node:assert/strict";
import { test } from "node:test";

import { isSkillResourcePath, scanSkillResource } from "./check-skill-resources.mjs";

const path = "examples/plugins/demo/skills/demo/scripts/run.ts";

test("accepts a string that merely names a dangerous module", () => {
  assert.deepEqual(scanSkillResource(path, 'const label = "child_process";\n'), []);
});

test("accepts an ordinary module import", () => {
  assert.deepEqual(scanSkillResource(path, 'import { readFile } from "node:fs/promises";\n'), []);
});

test("rejects child_process, vm, and worker_threads imports", () => {
  for (const moduleName of ["child_process", "vm", "worker_threads"]) {
    const problems = scanSkillResource(path, `import { x } from "${moduleName}";\n`);
    assert.equal(problems.length, 1);
    assert.match(problems[0], new RegExp(moduleName));
  }
});

test("rejects require with a computed module name", () => {
  const problems = scanSkillResource(path, "const name = 'child_' + 'process'; require(name);\n");
  assert.equal(problems.length, 1);
  assert.match(problems[0], /computed module/);
});

test("rejects eval, Function, and process.env", () => {
  const problems = scanSkillResource(
    path,
    "eval('1'); new Function('return 1'); const value = process.env.API_KEY;\n",
  );
  assert.equal(problems.length, 3);
  assert.match(problems[0], /eval/);
  assert.match(problems[1], /Function/);
  assert.match(problems[2], /process\.env/);
});

test("accepts process.env in a comment or string", () => {
  assert.deepEqual(
    scanSkillResource(path, '// process.env is not read here\nconst label = "process.env";\n'),
    [],
  );
});

test("only discovers code under a skills directory", () => {
  assert.equal(isSkillResourcePath("apps/desktop/resources/skills/demo/Tool.ts"), true);
  assert.equal(isSkillResourcePath("packages/shared/src/skill.ts"), false);
  assert.equal(isSkillResourcePath("docs/spec/07-plugins/17-skill-authoring.md"), false);
});
