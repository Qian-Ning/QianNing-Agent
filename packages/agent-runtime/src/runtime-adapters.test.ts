import { describe, expect, it } from "vitest";
import { chmod, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  findExecutable,
  listRuntimeAdapters,
  probeAdapter,
  runClaudeReview,
  runCodexReview,
  runOpenCodeReview,
  type RuntimeAdapterDescriptor,
} from "./runtime-adapters.js";

describe("external runtime adapter detection", () => {
  it("reports the fixed adapter list even when nothing is installed", async () => {
    const adapters = await listRuntimeAdapters();
    expect(adapters.map((adapter) => adapter.id)).toEqual([
      "claude-code",
      "codex",
      "opencode",
    ]);
    for (const adapter of adapters) {
      expect(typeof adapter.available).toBe("boolean");
      expect(adapter.capabilities.tools).toBe(false);
    }
  });

  it("resolves a command on PATH without a shell", async () => {
    const directory = await mkdtemp(join(tmpdir(), "qn-adapter-path-"));
    const previous = process.env.PATH;
    const name = `qn-adapter-${process.pid}-${Date.now()}`;
    const file = join(directory, process.platform === "win32" ? `${name}.cmd` : name);
    try {
      await writeFile(
        file,
        process.platform === "win32" ? "@echo off\r\necho 9.9.9\r\n" : "#!/bin/sh\necho 9.9.9\n",
      );
      await chmod(file, 0o755);
      process.env.PATH = `${directory}${process.platform === "win32" ? ";" : ":"}${previous ?? ""}`;
      expect(await findExecutable(name)).toBe(file);

      const descriptor: RuntimeAdapterDescriptor = {
        id: "codex",
        name: "Probe",
        command: name,
        capabilities: { tools: false, transcript: false, resume: false, images: false },
      };
      const result = await probeAdapter(descriptor);
      expect(result).toMatchObject({ available: true, executable: file, version: "9.9.9" });
    } finally {
      process.env.PATH = previous;
      await rm(directory, { recursive: true, force: true });
    }
  });

  it("does not claim a missing command is available", async () => {
    const descriptor: RuntimeAdapterDescriptor = {
      id: "opencode",
      name: "Missing",
      command: "qn-adapter-definitely-missing",
      capabilities: { tools: false, transcript: false, resume: false, images: false },
    };
    const result = await probeAdapter(descriptor);
    expect(result.available).toBe(false);
    expect(result.executable).toBeUndefined();
  });
});

describe("codex review", () => {
  it("runs a read-only JSONL turn and returns the final message", async () => {
    const directory = await mkdtemp(join(tmpdir(), "qn-codex-"));
    const previous = process.env.PATH;
    const script = process.platform === "win32" ? "codex.cmd" : "codex";
    const file = join(directory, script);
    const jsonl = [
      '{"type":"thread.started","thread_id":"thread-1"}',
      '{"type":"turn.started"}',
      '{"type":"item.updated","item":{"type":"agent_message","text":"The review"}}',
      '{"type":"item.updated","item":{"type":"agent_message","text":"The review is clean."}}',
      '{"type":"item.completed","item":{"type":"agent_message","text":"The review is clean."}}',
      '{"type":"turn.completed","usage":{"input_tokens":100,"cached_input_tokens":40,"output_tokens":20,"reasoning_output_tokens":5}}',
    ];
    const argsFile = join(directory, "args.txt");
    const version =
      process.platform === "win32"
        ? `if "%~1"=="--version" (\r\necho codex-cli 0.172.0\r\nexit /b 0\r\n)\r\n`
        : `if [ "$1" = "--version" ]; then echo "codex-cli 0.172.0"; exit 0; fi\n`;
    const body =
      process.platform === "win32"
        ? `@echo off\r\n${version}echo %* > "${argsFile}"\r\n${jsonl.map((line) => `echo ${line}`).join("\r\n")}\r\n`
        : `#!/bin/sh\n${version}printf '%s\\n' "$@" > "${argsFile}"\n${jsonl.map((line) => `echo '${line}'`).join("\n")}\n`;
    try {
      await writeFile(file, body);
      await chmod(file, 0o755);
      process.env.PATH = `${directory}${process.platform === "win32" ? ";" : ":"}${previous ?? ""}`;
      const streamed: string[] = [];
      const result = await runCodexReview(
        directory,
        "Review the uncommitted changes",
        undefined,
        "run-1",
        (text) => streamed.push(text),
      );
      expect(streamed).toContain("The review");
      expect(streamed.at(-1)).toBe("The review is clean.");
      expect(result).toMatchObject({
        ok: true,
        output: "The review is clean.",
        threadId: "thread-1",
        usage: {
          inputTokens: 100,
          outputTokens: 20,
          cacheReadTokens: 40,
          reasoningTokens: 5,
          totalTokens: 120,
        },
      });
      const args = await readFile(argsFile, "utf8");
      expect(args).toContain("--sandbox");
      expect(args).toContain("read-only");
      expect(args).toContain("--skip-git-repo-check");
      expect(args).toContain("Review the uncommitted changes");

      const resumed = await runCodexReview(directory, "Follow up", "thread-1");
      expect(resumed).toMatchObject({ ok: true, output: "The review is clean." });
      const resumeArgs = await readFile(argsFile, "utf8");
      expect(resumeArgs).toContain("resume");
      expect(resumeArgs).toContain("thread-1");
      expect(resumeArgs).toContain("Follow up");
      await expect(runCodexReview(directory, "Follow up", "bad id; rm -rf")).rejects.toThrow(
        /invalid Codex thread id/,
      );
    } finally {
      process.env.PATH = previous;
      await rm(directory, { recursive: true, force: true });
    }
  });

  it("rejects a missing directory before spawning", async () => {
    await expect(runCodexReview(join(tmpdir(), "qn-codex-missing-dir"), "Review")).rejects.toThrow(
      /directory is missing|not installed/,
    );
  });
});

describe("claude review", () => {
  it("runs a plan-mode JSONL turn, resumes its session and reports usage", async () => {
    const directory = await mkdtemp(join(tmpdir(), "qn-claude-"));
    const previous = process.env.PATH;
    const script = process.platform === "win32" ? "claude.cmd" : "claude";
    const file = join(directory, script);
    const argsFile = join(directory, "args.txt");
    const jsonl = [
      '{"type":"system","subtype":"init","session_id":"claude-1"}',
      '{"type":"stream_event","event":{"delta":{"text":"Claude "}}}',
      '{"type":"stream_event","event":{"delta":{"text":"review"}}}',
      '{"type":"assistant","message":{"content":[{"type":"text","text":"Claude review"}]}}',
      '{"type":"result","result":"Claude review done.","session_id":"claude-1","usage":{"input_tokens":10,"output_tokens":4,"cache_read_input_tokens":90,"cache_creation_input_tokens":5}}',
    ];
    const body =
      process.platform === "win32"
        ? `@echo off\r\necho %* > "${argsFile}"\r\n${jsonl.map((line) => `echo ${line}`).join("\r\n")}\r\n`
        : `#!/bin/sh\nprintf '%s\\n' "$@" > "${argsFile}"\n${jsonl.map((line) => `echo '${line}'`).join("\n")}\n`;
    try {
      await writeFile(file, body);
      await chmod(file, 0o755);
      process.env.PATH = `${directory}${process.platform === "win32" ? ";" : ":"}${previous ?? ""}`;
      const streamed: string[] = [];
      const result = await runClaudeReview(
        directory,
        "Review the diff",
        (text) => streamed.push(text),
        "run-1",
        "claude-1",
      );
      expect(result).toMatchObject({
        ok: true,
        output: "Claude review done.",
        threadId: "claude-1",
        usage: { inputTokens: 105, outputTokens: 4, cacheReadTokens: 90, totalTokens: 109 },
      });
      expect(streamed).toContain("Claude review");
      const args = await readFile(argsFile, "utf8");
      expect(args).toContain("--resume");
      expect(args).toContain("claude-1");
    } finally {
      process.env.PATH = previous;
      await rm(directory, { recursive: true, force: true });
    }
  });
});

describe("opencode review", () => {
  it("runs a plan-agent JSONL turn and returns accumulated text", async () => {
    const directory = await mkdtemp(join(tmpdir(), "qn-opencode-"));
    const previous = process.env.PATH;
    const script = process.platform === "win32" ? "opencode.cmd" : "opencode";
    const file = join(directory, script);
    const jsonl = [
      '{"type":"step_start","sessionID":"oc-1"}',
      '{"type":"text","part":{"text":"Open"}}',
      '{"type":"text","part":{"text":"Code review."}}',
      '{"type":"step_finish","sessionID":"oc-1","part":{"tokens":{"input":20,"output":5,"reasoning":2,"cache":{"read":30,"write":1}}}}',
    ];
    const body =
      process.platform === "win32"
        ? `@echo off\r\n${jsonl.map((line) => `echo ${line}`).join("\r\n")}\r\n`
        : `#!/bin/sh\n${jsonl.map((line) => `echo '${line}'`).join("\n")}\n`;
    try {
      await writeFile(file, body);
      await chmod(file, 0o755);
      process.env.PATH = `${directory}${process.platform === "win32" ? ";" : ":"}${previous ?? ""}`;
      const result = await runOpenCodeReview(directory, "Review the diff");
      expect(result).toMatchObject({
        ok: true,
        output: "Open\n\nCode review.",
        threadId: "oc-1",
        usage: { inputTokens: 51, outputTokens: 5, cacheReadTokens: 30, reasoningTokens: 2, totalTokens: 56 },
      });
    } finally {
      process.env.PATH = previous;
      await rm(directory, { recursive: true, force: true });
    }
  });
});
