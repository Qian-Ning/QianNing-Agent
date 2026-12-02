#!/usr/bin/env node
/**
 * Read the skill load counts and print them as a ranking.
 *
 * Usage:
 *   pnpm skills:usage                 # default data directory
 *   pnpm skills:usage <path>          # explicit skill-usage.json
 *   pnpm skills:usage --stale-days 30 # mark skills not loaded recently
 *
 * The file counts every skill the Skill tool loads: bundled, user-authored,
 * and plugin-contributed. Nothing is uploaded; this reads a local file and
 * prints a table. A stale mark is evidence for curation, not a deletion.
 */
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
let path = join(homedir(), ".qianning-agent", "skill-usage.json");
let staleDays = 30;
for (let index = 0; index < args.length; index += 1) {
  if (args[index] === "--stale-days") {
    staleDays = Number(args[index + 1]);
    index += 1;
  } else if (!args[index].startsWith("--")) {
    path = args[index];
  }
}

let parsed;
try {
  parsed = JSON.parse(readFileSync(path, "utf8"));
} catch {
  console.log(`No usage data at ${path}`);
  console.log("Load a few skills and run this again.");
  process.exit(0);
}

const skills = parsed?.skills && typeof parsed.skills === "object" ? parsed.skills : {};
const now = Date.now();
const cutoff =
  Number.isFinite(staleDays) && staleDays >= 0 ? now - staleDays * 24 * 60 * 60 * 1000 : null;
const rows = Object.entries(skills)
  .map(([id, value]) => {
    const loads = Number(value?.loads) || 0;
    const lastLoadedAt = typeof value?.lastLoadedAt === "string" ? value.lastLoadedAt : "";
    const lastMs = Date.parse(lastLoadedAt);
    return {
      id,
      loads,
      last: lastLoadedAt ? lastLoadedAt.slice(0, 10) : "-",
      stale: cutoff !== null && Number.isFinite(lastMs) && lastMs < cutoff,
    };
  })
  .sort((left, right) => right.loads - left.loads || left.id.localeCompare(right.id));

if (rows.length === 0) {
  console.log(`No skills loaded yet (${path}).`);
  process.exit(0);
}

const width = Math.max(...rows.map((row) => row.id.length), "skill".length);
console.log(`${"skill".padEnd(width)}  loads  last loaded  stale`);
console.log(`${"-".repeat(width)}  -----  -----------  -----`);
for (const row of rows) {
  console.log(
    `${row.id.padEnd(width)}  ${String(row.loads).padStart(5)}  ${row.last.padEnd(11)}  ${row.stale ? "yes" : "no"}`,
  );
}
const stale = rows.filter((row) => row.stale).length;
console.log(
  `\n${rows.length} skills tracked · ${stale} stale over ${staleDays} days · ${path}`,
);
