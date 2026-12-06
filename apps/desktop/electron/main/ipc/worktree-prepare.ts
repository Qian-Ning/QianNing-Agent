import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { promisify } from "node:util";

/** Fixed package-manager commands the dialog may run in a worktree. */
type PreparePlan = {
  manager: string;
  args: string[];
  lockfile: string;
};

const PREPARE_TIMEOUT_MS = 15 * 60 * 1000;
const PREPARE_MAX_BUFFER = 4 * 1024 * 1024;

const NODE_PLANS: readonly PreparePlan[] = [
  { manager: "pnpm", args: ["install", "--frozen-lockfile", "--ignore-scripts"], lockfile: "pnpm-lock.yaml" },
  { manager: "npm", args: ["ci", "--ignore-scripts"], lockfile: "package-lock.json" },
  { manager: "yarn", args: ["install", "--frozen-lockfile", "--ignore-scripts"], lockfile: "yarn.lock" },
  { manager: "bun", args: ["install", "--frozen-lockfile", "--ignore-scripts"], lockfile: "bun.lockb" },
  { manager: "bun", args: ["install", "--frozen-lockfile", "--ignore-scripts"], lockfile: "bun.lock" },
];

const OTHER_PLANS: readonly PreparePlan[] = [
  { manager: "cargo", args: ["fetch", "--locked"], lockfile: "Cargo.lock" },
  { manager: "go", args: ["mod", "download"], lockfile: "go.sum" },
];

const execFileAsync = promisify(execFile) as (
  file: string,
  args: readonly string[],
  options: {
    cwd: string;
    timeout: number;
    maxBuffer: number;
    windowsHide: boolean;
  },
) => Promise<{ stdout: string; stderr: string }>;

function yarnArgs(checkout: string): string[] {
  // Yarn Berry uses --immutable and a skip-build mode; classic uses the flags below.
  return existsSync(join(checkout, ".yarnrc.yml"))
    ? ["install", "--immutable", "--mode=skip-build"]
    : ["install", "--frozen-lockfile", "--ignore-scripts"];
}

/** Pick the first fixed plan whose lockfile exists in the checkout. */
export function planWorktreePrepare(checkout: string): PreparePlan | null {
  for (const plan of [...NODE_PLANS, ...OTHER_PLANS]) {
    if (!existsSync(join(checkout, plan.lockfile))) continue;
    if (plan.manager === "yarn") return { ...plan, args: yarnArgs(checkout) };
    return plan;
  }
  return null;
}

/**
 * Run dependency installation for a checkout. The command and flags are a
 * built-in allowlist; a repository cannot choose or extend them. Lifecycle
 * scripts stay disabled so a fresh checkout cannot execute project code merely
 * because the user asked for dependencies. Python and other managers whose
 * install normally runs build backends are deliberately absent from this list;
 * those projects keep the manual Open checkout path.
 */
export async function prepareWorktree(
  checkout: string,
): Promise<{ command: string; output: string }> {
  const plan = planWorktreePrepare(checkout);
  if (!plan) {
    throw new Error(
      "No supported lockfile found; only Node, Cargo and Go can install automatically. Open the checkout for other projects.",
    );
  }
  const command = `${plan.manager} ${plan.args.join(" ")}`;
  const file = process.platform === "win32" ? "cmd.exe" : plan.manager;
  const args =
    process.platform === "win32"
      ? ["/d", "/s", "/c", command]
      : plan.args;
  const { stdout, stderr } = await execFileAsync(file, args, {
    cwd: checkout,
    timeout: PREPARE_TIMEOUT_MS,
    maxBuffer: PREPARE_MAX_BUFFER,
    windowsHide: true,
  });
  return { command, output: `${stdout}${stderr}`.trim() };
}
