import assert from "node:assert/strict";
import test from "node:test";
import { createServer } from "vite";
import { fileURLToPath } from "node:url";
import { applyMediaCanvasOps, createMediaCanvasDocument } from "@pi-desktop/shared";

const NODE_COUNT = 500;
const BUDGET_MS = 1500;
const NOW = "2026-12-22T00:00:00.000Z";

function makeNode(index) {
  return {
    id: `n${index}`,
    type: index % 5 === 0 ? "video" : "image",
    x: (index % 25) * 320,
    y: Math.floor(index / 25) * 200,
    width: 240,
    height: 140,
    prompt: `needle prompt ${index} needle`,
    params: {},
    outputs: [],
    status: "draft",
    createdAt: NOW,
    updatedAt: NOW,
  };
}

test("500-node canvas helpers stay inside the performance baseline", async () => {
  const server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false },
    esbuild: { jsx: "automatic" },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const helpers = await server.ssrLoadModule("/src/features/canvas/canvas-helpers.ts");
    const { autoLayoutOps } = await server.ssrLoadModule("/src/features/canvas/canvas-layout.ts");
    const nodes = Array.from({ length: NODE_COUNT }, (_, index) => makeNode(index));
    const edges = Array.from({ length: NODE_COUNT - 1 }, (_, index) => ({
      id: `e${index}`,
      from: `n${index}`,
      to: `n${index + 1}`,
      role: "reference",
    }));
    const ids = nodes.map((node) => node.id);

    const timed = (label, run) => {
      const started = performance.now();
      const value = run();
      const elapsed = performance.now() - started;
      assert.ok(elapsed < BUDGET_MS, `${label} took ${elapsed.toFixed(1)}ms`);
      return value;
    };

    const selected = timed("nodesInRect", () =>
      helpers.nodesInRect(nodes, { x: 0, y: 0, width: 1600, height: 1200 }),
    );
    assert.ok(selected.length > 0 && selected.length < NODE_COUNT);

    assert.equal(timed("searchCanvasNodes", () => helpers.searchCanvasNodes(nodes, "needle")).length, NODE_COUNT);
    assert.equal(timed("findCanvasMatches", () => helpers.findCanvasMatches(nodes, ids, "needle")), NODE_COUNT * 2);
    assert.equal(timed("nudgeNodeOps", () => helpers.nudgeNodeOps(nodes, ids, 1, 1)).length, NODE_COUNT);

    const layout = timed("autoLayoutOps", () => autoLayoutOps(nodes, edges));
    assert.ok(layout.length <= NODE_COUNT);

    const doc = createMediaCanvasDocument({ id: "perf", title: "Perf", now: NOW });
    const filled = timed("apply 500 add_node ops", () =>
      applyMediaCanvasOps(
        doc,
        nodes.map((node) => ({ type: "add_node", node })),
      ),
    );
    const moved = timed("apply 500 move_node ops", () =>
      applyMediaCanvasOps(
        filled,
        nodes.map((node, index) => ({ type: "move_node", id: node.id, x: node.x + (index % 7), y: node.y })),
      ),
    );
    assert.equal(moved.nodes.length, NODE_COUNT);
  } finally {
    await server.close();
  }
});
