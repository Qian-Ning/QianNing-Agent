#!/usr/bin/env node
/**
 * Repository guards that a size budget cannot express.
 *
 *  - Public surface: the plugin SDK index is a compatibility boundary. A
 *    top-level export present at the base revision may move and be re-exported,
 *    but it may not silently disappear.
 *  - Host fakes: a test that rewrites `process.platform` makes a platform branch
 *    look exercised while the test runs on another host. Existing fakes are a
 *    burn-down baseline; a new one needs an explicit `os-marker: ok` reason.
 *  - Retired shims: a deleted compatibility shim must not come back, and an
 *    active shim must stay declared instead of appearing as an unexplained file.
 *
 * The check reads the base revision from git, so a branch cannot make its own
 * omission look clean.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN_SDK_INDEX = "packages/plugin-sdk/src/index.ts";
const BASELINE_PATH = "scripts/repo-guards-baseline.json";
const SHIMS_PATH = "scripts/repo-guards-shims.json";
const TEST_SUFFIXES = [".test.ts", ".test.tsx", ".test.mjs", ".test.js"];
const EXCLUDED = new Set(["node_modules", "dist", "out", "target", "coverage", "build", ".git"]);

function git(args) {
  return execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trimEnd();
}

function read(relativePath) {
  return readFileSync(resolve(root, relativePath), "utf8");
}

function gitFile(revision, path) {
  try {
    return git(["show", revision + ":" + path]);
  } catch {
    return null;
  }
}

function revisionExists(revision) {
  try {
    git(["rev-parse", "--verify", revision]);
    return true;
  } catch {
    return false;
  }
}

/** Top-level names exported by a TypeScript module, including re-exports. */
export function publicExports(source) {
  const names = new Set();
  const blocks = /export\s+(?:type\s+)?\{([\s\S]*?)\}\s*(?:from\s+["'][^"']+["'])?\s*;?/g;
  for (const match of source.matchAll(blocks)) {
    for (const item of match[1].split(",")) {
      const name = item
        .trim()
        .replace(/^type\s+/, "")
        .split(/\s+as\s+/)
        .pop()
        ?.trim();
      if (name && /^[A-Za-z_$][\w$]*$/.test(name)) names.add(name);
    }
  }
  const declarations =
    /^\s*export\s+(?:declare\s+)?(?:async\s+)?(?:function|class|interface|type|const|let|var|enum)\s+([A-Za-z_$][\w$]*)/gm;
  for (const match of source.matchAll(declarations)) names.add(match[1]);
  return names;
}

/** Public names that were exported at the base and are gone now. */
export function droppedExports(before, after) {
  const current = publicExports(after);
  return [...publicExports(before)].filter((name) => !current.has(name)).sort();
}

/** Lines in a test source that fake the host platform without an opt-out. */
export function fakePlatformLines(source) {
  const patterns = [
    /\bprocess\.platform\s*=(?!=)/,
    /\bObject\.defineProperty\(\s*process\s*,\s*["']platform["']/,
    /\bvi\.spyOn\(\s*process\s*,\s*["']platform["']\s*\)[\s\S]{0,160}?mockReturnValue/,
  ];
  return source
    .split("\n")
    .map((line, index) => ({ line: index + 1, text: line.trim() }))
    .filter(({ text }) => !text.includes("os-marker: ok"))
    .filter(({ text }) => patterns.some((pattern) => pattern.test(text)));
}

function testFiles(directory) {
  const files = [];
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (EXCLUDED.has(entry.name)) continue;
      const full = join(current, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (TEST_SUFFIXES.some((suffix) => entry.name.endsWith(suffix))) {
        files.push(relative(root, full).split("\\").join("/"));
      }
    }
  };
  walk(resolve(root, directory));
  return files.sort();
}

export function scanHostFakes(files) {
  const hits = new Map();
  for (const path of files) {
    const lines = fakePlatformLines(read(path));
    if (lines.length > 0) hits.set(path, lines);
  }
  return hits;
}

export function loadBaseline() {
  if (!existsSync(resolve(root, BASELINE_PATH))) return [];
  const value = JSON.parse(read(BASELINE_PATH));
  return Array.isArray(value.osMarkerFakes) ? value.osMarkerFakes : [];
}

function loadShims() {
  if (!existsSync(resolve(root, SHIMS_PATH))) return { active: [], retired: [] };
  const value = JSON.parse(read(SHIMS_PATH));
  return {
    active: Array.isArray(value.active) ? value.active : [],
    retired: Array.isArray(value.retired) ? value.retired : [],
  };
}

function shimFailures(shims) {
  const failures = [];
  for (const path of shims.active) {
    if (!existsSync(resolve(root, path))) {
      failures.push(path + " is declared active but is missing");
    }
  }
  for (const path of shims.retired) {
    if (existsSync(resolve(root, path))) {
      failures.push(path + " is retired but has come back");
    }
  }
  const declared = new Set([...shims.active, ...shims.retired]);
  for (const path of readdirSync(resolve(root, "scripts"), { withFileTypes: true })) {
    if (!path.isFile() || !path.name.endsWith(".sh") || !path.name.includes("shim")) continue;
    const relativePath = "scripts/" + path.name;
    if (!declared.has(relativePath)) {
      failures.push(relativePath + " is an undeclared shim");
    }
  }
  return failures;
}

function parseArgs() {
  const args = process.argv.slice(2);
  let base = process.env.REPO_GUARDS_BASE || "origin/main";
  let head = process.env.REPO_GUARDS_HEAD || "HEAD";
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === "--base") base = args[++index];
    else if (args[index] === "--head") head = args[++index];
  }
  return { base, head };
}

export function main(argvBase, argvHead) {
  const base = argvBase || "origin/main";
  const head = argvHead || "HEAD";
  if (!revisionExists(base) || !revisionExists(head)) {
    console.error("repo-guards: cannot resolve " + [base, head].filter((ref) => !revisionExists(ref)).join(", "));
    return 2;
  }
  const failures = [];

  const before = gitFile(base, PLUGIN_SDK_INDEX);
  const after = read(PLUGIN_SDK_INDEX);
  if (before === null) {
    console.warn("repo-guards: base has no plugin SDK index; public-surface check skipped");
  } else {
    const dropped = droppedExports(before, after);
    if (dropped.length > 0) {
      failures.push(
        PLUGIN_SDK_INDEX +
          " drops public export(s): " +
          dropped.sort().join(", ") +
          "; move and re-export or deprecate them",
      );
    }
  }

  const baseline = new Set(loadBaseline());
  const hits = scanHostFakes(testFiles("apps").concat(testFiles("packages"), testFiles("scripts")));
  for (const [path, lines] of hits) {
    if (baseline.has(path)) continue;
    for (const { line, text } of lines) {
      failures.push(path + ":" + line + " fakes the host platform without `os-marker: ok`: " + text);
    }
  }
  for (const path of baseline) {
    if (!hits.has(path)) {
      failures.push(path + " is in the host-fake baseline but no longer fakes the platform; remove it");
    }
  }

  failures.push(...shimFailures(loadShims()));

  if (failures.length > 0) {
    console.error("Repo guards failed");
    for (const failure of failures) console.error("  " + failure);
    return 1;
  }
  console.log("repo-guards: public surface intact, no new host fakes, shims declared");
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { base, head } = parseArgs();
  process.exitCode = main(base, head);
}
