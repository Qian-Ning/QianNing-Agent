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
const CODEX_TIMEOUT_MS = 120_000;
const CODEX_OUTPUT_LIMIT = 65_536;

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

function quoteCmdArg(value: string): string {
  return /[\s"&|<>^]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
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

export type CodexUsage = {
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens?: number;
  reasoningTokens?: number;
  totalTokens: number;
};

export type CodexReview = {
  ok: boolean;
  output: string;
  threadId?: string;
  usage?: CodexUsage;
  error?: string;
};

const activeCodexRuns = new Map<string, ReturnType<typeof spawn>>();
const activeExternalRuns = new Map<string, ReturnType<typeof spawn>>();

/** Kill one in-flight external turn. Returns false when it already settled. */
export function cancelCodexReview(runId: string): boolean {
  const child = activeCodexRuns.get(runId) ?? activeExternalRuns.get(runId);
  if (!child) return false;
  child.kill();
  activeCodexRuns.delete(runId);
  activeExternalRuns.delete(runId);
  return true;
}

function codexArgs(cwd: string, prompt: string, threadId?: string): string[] {
  const options = [
    "exec",
    "--json",
    "--sandbox",
    "read-only",
    "--skip-git-repo-check",
    "-C",
    cwd,
  ];
  if (threadId) return [...options, "resume", threadId, prompt];
  return [...options, prompt];
}

function codexCommand(
  executable: string,
  cwd: string,
  prompt: string,
  threadId?: string,
): { file: string; args: string[] } {
  if (process.platform === "win32" && /\.(cmd|bat)$/i.test(executable)) {
    return {
      file: process.env.ComSpec || "cmd.exe",
      args: [
        "/d",
        "/s",
        "/c",
        "call",
        quoteCmdArg(executable),
        ...codexArgs(cwd, prompt, threadId).map(quoteCmdArg),
      ],
    };
  }
  return { file: executable, args: codexArgs(cwd, prompt, threadId) };
}

function claudeArgs(prompt: string, threadId?: string): string[] {
  const args = [
    "-p",
    prompt,
    "--output-format",
    "stream-json",
    "--verbose",
    "--include-partial-messages",
    "--permission-mode",
    "plan",
  ];
  if (threadId) args.push("--resume", threadId);
  return args;
}

function claudeCommand(
  executable: string,
  prompt: string,
  threadId?: string,
): { file: string; args: string[] } {
  if (process.platform === "win32" && /\.(cmd|bat)$/i.test(executable)) {
    return {
      file: process.env.ComSpec || "cmd.exe",
      args: [
        "/d",
        "/s",
        "/c",
        "call",
        quoteCmdArg(executable),
        ...claudeArgs(prompt, threadId).map(quoteCmdArg),
      ],
    };
  }
  return { file: executable, args: claudeArgs(prompt, threadId) };
}

function claudeText(event: any): string | undefined {
  if (event?.type !== "assistant" || !Array.isArray(event.message?.content)) return undefined;
  const parts = event.message.content
    .filter((part: any) => part?.type === "text" && typeof part.text === "string")
    .map((part: any) => part.text);
  return parts.length ? parts.join("") : undefined;
}

function claudeUsage(event: any): CodexUsage | undefined {
  const usage = event?.usage;
  if (!usage || typeof usage !== "object") return undefined;
  const number = (value: unknown) => (typeof value === "number" && value > 0 ? value : 0);
  const cacheRead = number(usage.cache_read_input_tokens);
  const cacheWrite = number(usage.cache_creation_input_tokens);
  const input = number(usage.input_tokens) + cacheRead + cacheWrite;
  const output = number(usage.output_tokens);
  const reasoning = number(usage.output_tokens_details?.reasoning_tokens);
  return {
    inputTokens: input,
    outputTokens: output,
    cacheReadTokens: cacheRead || undefined,
    reasoningTokens: reasoning || undefined,
    totalTokens: input + output,
  };
}

/** Run one read-only Claude Code review in `cwd`; plan mode cannot write files. */
export async function runClaudeReview(
  cwd: string,
  prompt: string,
  onText?: (text: string) => void,
  runId?: string,
  threadId?: string,
): Promise<CodexReview> {
  const trimmed = prompt.trim();
  if (!trimmed) throw new Error("a Claude review prompt is required");
  if (threadId && !/^[A-Za-z0-9_-]{1,128}$/.test(threadId)) {
    throw new Error("invalid Claude session id");
  }
  const executable = await findExecutable("claude");
  if (!executable) throw new Error("Claude Code is not installed or not on PATH");
  const directory = await stat(cwd).catch(() => undefined);
  if (!directory?.isDirectory()) throw new Error("Claude review directory is missing");
  const { file, args } = claudeCommand(executable, trimmed, threadId);
  return new Promise((resolve) => {
    const child = spawn(file, args, {
      cwd,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: process.env,
    });
    if (runId) activeExternalRuns.set(runId, child);
    let pending = "";
    let output = "";
    let streamed = "";
    let sessionId: string | undefined = threadId;
    let usage: CodexUsage | undefined;
    let settled = false;
    let timer: NodeJS.Timeout | undefined;
    const finish = (result: CodexReview) => {
      if (settled) return;
      settled = true;
      if (runId) activeExternalRuns.delete(runId);
      if (timer) clearTimeout(timer);
      resolve(result);
    };
    const consume = (line: string) => {
      if (!line.trim()) return;
      let event: any;
      try {
        event = JSON.parse(line);
      } catch {
        return;
      }
      sessionId = event?.session_id ?? sessionId;
      const delta = event?.type === "stream_event" ? event.event?.delta?.text : undefined;
      if (typeof delta === "string" && delta) {
        streamed = `${streamed}${delta}`.slice(0, CODEX_OUTPUT_LIMIT);
        onText?.(streamed);
      }
      if (event?.type === "result" && typeof event.result === "string") {
        output = event.result.trim();
        if (output.length > CODEX_OUTPUT_LIMIT) output = output.slice(0, CODEX_OUTPUT_LIMIT);
        usage = claudeUsage(event);
        onText?.(output);
      } else {
        const text = claudeText(event);
        if (text) {
          output = text.trim();
          if (output.length > CODEX_OUTPUT_LIMIT) output = output.slice(0, CODEX_OUTPUT_LIMIT);
          onText?.(output);
        }
      }
      if (event?.type === "error" && typeof event.message === "string") {
        finish({ ok: false, output: output || streamed, threadId: sessionId, error: event.message });
      }
    };
    const collect = (chunk: Buffer) => {
      if (settled) return;
      pending += chunk.toString("utf8");
      const lines = pending.split(/\r?\n/);
      pending = lines.pop() ?? "";
      for (const line of lines) consume(line);
    };
    timer = setTimeout(() => {
      child.kill();
      finish({ ok: false, output, error: "Claude review timed out" });
    }, CODEX_TIMEOUT_MS);
    child.stdout?.on("data", collect);
    child.stderr?.on("data", collect);
    child.on("error", (error) => finish({ ok: false, output, error: error.message }));
    child.on("close", (code) => {
      if (pending) consume(pending);
      if (code !== 0) {
        finish({
          ok: false,
          output: output || streamed,
          threadId: sessionId,
          error: `Claude exited with code ${code ?? "unknown"}`,
        });
        return;
      }
      const final = output || streamed.trim();
      if (!final) {
        finish({ ok: false, output: "", threadId: sessionId, error: "Claude finished without an assistant message" });
        return;
      }
      finish({ ok: true, output: final, threadId: sessionId, usage });
    });
  });
}

function opencodeArgs(prompt: string, threadId?: string): string[] {
  const args = ["run", "--format", "json", "--agent", "plan"];
  if (threadId) args.push("--session", threadId);
  args.push(prompt);
  return args;
}

function opencodeCommand(
  executable: string,
  cwd: string,
  prompt: string,
  threadId?: string,
): { file: string; args: string[] } {
  if (process.platform === "win32" && /\.(cmd|bat)$/i.test(executable)) {
    return {
      file: process.env.ComSpec || "cmd.exe",
      args: [
        "/d",
        "/s",
        "/c",
        "call",
        quoteCmdArg(executable),
        ...opencodeArgs(prompt, threadId).map(quoteCmdArg),
      ],
    };
  }
  return { file: executable, args: opencodeArgs(prompt, threadId) };
}

/** Run one plan-agent OpenCode turn in `cwd`; no stdin and no file edits. */
export async function runOpenCodeReview(
  cwd: string,
  prompt: string,
  threadId?: string,
  onText?: (text: string) => void,
  runId?: string,
): Promise<CodexReview> {
  const trimmed = prompt.trim();
  if (!trimmed) throw new Error("an OpenCode review prompt is required");
  if (threadId && !/^[A-Za-z0-9_-]{1,128}$/.test(threadId)) {
    throw new Error("invalid OpenCode session id");
  }
  const executable = await findExecutable("opencode");
  if (!executable) throw new Error("OpenCode is not installed or not on PATH");
  const directory = await stat(cwd).catch(() => undefined);
  if (!directory?.isDirectory()) throw new Error("OpenCode review directory is missing");
  const { file, args } = opencodeCommand(executable, cwd, trimmed, threadId);
  return new Promise((resolve) => {
    const child = spawn(file, args, {
      cwd,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: process.env,
    });
    if (runId) activeExternalRuns.set(runId, child);
    let pending = "";
    let output = "";
    let sessionId: string | undefined = threadId;
    let usage: CodexUsage | undefined;
    let tokensInput = 0;
    let tokensOutput = 0;
    let tokensRead = 0;
    let tokensWrite = 0;
    let tokensReasoning = 0;
    let settled = false;
    let timer: NodeJS.Timeout | undefined;
    const finish = (result: CodexReview) => {
      if (settled) return;
      settled = true;
      if (runId) activeExternalRuns.delete(runId);
      if (timer) clearTimeout(timer);
      resolve(result);
    };
    const consume = (line: string) => {
      if (!line.trim()) return;
      let event: any;
      try {
        event = JSON.parse(line);
      } catch {
        return;
      }
      if (typeof event?.sessionID === "string") sessionId = event.sessionID;
      const text = event?.part?.text ?? event?.text;
      if (event?.type === "text" && typeof text === "string") {
        output = (output ? `${output}\n\n${text}` : text).slice(0, CODEX_OUTPUT_LIMIT);
        onText?.(output);
      }
      if (event?.type === "step_finish" && typeof event.part?.tokens === "object") {
        const tokens = event.part.tokens;
        tokensInput += Number(tokens.input) || 0;
        tokensOutput += Number(tokens.output) || 0;
        tokensRead += Number(tokens.cache?.read) || 0;
        tokensWrite += Number(tokens.cache?.write) || 0;
        tokensReasoning += Number(tokens.reasoning) || 0;
        usage = {
          inputTokens: tokensInput + tokensRead + tokensWrite,
          outputTokens: tokensOutput,
          cacheReadTokens: tokensRead || undefined,
          reasoningTokens: tokensReasoning || undefined,
          totalTokens: tokensInput + tokensRead + tokensWrite + tokensOutput,
        };
      }
      if (event?.type === "error") {
        const message =
          typeof event.error === "string"
            ? event.error
            : typeof event.error?.message === "string"
              ? event.error.message
              : "OpenCode returned an error";
        finish({ ok: false, output, threadId: sessionId, usage, error: message });
      }
    };
    const collect = (chunk: Buffer) => {
      if (settled) return;
      pending += chunk.toString("utf8");
      const lines = pending.split(/\r?\n/);
      pending = lines.pop() ?? "";
      for (const line of lines) consume(line);
    };
    timer = setTimeout(() => {
      child.kill();
      finish({ ok: false, output, threadId: sessionId, usage, error: "OpenCode review timed out" });
    }, CODEX_TIMEOUT_MS);
    child.stdout?.on("data", collect);
    child.stderr?.on("data", collect);
    child.on("error", (error) => finish({ ok: false, output, threadId: sessionId, usage, error: error.message }));
    child.on("close", (code) => {
      if (pending) consume(pending);
      if (code !== 0) {
        finish({ ok: false, output, threadId: sessionId, usage, error: `OpenCode exited with code ${code ?? "unknown"}` });
        return;
      }
      if (!output.trim()) {
        finish({ ok: false, output, threadId: sessionId, usage, error: "OpenCode finished without text" });
        return;
      }
      finish({ ok: true, output: output.trim(), threadId: sessionId, usage });
    });
  });
}

function parseCodexUsage(value: unknown): CodexUsage | undefined {
  if (!value || typeof value !== "object") return undefined;
  const raw = value as Record<string, unknown>;
  const input = Number(raw.input_tokens ?? 0) || 0;
  const output = Number(raw.output_tokens ?? 0) || 0;
  const cacheRead = Number(raw.cached_input_tokens ?? 0) || 0;
  const reasoning = Number(raw.reasoning_output_tokens ?? 0) || 0;
  return {
    inputTokens: input,
    outputTokens: output,
    ...(cacheRead ? { cacheReadTokens: cacheRead } : {}),
    ...(reasoning ? { reasoningTokens: reasoning } : {}),
    totalTokens: input + output,
  };
}

function supportedCodexVersion(version: string | undefined): boolean {
  const match = version?.match(/(\d+)\.(\d+)\.(\d+)/);
  if (!match) return false;
  const major = Number(match[1]);
  const minor = Number(match[2]);
  return major > 0 || minor >= 100;
}

/** Run one read-only Codex turn in `cwd`; no stdin and no file edits. */
export async function runCodexReview(
  cwd: string,
  prompt: string,
  threadId?: string,
  runId?: string,
  onText?: (text: string) => void,
): Promise<CodexReview> {
  const trimmed = prompt.trim();
  if (!trimmed) throw new Error("a Codex review prompt is required");
  if (threadId && !/^[A-Za-z0-9_-]{1,128}$/.test(threadId)) {
    throw new Error("invalid Codex thread id");
  }
  const executable = await findExecutable("codex");
  if (!executable) throw new Error("Codex is not installed or not on PATH");
  const descriptor = DESCRIPTORS.find((item) => item.id === "codex");
  const probe = descriptor ? await probeAdapter(descriptor) : undefined;
  if (!probe?.available || !supportedCodexVersion(probe.version)) {
    throw new Error("Codex version is not supported; update Codex and retry");
  }
  const directory = await stat(cwd).catch(() => undefined);
  if (!directory?.isDirectory()) throw new Error("Codex review directory is missing");

  const { file, args } = codexCommand(executable, cwd, trimmed, threadId);
  return new Promise((resolve) => {
    const child = spawn(file, args, {
      cwd,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: process.env,
    });
    if (runId) activeCodexRuns.set(runId, child);
    let pending = "";
    let output = "";
    let threadId: string | undefined;
    let usage: CodexUsage | undefined;
    let settled = false;
    let timer: NodeJS.Timeout | undefined;

    const finish = (result: CodexReview) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      if (runId) activeCodexRuns.delete(runId);
      resolve(result);
    };
    const consume = (line: string) => {
      if (!line.trim()) return;
      let event: any;
      try {
        event = JSON.parse(line);
      } catch {
        return;
      }
      if (event?.type === "thread.started" && typeof event.thread_id === "string") {
        threadId = event.thread_id;
      }
      const item = event?.item;
      if (
        (event?.type === "item.updated" || event?.type === "item.completed") &&
        (item?.type === "agent_message" || item?.type === "assistant_message") &&
        typeof item.text === "string"
      ) {
        output = item.text.trim();
        if (output.length > CODEX_OUTPUT_LIMIT) output = output.slice(0, CODEX_OUTPUT_LIMIT);
        onText?.(output);
      }
      if (event?.type === "turn.completed") {
        usage = parseCodexUsage(event.usage);
      }
      if (event?.type === "error" && typeof event.message === "string") {
        finish({ ok: false, output, threadId, error: event.message });
      }
    };
    const collect = (chunk: Buffer) => {
      if (settled) return;
      pending += chunk.toString("utf8");
      const lines = pending.split(/\r?\n/);
      pending = lines.pop() ?? "";
      for (const line of lines) consume(line);
    };

    timer = setTimeout(() => {
      child.kill();
      finish({ ok: false, output, threadId, error: "Codex review timed out" });
    }, CODEX_TIMEOUT_MS);
    child.stdout?.on("data", collect);
    child.stderr?.on("data", collect);
    child.on("error", (error) => finish({ ok: false, output, threadId, error: error.message }));
    child.on("close", (code) => {
      if (pending) consume(pending);
      if (code !== 0) {
        finish({
          ok: false,
          output,
          threadId,
          error: `Codex exited with code ${code ?? "unknown"}`,
        });
        return;
      }
      if (!output) {
        finish({ ok: false, output, threadId, error: "Codex finished without an assistant message" });
        return;
      }
      finish({ ok: true, output, threadId, usage });
    });
  });
}
