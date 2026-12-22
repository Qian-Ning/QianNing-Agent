import { describe, expect, it } from "vitest";

import {
  applyMediaCanvasOps,
  createMediaCanvasDocument,
  isMediaCanvasDocument,
  mediaCanvasSummary,
  type MediaCanvasDocument,
  type MediaCanvasEdge,
  type MediaCanvasNode,
} from "./media-canvas.js";

const now = "2026-12-15T00:00:00.000Z";

function node(id: string, type: "image" | "video" | "text" = "image"): MediaCanvasNode {
  return {
    id,
    type,
    x: 10,
    y: 20,
    width: 320,
    height: 320,
    prompt: "",
    params: {},
    outputs: [],
    status: "draft",
    createdAt: now,
    updatedAt: now,
  };
}

function edge(id: string, from: string, to: string, role: MediaCanvasEdge["role"]): MediaCanvasEdge {
  return { id, from, to, role };
}

function doc(): MediaCanvasDocument {
  return createMediaCanvasDocument({ id: "canvas-1", title: "My canvas", now });
}

describe("media canvas document", () => {
  it("creates an empty canvas with a default viewport", () => {
    const canvas = doc();
    expect(canvas).toMatchObject({
      schemaVersion: 1,
      id: "canvas-1",
      title: "My canvas",
      viewport: { x: 0, y: 0, k: 1 },
      revision: 0,
    });
    expect(isMediaCanvasDocument(canvas)).toBe(true);
    expect(mediaCanvasSummary(canvas)).toMatchObject({ id: "canvas-1", nodeCount: 0, revision: 0 });
  });

  it("adds nodes and connects an image reference to another image", () => {
    const next = applyMediaCanvasOps(doc(), [
      { type: "add_node", node: node("a") },
      { type: "add_node", node: node("b") },
      { type: "add_edge", edge: edge("e1", "a", "b", "reference") },
    ]);
    expect(next.nodes).toHaveLength(2);
    expect(next.edges).toEqual([edge("e1", "a", "b", "reference")]);
  });

  it("allows a first and last frame only on a video target", () => {
    const canvas = applyMediaCanvasOps(doc(), [
      { type: "add_node", node: node("first") },
      { type: "add_node", node: node("last") },
      { type: "add_node", node: node("clip", "video") },
      { type: "add_edge", edge: edge("e1", "first", "clip", "first-frame") },
      { type: "add_edge", edge: edge("e2", "last", "clip", "last-frame") },
    ]);
    expect(canvas.edges.map((entry) => entry.role)).toEqual(["first-frame", "last-frame"]);
    expect(() =>
      applyMediaCanvasOps(doc(), [
        { type: "add_node", node: node("img") },
        { type: "add_node", node: node("img2") },
        { type: "add_edge", edge: edge("e1", "img", "img2", "first-frame") },
      ]),
    ).toThrow("MEDIA_CANVAS_EDGE_INVALID");
  });

  it("requires a first frame before a last frame and rejects cycles", () => {
    const base = applyMediaCanvasOps(doc(), [
      { type: "add_node", node: node("first") },
      { type: "add_node", node: node("clip", "video") },
    ]);
    expect(() =>
      applyMediaCanvasOps(base, [
        { type: "add_edge", edge: edge("e1", "first", "clip", "last-frame") },
      ]),
    ).toThrow("MEDIA_CANVAS_FIRST_FRAME_REQUIRED");
    const images = applyMediaCanvasOps(doc(), [
      { type: "add_node", node: node("a") },
      { type: "add_node", node: node("b") },
      { type: "add_edge", edge: edge("e1", "a", "b", "reference") },
    ]);
    expect(() =>
      applyMediaCanvasOps(images, [
        { type: "add_edge", edge: edge("e2", "b", "a", "reference") },
      ]),
    ).toThrow("MEDIA_CANVAS_CYCLE");
  });

  it("limits image references and removes incident edges with a node", () => {
    let canvas = applyMediaCanvasOps(doc(), [
      { type: "add_node", node: node("target") },
      ...["a", "b", "c", "d"].map((id) => ({ type: "add_node" as const, node: node(id) })),
      ...["a", "b", "c", "d"].map((id, index) => ({
        type: "add_edge" as const,
        edge: edge(`e${index}`, id, "target", "reference" as const),
      })),
    ]);
    expect(canvas.edges).toHaveLength(4);
    expect(() =>
      applyMediaCanvasOps(canvas, [
        { type: "add_node", node: node("extra") },
        { type: "add_edge", edge: edge("e5", "extra", "target", "reference") },
      ]),
    ).toThrow("MEDIA_CANVAS_REFERENCE_LIMIT");
    canvas = applyMediaCanvasOps(canvas, [{ type: "remove_node", id: "a" }]);
    expect(canvas.edges).toHaveLength(3);
  });

  it("stores outputs and validates the primary output", () => {
    const base = applyMediaCanvasOps(doc(), [{ type: "add_node", node: node("a") }]);
    const next = applyMediaCanvasOps(base, [
      {
        type: "set_outputs",
        id: "a",
        status: "succeeded",
        generationId: "gen-1",
        primaryOutputId: "o1",
        outputs: [
          { id: "o1", libraryId: "lib-1", status: "succeeded", path: "/generated/image/one.png", url: "media-asset://library/image/one.png" },
          { id: "o2", libraryId: "lib-2", status: "failed", errorCode: "MEDIA_FAILED" },
        ],
      },
    ]);
    expect(next.nodes[0]?.outputs).toHaveLength(2);
    expect(next.nodes[0]?.primaryOutputId).toBe("o1");
    expect(() =>
      applyMediaCanvasOps(next, [
        { type: "set_outputs", id: "a", status: "succeeded", primaryOutputId: "missing", outputs: [] },
      ]),
    ).toThrow("MEDIA_CANVAS_OUTPUT_INVALID");
  });

  it("does not mutate the input document and rejects invalid viewport values", () => {
    const original = applyMediaCanvasOps(doc(), [{ type: "add_node", node: node("a") }]);
    const next = applyMediaCanvasOps(original, [{ type: "move_node", id: "a", x: 99, y: 100 }]);
    expect(original.nodes[0]?.x).toBe(10);
    expect(next.nodes[0]?.x).toBe(99);
    expect(() => applyMediaCanvasOps(next, [{ type: "set_viewport", viewport: { x: 0, y: 0, k: 0 } }])).toThrow("MEDIA_CANVAS_VIEWPORT_INVALID");
  });


  it("keeps text nodes output-free and out of edges", () => {
    const canvas = applyMediaCanvasOps(doc(), [
      { type: "add_node", node: node("note", "text") },
      { type: "add_node", node: node("img") },
    ]);
    expect(isMediaCanvasDocument(canvas)).toBe(true);
    expect(() =>
      applyMediaCanvasOps(canvas, [
        {
          type: "set_outputs",
          id: "note",
          status: "succeeded",
          outputs: [{ id: "o1", status: "succeeded", path: "/generated/image/a.png" }],
        },
      ]),
    ).toThrow("MEDIA_CANVAS_OUTPUT_INVALID");
    expect(() =>
      applyMediaCanvasOps(canvas, [
        { type: "add_edge", edge: edge("e1", "note", "img", "reference") },
      ]),
    ).toThrow("MEDIA_CANVAS_EDGE_INVALID");
    expect(
      isMediaCanvasDocument({
        ...canvas,
        nodes: canvas.nodes.map((entry) =>
          entry.id === "note" ? { ...entry, primaryOutputId: "missing" } : entry,
        ),
      }),
    ).toBe(false);
  });


  it("groups nodes into a titled frame and dissolves the group", () => {
    const base = applyMediaCanvasOps(doc(), [
      { type: "add_node", node: node("a") },
      { type: "add_node", node: node("b") },
    ]);
    const grouped = applyMediaCanvasOps(base, [
      { type: "create_group", group: { id: "group-1", title: "  Flow  " }, nodeIds: ["a", "b"] },
    ]);
    expect(grouped.groups).toEqual([{ id: "group-1", title: "Flow" }]);
    expect(grouped.nodes.every((entry) => entry.groupId === "group-1")).toBe(true);
    expect(isMediaCanvasDocument(grouped)).toBe(true);
    const renamed = applyMediaCanvasOps(grouped, [
      { type: "rename_group", id: "group-1", title: "  New name  " },
    ]);
    expect(renamed.groups).toEqual([{ id: "group-1", title: "New name" }]);
    expect(() =>
      applyMediaCanvasOps(grouped, [{ type: "rename_group", id: "missing", title: "x" }]),
    ).toThrow("MEDIA_CANVAS_GROUP_NOT_FOUND");
    const collapsed = applyMediaCanvasOps(grouped, [
      { type: "set_group_collapsed", id: "group-1", collapsed: true },
    ]);
    expect(collapsed.groups).toEqual([{ id: "group-1", title: "Flow", collapsed: true }]);
    const expanded = applyMediaCanvasOps(collapsed, [
      { type: "set_group_collapsed", id: "group-1", collapsed: false },
    ]);
    expect(expanded.groups).toEqual([{ id: "group-1", title: "Flow" }]);
    expect(() =>
      applyMediaCanvasOps(grouped, [{ type: "set_group_collapsed", id: "missing", collapsed: true }]),
    ).toThrow("MEDIA_CANVAS_GROUP_NOT_FOUND");
    const dissolved = applyMediaCanvasOps(grouped, [{ type: "remove_group", id: "group-1" }]);
    expect(dissolved.groups).toEqual([]);
    expect(dissolved.nodes.every((entry) => entry.groupId === undefined)).toBe(true);
    expect(() =>
      applyMediaCanvasOps(base, [
        { type: "create_group", group: { id: "", title: "Bad" }, nodeIds: ["a"] },
      ]),
    ).toThrow("MEDIA_CANVAS_GROUP_INVALID");
    const legacy = { ...base } as Record<string, unknown>;
    delete legacy.groups;
    expect(isMediaCanvasDocument(legacy)).toBe(true);
    expect(isMediaCanvasDocument({ ...grouped, groups: [] })).toBe(false);
  });

  it("rejects a hand-edited document with an invalid edge", () => {
    const canvas = applyMediaCanvasOps(doc(), [
      { type: "add_node", node: node("a") },
      { type: "add_node", node: node("b") },
    ]);
    const broken = {
      ...canvas,
      edges: [{ id: "e1", from: "a", to: "b", role: "first-frame" }],
    };
    expect(isMediaCanvasDocument(broken)).toBe(false);
  });
});
