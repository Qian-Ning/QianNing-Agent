/**
 * Architecture budget ceilings (ADR 0324, amending ADR 0235).
 *
 * The checker in scripts/check-architecture.mjs protects the facade paths
 * AGENTS.md section 7 names, the exemptions recorded in
 * docs/architecture/allowlist.json, and the health caps in
 * docs/architecture/policy.json. They are only real while the numbers in the
 * files agree with each other, so this test pins the agreement rather than the
 * code that reads it:
 *
 *   - every facade path AGENTS.md names is enforced by the policy,
 *   - every allowlist entry records a ceiling its file still respects,
 *   - a branch cannot raise a ceiling or inherit debt through a rewrite, and
 *   - health measurements stay meaningful for changed TypeScript.
 *
 * A drift here is silent in review: dropping a path from the checker, or
 * leaving a ceiling behind when a file grows, looks like nothing in a diff.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  allowlistFailures,
  effectiveAllowlist,
  parseNameStatus,
  policyFailures,
} from "../../../scripts/architecture/policy.mjs";
import { compareHealth, measureTypeScript } from "../../../scripts/architecture/health.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");
const read = (relative) => readFileSync(path.join(root, relative), "utf8");

const checkerSource = read("scripts/check-architecture.mjs");
const allowlist = JSON.parse(read("docs/architecture/allowlist.json"));
const policy = JSON.parse(read("docs/architecture/policy.json"));

function physicalLines(relative) {
  const text = read(relative);
  const newlines = (text.match(/\n/g) || []).length;
  return newlines + (text.length > 0 && !text.endsWith("\n") ? 1 : 0);
}

/** The facade paths named by the AGENTS.md section 7 code block. */
function agentFacadePaths() {
  const section = /Known hotspots[\s\S]*?```text\n([\s\S]*?)\n```/.exec(read("AGENTS.md"));
  assert.ok(section, "AGENTS.md section 7 must still list its facade paths in a text block");
  return section[1].split("\n").map((line) => line.trim()).filter(Boolean);
}

test("every AGENTS.md section 7 facade path is enforced by the checker", () => {
  const paths = agentFacadePaths();
  assert.equal(paths.length, 8, "section 7 names eight facade paths");
  const enforced = [
    policy.loc.mainIndex.path,
    policy.loc.appStore.path,
    ...policy.facades.map((facade) => facade.path),
  ];
  for (const relative of paths) {
    assert.ok(
      enforced.includes(relative),
      `${relative} is named in AGENTS.md section 7 but is not enforced by the policy`,
    );
  }
});

test("the checker and AGENTS.md agree on the facade ceilings it reports", () => {
  assert.ok(policy.facades.length > 0, "the policy must record facade ceilings");
  for (const { path: relative, max } of policy.facades) {
    assert.equal(typeof max, "number", `${relative} must record a numeric ceiling`);
    assert.ok(
      physicalLines(relative) <= max,
      `${relative} is past its recorded facade ceiling of ${max}`,
    );
  }
});

test("every allowlisted exemption records a ceiling its file still respects", () => {
  for (const [language, entries] of Object.entries(allowlist)) {
    for (const [relative, entry] of Object.entries(entries)) {
      assert.equal(typeof entry, "object", `${relative} (${language}) must be an object entry`);
      assert.equal(typeof entry.reason, "string", `${relative} must keep its written reason`);
      assert.ok(entry.reason.length > 0, `${relative} must keep a non-empty reason`);
      assert.equal(
        typeof entry.max,
        "number",
        `${relative} must record a \`max\` ceiling (ADR 0324)`,
      );
      assert.ok(
        physicalLines(relative) <= entry.max,
        `${relative} is past its recorded ceiling of ${entry.max}`,
      );
    }
  }
});

test("the checker enforces growth against the recorded ceiling", () => {
  // Behavioural tripwire: the failure text is the contract a reader relies on
  // when CI goes red, and its absence means the enforcement was dropped.
  assert.match(checkerSource, /grew past its recorded ceiling/);
  assert.match(checkerSource, /recorded facade ceiling/);
  assert.match(checkerSource, /without a `max` ceiling/);
});

test("a moved-unchanged exemption inherits its old cap", () => {
  const changes = parseNameStatus("R100\tpackages/old.ts\tpackages/new.ts");
  const base = { typescript: { "packages/old.ts": { reason: "debt", max: 900 } }, rust: {} };
  const current = { typescript: {}, rust: {} };
  const inherited = effectiveAllowlist(current, base, changes);
  assert.equal(inherited.typescript["packages/new.ts"].max, 900);
  assert.deepEqual(allowlistFailures(current, base, changes), []);
});

test("a renamed-and-edited file cannot inherit debt", () => {
  const changes = parseNameStatus("R080\tpackages/old.ts\tpackages/new.ts");
  const base = { typescript: { "packages/old.ts": { reason: "debt", max: 900 } }, rust: {} };
  const current = {
    typescript: { "packages/new.ts": { reason: "renamed", max: 900 } },
    rust: {},
  };
  const failures = allowlistFailures(current, base, changes);
  assert.ok(failures.some((failure) => failure.includes("new typescript exemption")));
});

test("an allowlist ceiling cannot rise above its base", () => {
  const changes = parseNameStatus("M\tpackages/debt.ts");
  const base = { typescript: { "packages/debt.ts": { reason: "debt", max: 900 } }, rust: {} };
  const current = {
    typescript: { "packages/debt.ts": { reason: "debt", max: 901 } },
    rust: {},
  };
  const failures = allowlistFailures(current, base, changes);
  assert.ok(failures.some((failure) => failure.includes("raises its typescript ceiling")));
});

test("a branch cannot raise a policy limit", () => {
  const base = {
    loc: { mainIndex: { max: 1500 }, newTypeScript: { max: 800 } },
    facades: [{ path: "a.ts", max: 10 }],
    health: { typescript: { maxFunctionLines: 300 } },
  };
  const current = {
    loc: { mainIndex: { max: 1501 }, newTypeScript: { max: 800 } },
    facades: [{ path: "a.ts", max: 10 }],
    health: { typescript: { maxFunctionLines: 300 } },
  };
  const failures = policyFailures(base, current);
  assert.ok(failures.some((failure) => failure.includes("loc.mainIndex.max")));
});

test("TypeScript health measures length, nesting, and complexity", () => {
  const source = [
    "function inspect(value: number) {",
    "  if (value > 0) {",
    "    for (let index = 0; index < value; index += 1) {",
    "      if (index % 2 === 0) return index;",
    "    }",
    "  }",
    "  return -1;",
    "}",
  ].join("\n");
  const measured = measureTypeScript("sample.ts", source);
  assert.equal(measured.error, null);
  assert.equal(measured.metrics.maxFunctionLines, 8);
  assert.equal(measured.metrics.maxNesting, 3);
  assert.ok(measured.metrics.maxComplexity >= 4);
});

test("a changed file cannot grow past its base health cap", () => {
  const base = measureTypeScript(
    "sample.ts",
    "function inspect(value) { if (value) return 1; return 0; }",
  );
  const branches = Array.from({ length: 25 }, (_, index) => `if (value === ${index}) return ${index};`);
  const current = measureTypeScript(
    "sample.ts",
    "function inspect(value) {\n" + branches.join("\n") + "\nreturn -1;\n}",
  );
  const failures = compareHealth({
    path: "sample.ts",
    current,
    base,
    targets: policy.health.typescript,
  });
  assert.ok(failures.some((failure) => failure.includes("cyclomatic complexity")));
});

test("the checker passes on the current tree", () => {
  // Runs the real checker: the ceilings above are only meaningful if it exits
  // clean on the tree they were measured from.
  const output = execFileSync(process.execPath, ["scripts/check-architecture.mjs"], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, ARCHITECTURE_BASE: "HEAD" },
  });
  assert.match(output, /Architecture check passed/);
});
