import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { planWorktreePrepare } from "../electron/main/ipc/worktree-prepare.ts";

async function withCheckout(files, fn) {
  const directory = await mkdtemp(join(tmpdir(), "qn-worktree-prepare-"));
  try {
    for (const [name, contents] of Object.entries(files)) {
      await writeFile(join(directory, name), contents);
    }
    return await fn(directory);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

test("pnpm wins when several node lockfiles exist and lifecycle scripts stay off", async () => {
  await withCheckout({ "pnpm-lock.yaml": "lockfileVersion: 9\n", "package-lock.json": "{}" }, (checkout) => {
    const plan = planWorktreePrepare(checkout);
    assert.equal(plan.manager, "pnpm");
    assert.deepEqual(plan.args, ["install", "--frozen-lockfile", "--ignore-scripts"]);
    assert.equal(String(plan.args.join(" ")).includes("--ignore-scripts"), true);
  });
});

test("yarn berry uses immutable and skip-build instead of classic flags", async () => {
  await withCheckout({ "yarn.lock": "", ".yarnrc.yml": "nodeLinker: node-modules\n" }, (checkout) => {
    const plan = planWorktreePrepare(checkout);
    assert.equal(plan.manager, "yarn");
    assert.deepEqual(plan.args, ["install", "--immutable", "--mode=skip-build"]);
  });
});

test("non-node projects use fetch-only or download-only commands", async () => {
  await withCheckout({ "Cargo.lock": "" }, (checkout) => {
    const plan = planWorktreePrepare(checkout);
    assert.equal(plan.manager, "cargo");
    assert.deepEqual(plan.args, ["fetch", "--locked"]);
  });
  await withCheckout({ "go.sum": "" }, (checkout) => {
    const plan = planWorktreePrepare(checkout);
    assert.equal(plan.manager, "go");
    assert.deepEqual(plan.args, ["mod", "download"]);
  });
});

test("python projects stay on the manual path", async () => {
  await withCheckout({ "uv.lock": "", "pyproject.toml": "[project]\n" }, (checkout) => {
    assert.equal(planWorktreePrepare(checkout), null);
  });
  await withCheckout({ "poetry.lock": "", "pyproject.toml": "[tool.poetry]\n" }, (checkout) => {
    assert.equal(planWorktreePrepare(checkout), null);
  });
});

test("an unrecognised checkout reports that there is nothing to prepare", async () => {
  await withCheckout({}, (checkout) => {
    assert.equal(planWorktreePrepare(checkout), null);
  });
});
