/**
 * External agent CLI detection (ADR 0354, first slice).
 *
 * This module never runs a prompt and never opens a long-lived vendor process.
 * It looks for a fixed set of executables on PATH and asks each one for its
 * version, which is the entire handshake for this slice. Capabilities are
 * declared by the adapter descriptor, not inferred from output.
 */
import { spawn } from "node:child_process";
import { constants } from "node:fs";
import { access, stat } from "node:fs/promises";
import { delimiter, join } from "node:path";

export type RuntimeAdapterId = "claude-code" | "codex" | "opencode";

export type RuntimeAdapterCapabilities = {
  tools: boolean;
  transcript: boolean;
  resume: boolean;
  images: boolean;
};

export type RuntimeAdapterDescriptor = {
  id: RuntimeAdapterId;
  name: string;
  command: string;
  capabilities: RuntimeAdapterCapabilities;
};

export type RuntimeAdapterInfo = {
  id: RuntimeAdapterId;
  name: string;
  available: boolean;
  executable?: string;
  version?: string;
  capabilities: RuntimeAdapterCapabilities;
  error?: string;
};

const DESCRIPTORS: readonly RuntimeAdapterDescriptor[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    command: "claude",
    capabilities: { tools: false, transcript: false, resume: false, images: false },
  },
  {
    id: "codex",
    name: "Codex",
    command: "codex",
    capabilities: { tools: false, transcript: false, resume: false, images: false },
  },
  {
    id: "opencode",
    name: "OpenCode",
    command: "opencode",
    capabilities: { tools: false, transcript: false, resume: false, images: false },
  },
];

const VERSION_TIMEOUT_MS = 4_000;
const VERSION_OUTPUT_LIMIT = 4_096;

function pathExtensions(): string[] {
  if (process.platform !== "win32") return [""];
  const raw = process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM";
  return raw
    .split(";")
    .map((extension) => extension.trim().toLowerCase())
    .filter(Boolean);
}

/** Resolve one fixed command name to an executable on the current PATH. */
export async function findExecutable(command: string): Promise<string | undefined> {
  const directories = (process.env.PATH || "")
    .split(delimiter)
    .map((directory) => directory.trim())
    .filter(Boolean);
  const extensions = pathExtensions();
  for (const directory of directories) {
    for (const extension of extensions) {
      const candidate = join(directory, `${command}${extension}`);
      try {
        const info = await stat(candidate);
        if (!info.isFile()) continue;
        await access(candidate, constants.X_OK);
        return candidate;
      } catch {
        // Missing, a directory, or not executable: try the next candidate.
      }
    }
  }
  return undefined;
}

function versionCommand(executable: string): { file: string; args: string[] } {
  if (process.platform === "win32" && /\.(cmd|bat)$/i.test(executable)) {
    return {
      file: process.env.ComSpec || "cmd.exe",
      args: ["/d", "/s", "/c", "call", executable, "--version"],
    };
  }
  return { file: executable, args: ["--version"] };
}

function readVersion(executable: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const { file, args } = versionCommand(executable);
    const child = spawn(file, args, {
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: process.env,
    });
    let output = "";
    let settled = false;
    let timer: NodeJS.Timeout | undefined;

    const finish = (result: { value?: string; error?: Error }) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      if (result.error) reject(result.error);
      else resolve(result.value || "");
    };
    const collect = (chunk: Buffer) => {
      if (settled) return;
      output += chunk.toString("utf8");
      if (output.length > VERSION_OUTPUT_LIMIT) {
        output = output.slice(0, VERSION_OUTPUT_LIMIT);
        child.kill();
        finish({ error: new Error("version output was too large") });
      }
    };

    timer = setTimeout(() => {
      child.kill();
      finish({ error: new Error("version check timed out") });
    }, VERSION_TIMEOUT_MS);
    child.stdout?.on("data", collect);
    child.stderr?.on("data", collect);
    child.on("error", (error) => finish({ error }));
    child.on("close", (code) => {
      if (code !== 0) {
        finish({ error: new Error(`version check exited with code ${code ?? "unknown"}`) });
        return;
      }
      const firstLine = output
        .split(/\r?\n/)
        .map((line) => line.trim())
        .find(Boolean);
      finish({ value: firstLine || "unknown" });
    });
  });
}

/** Probe one descriptor. Exported for tests; production uses the fixed list. */
export async function probeAdapter(
  descriptor: RuntimeAdapterDescriptor,
): Promise<RuntimeAdapterInfo> {
  const executable = await findExecutable(descriptor.command);
  if (!executable) {
    return {
      id: descriptor.id,
      name: descriptor.name,
      available: false,
      capabilities: descriptor.capabilities,
    };
  }
  try {
    const version = await readVersion(executable);
    return {
      id: descriptor.id,
      name: descriptor.name,
      available: true,
      executable,
      version,
      capabilities: descriptor.capabilities,
    };
  } catch (error) {
    return {
      id: descriptor.id,
      name: descriptor.name,
      available: true,
      executable,
      capabilities: descriptor.capabilities,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

/** Detect the fixed external adapters. No prompt is executed. */
export async function listRuntimeAdapters(): Promise<RuntimeAdapterInfo[]> {
  return Promise.all(DESCRIPTORS.map((descriptor) => probeAdapter(descriptor)));
}
