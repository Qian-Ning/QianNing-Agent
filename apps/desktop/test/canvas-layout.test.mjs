import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));
const { autoLayoutOps, autoLayoutSelectionOps } = await import("../src/features/canvas/canvas-layout.ts");

function node(id, x, y, width = 200, height = 100) {
  return { id, x, y, width, height };
}
function edge(from, to) {
  return { id: `${from}-${to}`, from, to, role: "reference" };
}
function positions(ops) {
  return new Map(ops.map((op) => [op.id, { x: op.x, y: op.y }]));
}

test("auto layout places an edge chain in columns", () => {
  const nodes = [node("a", 10, 20), node("b", 0, 0), node("c", 0, 0)];
  const layout = positions(autoLayoutOps(nodes, [edge("a", "b"), edge("b", "c")]));

  assert.deepEqual(layout.get("a"), { x: 0, y: 0 });
  assert.deepEqual(layout.get("b"), { x: 296, y: 0 });
  assert.deepEqual(layout.get("c"), { x: 592, y: 0 });
});

test("auto layout wraps isolated nodes into rows beneath connected nodes", () => {
  const nodes = [
    node("a", 0, 0),
    node("b", 0, 0),
    node("c", 0, 0),
    ...Array.from({ length: 5 }, (_, index) => node(`note-${index}`, 0, 0, 300)),
  ];
  const layout = positions(autoLayoutOps(nodes, [edge("a", "b"), edge("b", "c")]));

  assert.deepEqual(layout.get("note-0"), { x: 0, y: 196 });
  assert.deepEqual(layout.get("note-2"), { x: 792, y: 196 });
  assert.deepEqual(layout.get("note-4"), { x: 396, y: 344 });
});

test("auto layout returns no ops when every node is already in place", () => {
  assert.deepEqual(autoLayoutOps([node("solo", 12, 24)], []), []);
});

test("auto layout selection moves selected nodes and leaves others alone", () => {
  const nodes = [node("a", 500, 400), node("b", 700, 400), node("c", 900, 400)];
  const layout = positions(
    autoLayoutSelectionOps(nodes, [edge("a", "b"), edge("b", "c")], ["a", "b"]),
  );

  assert.deepEqual([...layout.keys()], ["b"]);
  assert.equal(layout.has("a"), false);
  assert.equal(layout.has("c"), false);
  assert.deepEqual(layout.get("b"), { x: 796, y: 400 });
  assert.deepEqual(autoLayoutSelectionOps(nodes, [], ["a"]), []);
});
