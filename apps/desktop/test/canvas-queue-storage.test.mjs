import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));
const {
  loadCanvasQueue,
  queueStorageKey,
  restorableQueueJobs,
  saveCanvasQueue,
} = await import("../src/features/canvas/canvas-queue-storage.ts");

const nodes = [
  { id: "a", status: "draft" },
  { id: "b", status: "failed" },
  { id: "c", status: "succeeded" },
  { id: "d", status: "partial" },
];

function job(nodeId) {
  return {
    nodeId,
    request: {
      capability: "image",
      sessionId: "session-1",
      input: { items: [{ prompt: "p" }] },
    },
  };
}

function fakeStorage() {
  const store = new Map();
  return {
    store,
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: (key) => store.delete(key),
  };
}

test("queue storage round-trips pending jobs and options", () => {
  const storage = fakeStorage();
  saveCanvasQueue(storage, "canvas-1", { jobs: [job("a"), job("b")], stopOnError: true, retryCount: 2 });

  const restored = loadCanvasQueue(storage, "canvas-1", nodes);
  assert.ok(restored);
  assert.deepEqual(restored.jobs.map((entry) => entry.nodeId), ["a", "b"]);
  assert.equal(restored.stopOnError, true);
  assert.equal(restored.retryCount, 2);
  assert.ok(queueStorageKey("canvas-1").endsWith("canvas-1"));
});

test("queue storage drops missing or already finished nodes and clamps retries", () => {
  const storage = fakeStorage();
  saveCanvasQueue(storage, "canvas-1", {
    jobs: [job("a"), job("c"), job("d"), job("missing")],
    stopOnError: false,
    retryCount: 9,
  });
  const raw = JSON.parse(storage.getItem(queueStorageKey("canvas-1")));
  raw.retryCount = 9;
  storage.setItem(queueStorageKey("canvas-1"), JSON.stringify(raw));

  const restored = loadCanvasQueue(storage, "canvas-1", nodes);
  assert.ok(restored);
  assert.deepEqual(restored.jobs.map((entry) => entry.nodeId), ["a"]);
  assert.equal(restored.retryCount, 3);
});

test("queue storage ignores malformed payloads and clears empty queues", () => {
  const storage = fakeStorage();
  assert.equal(loadCanvasQueue(storage, "canvas-1", nodes), null);
  storage.setItem(queueStorageKey("canvas-1"), "{broken");
  assert.equal(loadCanvasQueue(storage, "canvas-1", nodes), null);
  storage.setItem(queueStorageKey("canvas-1"), JSON.stringify({ version: 2, jobs: [job("a")] }));
  assert.equal(loadCanvasQueue(storage, "canvas-1", nodes), null);

  saveCanvasQueue(storage, "canvas-1", { jobs: [job("a")], stopOnError: false, retryCount: 0 });
  assert.ok(loadCanvasQueue(storage, "canvas-1", nodes));
  saveCanvasQueue(storage, "canvas-1", { jobs: [], stopOnError: false, retryCount: 0 });
  assert.equal(storage.getItem(queueStorageKey("canvas-1")), null);
});

test("queue storage tolerates blocked storage and filters restorable jobs", () => {
  const blocked = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
    removeItem: () => {
      throw new Error("blocked");
    },
  };
  assert.doesNotThrow(() =>
    saveCanvasQueue(blocked, "canvas-1", { jobs: [job("a")], stopOnError: false, retryCount: 0 }),
  );
  assert.equal(loadCanvasQueue(blocked, "canvas-1", nodes), null);
  assert.deepEqual(restorableQueueJobs([job("a"), job("c")], nodes).map((entry) => entry.nodeId), ["a"]);
});
