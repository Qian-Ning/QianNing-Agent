import { describe, expect, it, vi } from "vitest";
import {
  createAssistantMessageEventStream,
  type AssistantMessage,
} from "@earendil-works/pi-ai";
import { classifyAgentError, type ClassifiedAgentError } from "./agent-errors.js";
import { classifyProviderError, createProviderRetryStream } from "./provider-retry.js";

const model = {
  id: "model",
  api: "openai-completions",
  provider: "provider",
  reasoning: false,
  input: ["text"],
  cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
  contextWindow: 32_000,
  maxTokens: 4_000,
  baseUrl: "https://provider.invalid/v1",
} as any;
const context = { messages: [], tools: [] };

function failedStream(errorMessage: string): ReturnType<typeof createAssistantMessageEventStream> {
  const stream = createAssistantMessageEventStream();
  const error: AssistantMessage = {
    role: "assistant",
    content: [],
    api: "openai-completions",
    provider: "provider",
    model: "model",
    usage: {
      input: 0, output: 0, cacheRead: 0, cacheWrite: 0, totalTokens: 0,
      cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
    },
    stopReason: "error",
    errorMessage,
    timestamp: Date.now(),
  };
  queueMicrotask(() => {
    stream.push({ type: "error", reason: "error", error });
    stream.end(error);
  });
  return stream;
}

describe("deterministic client request errors", () => {
  it.each([
    new TypeError("e.addEventListener is not a function"),
    new TypeError("Cannot read properties of undefined (reading 'stream')"),
    new TypeError("stream is not a function"),
    new TypeError("upstream is not a function"),
    new TypeError("Invalid URL"),
    new TypeError("Cannot read properties of undefined", {
      cause: Object.assign(new Error("upstream"), { status: 502 }),
    }),
    new RangeError("Maximum call stack size exceeded"),
    new ReferenceError("foo is not defined"),
    new URIError("URI malformed"),
    new EvalError("invalid eval"),
  ])("classifies JS runtime error instances as non-retriable: %s", (error) => {
    expect(classifyAgentError(error)).toMatchObject({
      code: "PROVIDER_ERROR",
      retriable: false,
    });
  });

  it.each([
    "e.addEventListener is not a function",
    "TypeError: e.addEventListener is not a function",
    "Connection error.: e.addEventListener is not a function",
    "Connection error.: TypeError: Invalid URL",
    "Connection error.: foo is not defined",
    "Cannot read properties of undefined (reading 'stream')",
    "response.closed is not a function",
    "RangeError: Invalid count value",
    "Invalid time value",
    "URI malformed",
    "Converting circular structure to JSON",
    { role: "assistant", stopReason: "error", errorMessage: "upstream is not a function" },
  ])("classifies flattened JS runtime errors as non-retriable: %j", (input) => {
    const classified = classifyAgentError(input);
    expect(classified).toMatchObject({ code: "PROVIDER_ERROR", retriable: false });
    expect(classified.details?.providerStatus).toBeUndefined();
  });

  it.each([
    "Unsupported Google thinking level mapping for google/gemini-3.1-pro-preview: xhigh -> null",
    "Vertex AI requires a project ID. Set GOOGLE_CLOUD_PROJECT/GCLOUD_PROJECT or pass project in options.",
    "Invalid Azure OpenAI base URL: not-a-url",
    'Provider openai has no API implementation for "unknown"',
  ])("classifies deterministic adapter validation errors as non-retriable: %s", (message) => {
    for (const input of [message, new Error(message), { role: "assistant", stopReason: "error", errorMessage: message }, `502: ${message}`]) {
      expect(classifyAgentError(input)).toMatchObject({ code: "PROVIDER_ERROR", retriable: false });
    }
  });

  it.each([
    "No API key for provider: google",
    'No API key provided for provider "pi"',
    "No credentials for provider: google",
  ])("classifies missing local credentials as non-retriable unauthorized: %s", (message) => {
    expect(classifyAgentError(new Error(message))).toMatchObject({
      code: "PROVIDER_UNAUTHORIZED",
      retriable: false,
    });
  });

  it("ignores loose mid-string status codes on deterministic JS runtime errors", () => {
    for (const error of [
      new TypeError("obj.fn(503) is not a function"),
      new TypeError("Failed to parse URL from http://host/(502)"),
    ]) {
      const classified = classifyAgentError(error);
      expect(classified).toMatchObject({ code: "PROVIDER_ERROR", retriable: false });
      expect(classified.details?.providerStatus).toBeUndefined();
    }
  });

  it.each([
    "e.addEventListener is not a function",
    "Connection error.: Cannot read properties of undefined (reading 'stream')",
    "upstream is not a function",
    "Unsupported Google thinking level mapping: xhigh -> null",
  ])("does not retry a deterministic pre-stream error even with a 429 status: %s", async (errorMessage) => {
    let attempt = 0;
    const claim = vi.fn((error: ClassifiedAgentError) =>
      error.retriable && attempt < 10 ? ++attempt : undefined,
    );
    const sleep = vi.fn(async () => undefined);
    const createStream = vi.fn(() => failedStream(errorMessage));
    const stream = createProviderRetryStream(model, context, {}, createStream, {
      claim,
      sleep,
      headers: () => undefined,
      status: () => 429,
    });
    const events: AssistantMessage[] = [];
    for await (const event of stream) {
      if (event.type === "error") events.push(event.error);
    }
    const result = await stream.result();
    expect(events).toHaveLength(1);
    expect(events[0].errorMessage).toBe(errorMessage);
    expect(result.errorMessage).toBe(errorMessage);
    expect(createStream).toHaveBeenCalledTimes(1);
    expect(sleep).not.toHaveBeenCalled();
    expect(claim).toHaveBeenCalledWith(expect.objectContaining({ retriable: false }), "request");
    expect(classifyProviderError(result, 429)).toMatchObject({ code: "PROVIDER_ERROR", retriable: false });
  });

  it("still retries a genuine 429 body containing seems-like text", async () => {
    const errorMessage = '{"error":{"message":"Account quota is not defined"}}';
    let attempt = 0;
    const claim = vi.fn((error: ClassifiedAgentError) => error.retriable && attempt === 0 ? ++attempt : undefined);
    const sleep = vi.fn(async () => undefined);
    const createStream = vi.fn(() => failedStream(errorMessage));
    const stream = createProviderRetryStream(model, context, {}, createStream, {
      claim, sleep, headers: () => undefined, status: () => 429,
    });
    const result = await stream.result();
    expect(createStream).toHaveBeenCalledTimes(2);
    expect(sleep).toHaveBeenCalledTimes(1);
    expect(result.errorMessage).toBe(`429: ${errorMessage}`);
  });
});
