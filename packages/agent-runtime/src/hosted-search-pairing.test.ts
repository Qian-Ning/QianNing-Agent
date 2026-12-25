import { describe, expect, it, vi } from "vitest";
import type { Message } from "@earendil-works/pi-ai";
import { convertToLlm } from "./pi-runtime-messages.js";

const usage = {
  input: 1, output: 1, cacheRead: 0, cacheWrite: 0, totalTokens: 2,
  cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
};
function assistant(content: unknown[], stopReason = "toolUse"): Message {
  return {
    role: "assistant", content, api: "anthropic-messages", provider: "anthropic",
    model: "claude-test", usage, stopReason, timestamp: 2,
  } as unknown as Message;
}
const searchUse = {
  type: "hostedSearch", phase: "server_tool_use", blockId: "srv_1",
  name: "web_search", input: { query: "fixture" },
};
const searchResult = {
  type: "hostedSearch", phase: "web_search_tool_result", blockId: "srv_1",
  wire: { type: "web_search_tool_result", tool_use_id: "srv_1", content: [] },
};
const toolCall = { type: "toolCall", id: "toolu_1", name: "read", arguments: { path: "a.txt" } };

function withWarnings<T>(run: () => T): { result: T; warnings: unknown[][] } {
  const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
  try { return { result: run(), warnings: spy.mock.calls }; } finally { spy.mockRestore(); }
}

describe("unpaired hosted-search blocks at the provider request boundary", () => {
  it("drops a server_tool_use that ended without its result block", () => {
    const turn = [
      { role: "user", content: "check the docs", timestamp: 1 },
      assistant([searchUse, { type: "text", text: "" }, toolCall]),
    ] as unknown as Parameters<typeof convertToLlm>[0];
    const { result, warnings } = withWarnings(() => convertToLlm(turn));
    const blocks = (result[1] as { content: unknown[] }).content;
    expect(blocks).toEqual([{ type: "text", text: "" }, toolCall]);
    expect(warnings).toHaveLength(1);
    expect(String(warnings[0]?.[0])).not.toContain("fixture");
  });

  it("drops a result whose search block is missing", () => {
    const messages = [assistant([searchResult, { type: "text", text: "answer" }], "stop")];
    const { result, warnings } = withWarnings(() => convertToLlm(messages as unknown as Parameters<typeof convertToLlm>[0]));
    expect((result[0] as { content: unknown[] }).content).toEqual([{ type: "text", text: "answer" }]);
    expect(warnings).toHaveLength(1);
  });

  it("leaves paired searches, single-block phases, and non-assistant messages untouched", () => {
    const openAiSearch = {
      type: "hostedSearch", phase: "web_search_call", blockId: "ws_1",
      wire: { type: "web_search_call", id: "ws_1", status: "completed" },
    };
    const paired = assistant([searchUse, searchResult, { type: "text", text: "answer" }], "stop");
    const single = assistant([openAiSearch, { type: "text", text: "answer" }], "stop");
    const user = { role: "user", content: "question", timestamp: 1 } as unknown as Message;
    const { result, warnings } = withWarnings(() => convertToLlm([paired, single, user] as unknown as Parameters<typeof convertToLlm>[0]));
    expect(result[0]).toBe(paired);
    expect(result[1]).toBe(single);
    expect(result[2]).toBe(user);
    expect(warnings).toHaveLength(0);
  });

  it("drops both halves when block ids do not match", () => {
    const resultMismatch = { ...searchResult, blockId: "srv_2" };
    const messages = [assistant([searchUse, resultMismatch, { type: "text", text: "answer" }], "stop")];
    const { result, warnings } = withWarnings(() => convertToLlm(messages as unknown as Parameters<typeof convertToLlm>[0]));
    expect((result[0] as { content: unknown[] }).content).toEqual([{ type: "text", text: "answer" }]);
    expect(warnings).toHaveLength(1);
  });

  it("drops an orphan across separate assistant messages independently", () => {
    const first = assistant([searchUse, searchResult, { type: "text", text: "one" }], "stop");
    const second = assistant([searchUse, { type: "text", text: "two" }], "stop");
    const { result, warnings } = withWarnings(() => convertToLlm([first, second] as unknown as Parameters<typeof convertToLlm>[0]));
    expect(result[0]).toBe(first);
    expect((result[1] as { content: unknown[] }).content).toEqual([{ type: "text", text: "two" }]);
    expect(warnings).toHaveLength(1);
  });
});
