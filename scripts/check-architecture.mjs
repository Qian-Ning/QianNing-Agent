#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { extname, resolve } from "node:path";

import { effectiveAllowlist, allowlistFailures, parseNameStatus, policyFailures } from "./architecture/policy.mjs";
import { compareHealth, measureTypeScript } from "./architecture/health.mjs";

const root = process.cwd();
const policyPath = "docs/architecture/policy.json";
const policy = JSON.parse(readFileSync(resolve(root, policyPath), "utf8"));
const limits = policy.loc;
const facades = policy.facades;
const sourceRoots = ["apps", "packages", "crates", "scripts"];
const sourceExtensions = new Set([".js", ".jsx", ".mjs", ".ts", ".tsx", ".rs"]);
const excludedSegments = new Set([
  ".git",
  "node_modules",
  "dist",
  "out",
  "release",
  "target",
  "coverage",
]);

function git(args) {
  return execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trimEnd();
}

function isSourcePath(filePath) {
  const segments = filePath.split("/");
  if (
    segments.some((segment) => excludedSegments.has(segment)) ||
    !sourceRoots.some(
      (sourceRoot) => filePath === sourceRoot || filePath.startsWith(sourceRoot + "/"),
    )
  ) {
    return false;
  }
  return sourceExtensions.has(extname(filePath));
}

function trackedSourceFiles() {
  return git(["ls-files", "-co", "--exclude-standard"])
    .split("\n")
    .filter(Boolean)
    .filter(isSourcePath)
    // A tracked path removed in the working tree is not a file to measure; CI
    // never sees one, but a local run before the deletion is staged would.
    .filter((filePath) => existsSync(resolve(root, filePath)));
}

function locFor(filePath) {
  const text = readFileSync(resolve(root, filePath), "utf8");
  const newlineCount = (text.match(/\n/g) || []).length;
  return newlineCount + (text.length > 0 && !text.endsWith("\n") ? 1 : 0);
}

function collectMetrics(filePaths) {
  return filePaths
    .map((path) => ({ path, loc: locFor(path) }))
    .sort((left, right) => right.loc - left.loc || left.path.localeCompare(right.path));
}

function parseArgs() {
  const args = process.argv.slice(2);
  let base = process.env.ARCHITECTURE_BASE || "origin/main";
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === "--base") {
      base = args[index + 1];
      index += 1;
    }
  }
  return { base };
}

function revisionExists(revision) {
  try {
    git(["rev-parse", "--verify", revision]);
    return true;
  } catch {
    return false;
  }
}

function fallbackBase() {
  for (const revision of ["origin/main", "main"]) {
    if (revisionExists(revision)) return git(["rev-parse", revision]);
  }
  try {
    return git(["rev-parse", "HEAD^"]);
  } catch {
    return null;
  }
}

function collectChanges(base) {
  if (!base) return parseNameStatus("");
  return parseNameStatus(
    git(["diff", "--name-status", "-M50%", "--diff-filter=AMRC", base]),
  );
}

function readAllowlist() {
  const path = resolve(root, "docs/architecture/allowlist.json");
  if (!existsSync(path)) return { typescript: {}, rust: {} };
  const value = JSON.parse(readFileSync(path, "utf8"));
  return {
    typescript: value.typescript || {},
    rust: value.rust || {},
  };
}

function readAllowlistAt(revision) {
  if (!revision) return null;
  try {
    const value = JSON.parse(git(["show", revision + ":docs/architecture/allowlist.json"]));
    return {
      typescript: value.typescript || {},
      rust: value.rust || {},
    };
  } catch {
    return null;
  }
}

function readPolicyAt(revision) {
  if (!revision) return null;
  try {
    return JSON.parse(git(["show", revision + ":" + policyPath]));
  } catch {
    return null;
  }
}

function allowlistReason(entries, path) {
  const value = entries[path];
  if (typeof value === "string") return value;
  if (value && typeof value.reason === "string") return value.reason;
  return null;
}

function allowlistCeiling(entries, path) {
  const value = entries[path];
  if (value && typeof value.max === "number") return value.max;
  return null;
}

function formatEntry(entry) {
  return entry.path + " (" + entry.loc + " LOC)";
}

const { base: requestedBase } = parseArgs();
const base = revisionExists(requestedBase) ? requestedBase : fallbackBase();
if (requestedBase && requestedBase !== base) {
  console.warn(
    "Architecture base " +
      requestedBase +
      " is unavailable; comparing added files with " +
      (base || "no base") +
      ".",
  );
}

const metrics = collectMetrics(trackedSourceFiles());
const byPath = new Map(metrics.map((entry) => [entry.path, entry]));
const allowlist = readAllowlist();
const basePolicy = readPolicyAt(base);
const baseAllowlist = readAllowlistAt(base);
const changes = collectChanges(base);
const effective = effectiveAllowlist(allowlist, baseAllowlist, changes);
const failures = [
  ...policyFailures(basePolicy, policy),
  ...allowlistFailures(allowlist, baseAllowlist, changes),
];

const counts = new Map([
  [">500", metrics.filter((entry) => entry.loc > 500).length],
  [">1000", metrics.filter((entry) => entry.loc > 1_000).length],
  [">2000", metrics.filter((entry) => entry.loc > 2_000).length],
]);

for (const { path, max } of [limits.mainIndex, limits.appStore]) {
  const entry = byPath.get(path);
  if (!entry) {
    failures.push(path + " is missing");
  } else if (entry.loc > max) {
    failures.push(path + " is " + entry.loc + " LOC; maximum is " + max);
  }
}

const largeRust = metrics.filter(
  (entry) => extname(entry.path) === ".rs" && entry.loc > limits.rust.max,
);
for (const entry of largeRust) {
  if (!allowlistReason(effective.rust, entry.path)) {
    failures.push(
      formatEntry(entry) +
        " exceeds the Rust limit; add a documented entry with a `max` ceiling to docs/architecture/allowlist.json",
    );
  }
}

// An exemption is a bounded debt, not a blank cheque: every allowlisted file
// must record the size it was exempted at, and may not grow past it. Inherited
// entries are included so a moved-unchanged file keeps its cap.
for (const [language, entries] of Object.entries(effective)) {
  for (const path of Object.keys(entries)) {
    const entry = byPath.get(path);
    if (!entry) continue;
    const ceiling = allowlistCeiling(entries, path);
    if (ceiling === null) {
      failures.push(
        path +
          " is exempted (" +
          language +
          ") without a `max` ceiling; record the exempted size in docs/architecture/allowlist.json",
      );
    } else if (entry.loc > ceiling) {
      failures.push(
        formatEntry(entry) + " grew past its recorded ceiling of " + ceiling + " LOC",
      );
    }
  }
}

// AGENTS.md section 7 facades: thin by contract, so any growth is a failure.
for (const { path, max } of facades) {
  const entry = byPath.get(path);
  if (!entry) {
    failures.push(path + " is missing");
  } else if (entry.loc > max) {
    failures.push(
      path + " is " + entry.loc + " LOC; its recorded facade ceiling is " + max,
    );
  }
}

const newFiles = changes.newPaths.filter(isSourcePath);
const newTypeScriptFiles = newFiles.filter((path) =>
  [".ts", ".tsx"].includes(extname(path)),
);
const largeNewTypeScript = newTypeScriptFiles
  .map((path) => byPath.get(path))
  .filter(
    (entry) =>
      entry &&
      [".ts", ".tsx"].includes(extname(entry.path)) &&
      entry.loc > limits.newTypeScript.max &&
      !entry.path.endsWith(".d.ts"),
  );
for (const entry of largeNewTypeScript) {
  if (!allowlistReason(effective.typescript, entry.path)) {
    failures.push(
      formatEntry(entry) +
        " is a new TypeScript source file over " +
        limits.newTypeScript.max +
        " LOC; add a documented entry to docs/architecture/allowlist.json",
    );
  }
}

const largeNewRust = newFiles
  .map((path) => byPath.get(path))
  .filter(
    (entry) =>
      entry &&
      extname(entry.path) === ".rs" &&
      entry.loc > limits.newRust.max,
  );
for (const entry of largeNewRust) {
  failures.push(
    formatEntry(entry) +
      " is a new Rust source file over " +
      limits.newRust.max +
      " LOC; split it before landing",
  );
}

const healthTargets = policy.health?.typescript;
if (healthTargets) {
  const healthFiles = new Map();
  for (const path of changes.newPaths) healthFiles.set(path, null);
  for (const path of changes.modified) healthFiles.set(path, path);
  for (const rename of changes.renamed) {
    healthFiles.set(rename.to, rename.similarity === 100 ? rename.from : null);
  }
  for (const [path, basePath] of healthFiles) {
    if (!isSourcePath(path) || ![".ts", ".tsx"].includes(extname(path))) continue;
    if (path.endsWith(".d.ts")) continue;
    const current = measureTypeScript(path, readFileSync(resolve(root, path), "utf8"));
    let baseMetrics = null;
    if (basePath) {
      try {
        baseMetrics = measureTypeScript(
          basePath,
          git(["show", base + ":" + basePath]),
        );
      } catch {
        baseMetrics = null;
      }
    }
    failures.push(
      ...compareHealth({
        path,
        current,
        base: baseMetrics,
        targets: healthTargets,
      }),
    );
  }
}

console.log("Architecture metrics");
console.log("Source files: " + metrics.length);
console.log("Total LOC: " + metrics.reduce((total, entry) => total + entry.loc, 0));
console.log("");
console.log("Largest 30 source files");
for (const entry of metrics.slice(0, 30)) {
  console.log("  " + formatEntry(entry));
}
console.log("");
console.log("LOC thresholds");
for (const threshold of [">500", ">1000", ">2000"]) {
  console.log("  " + threshold + ": " + counts.get(threshold));
}
console.log("");
console.log("Enforced limits");
console.log(
  "  " +
    limits.mainIndex.path +
    ": " +
    byPath.get(limits.mainIndex.path)?.loc +
    " / " +
    limits.mainIndex.max,
);
console.log(
  "  " +
    limits.appStore.path +
    ": " +
    byPath.get(limits.appStore.path)?.loc +
    " / " +
    limits.appStore.max,
);
console.log("  New TS/TSX limit: " + limits.newTypeScript.max + " LOC");
console.log("  New Rust limit: " + limits.newRust.max + " LOC");
console.log("  Rust limit: " + limits.rust.max + " LOC");
console.log(
  "  Rust exemptions: " +
    largeRust.filter((entry) => allowlistReason(effective.rust, entry.path)).length,
);
console.log("  Facade ceilings: " + facades.length + " paths");
for (const { path, max } of facades) {
  console.log("    " + path + ": " + byPath.get(path)?.loc + " / " + max);
}
const boundedDebt = Object.entries(effective).flatMap(([language, entries]) =>
  Object.keys(entries)
    .map((path) => ({ language, path, ceiling: allowlistCeiling(entries, path) }))
    .filter((item) => item.ceiling !== null),
);
console.log(
  "  Recorded debt ceilings: " +
    boundedDebt.length +
    "/" +
    Object.values(effective).reduce((total, entries) => total + Object.keys(entries).length, 0),
);
console.log(
  "  New TS/TSX files checked: " +
    (base ? newTypeScriptFiles.length : "skipped; no usable base"),
);
console.log("  Base: " + (base || "none"));

if (largeNewTypeScript.length > 0) {
  console.log("");
  console.log("New large TS/TSX files");
  for (const entry of largeNewTypeScript) console.log("  " + formatEntry(entry));
}

if (failures.length > 0) {
  console.error("");
  console.error("Architecture check failed");
  for (const failure of failures) console.error("  " + failure);
  process.exitCode = 1;
} else {
  console.log("");
  console.log("Architecture check passed");
}
