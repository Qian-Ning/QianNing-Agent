import { describe, expect, it } from "vitest";
import { chmod, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  findExecutable,
  listRuntimeAdapters,
  probeAdapter,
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
