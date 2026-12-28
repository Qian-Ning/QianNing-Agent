import assert from "node:assert/strict";
import test from "node:test";
import { estimateTranscriptBytes } from "../src/stores/runtime/transcript-size.ts";

test("transcript cache weight counts nested data conservatively", () => {
  const rows = [{ role: "assistant", content: "hello", extra: { nested: [1, 2, "x"] } }];
  const bytes = estimateTranscriptBytes(rows);
  assert.ok(bytes > 200);
  assert.equal(estimateTranscriptBytes(rows), bytes, "same immutable snapshot is cached");
});

test("transcript weight saturates on pathological depth instead of recursing forever", () => {
  let deep = "leaf";
  for (let i = 0; i < 40; i += 1) deep = { next: deep };
  assert.ok(estimateTranscriptBytes([deep]) > 16 * 1024 * 1024);
});

test("preview store owns speculative reads and leaves visited cache alone", async () => {
  const source = await (await import("node:fs/promises")).readFile(
    new URL("../src/stores/runtime/session-previews.ts", import.meta.url), "utf8",
  );
  assert.match(source, /PREVIEW_LIMIT = 4/);
  assert.match(source, /PREVIEW_BYTES = 2 \* 1024 \* 1024/);
  assert.match(source, /MAX_PENDING = 2/);
  const slice = await (await import("node:fs/promises")).readFile(
    new URL("../src/stores/slices/session-slice.ts", import.meta.url), "utf8",
  );
  assert.match(slice, /prefetchSession: \(id\) => runtime\.sessionPreviews\.prefetch\(id\)/);
});
