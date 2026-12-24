/**
 * The canvas helper layer: library entry to node conversion, edge role
 * inference, and viewport fitting. Loaded through the same Vite SSR harness as
 * the transcript tests so the assertions read the real TypeScript module.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createServer } from "vite";
import { fileURLToPath } from "node:url";
import { applyMediaCanvasOps, createMediaCanvasDocument, isMediaCanvasDocument } from "@pi-desktop/shared";

const entry = {
  id: "lib-1",
  capability: "image",
  path: "C:/data/library/image/one.png",
  url: "media-asset://library/image/one.png",
  thumbUrl: "media-asset://library/image/thumbs/one.png",
  status: "succeeded",
  prompt: "a quiet room",
  providerId: "provider-1",
  modelId: "image-model",
  size: "1024x1024",
  createdAt: "2026-12-15T00:00:00.000Z",
};

test("library entries become image or video nodes with library references", async () => {
  const server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false },
    esbuild: { jsx: "automatic" },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { nodeFromLibrary, nodeSizeFor, placementPoint } = await server.ssrLoadModule(
      "/src/features/canvas/canvas-helpers.ts",
    );
    const node = nodeFromLibrary(entry, { x: 10.4, y: 20.6 }, "2026-12-15T00:00:00.000Z");
    assert.equal(node.type, "image");
    assert.equal(node.x, 10);
    assert.equal(node.y, 21);
    assert.equal(node.prompt, "a quiet room");
    assert.deepEqual(node.model, { providerId: "provider-1", modelId: "image-model" });
    assert.equal(node.outputs.length, 1);
    assert.equal(node.outputs[0].libraryId, "lib-1");
    assert.equal(node.outputs[0].thumbUrl, entry.thumbUrl);
    assert.equal(node.primaryOutputId, node.outputs[0].id);
    assert.equal(node.status, "succeeded");

    const video = nodeFromLibrary(
      { ...entry, id: "lib-2", capability: "video", thumbUrl: undefined, url: "media-asset://library/video/two.mp4" },
      { x: 0, y: 0 },
      "2026-12-15T00:00:00.000Z",
    );
    assert.equal(video.type, "video");
    assert.equal(video.outputs[0].url, "media-asset://library/video/two.mp4");
    assert.equal(nodeSizeFor(entry).width, 320);
    assert.ok(nodeSizeFor({ ...entry, capability: "video" }).height > 200);
    const placed = placementPoint([node], { x: 500, y: 400 }, 320, 376);
    assert.equal(placed.x, 500 - 160 + 34);
    assert.equal(placed.y, 400 - 188);
  } finally {
    await server.close();
  }
});

test("edge roles infer image references and video frame order", async () => {
  const server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false },
    esbuild: { jsx: "automatic" },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { edgeRoleFor, fitViewport, nodeFromLibrary, screenToWorld } = await server.ssrLoadModule(
      "/src/features/canvas/canvas-helpers.ts",
    );
    const document = createMediaCanvasDocument({
      id: "canvas-1",
      title: "Board",
      now: "2026-12-15T00:00:00.000Z",
    });
    document.nodes = [
      { ...nodeFromLibrary(entry, { x: 0, y: 0 }, "2026-12-15T00:00:00.000Z"), id: "img-a" },
      { ...nodeFromLibrary(entry, { x: 400, y: 0 }, "2026-12-15T00:00:00.000Z"), id: "img-b" },
      { ...nodeFromLibrary({ ...entry, id: "lib-3", capability: "video" }, { x: 800, y: 0 }, "2026-12-15T00:00:00.000Z"), id: "clip" },
    ];
    assert.equal(edgeRoleFor(document, "img-a", "img-b"), "reference");
    assert.equal(edgeRoleFor(document, "img-a", "clip"), "first-frame");
    document.edges.push({ id: "edge-1", from: "img-a", to: "clip", role: "first-frame" });
    assert.equal(edgeRoleFor(document, "img-b", "clip"), "last-frame");
    assert.equal(edgeRoleFor(document, "clip", "img-a"), null);
    assert.equal(edgeRoleFor(document, "img-a", "img-a"), null);

    const viewport = fitViewport(document.nodes, 1000, 700);
    assert.ok(viewport.k > 0 && viewport.k <= 1.2);
    const world = screenToWorld({ x: 500, y: 350 }, viewport);
    assert.ok(world.x > 0 && world.x < 1000);
    assert.deepEqual(screenToWorld({ x: 10, y: 20 }, { x: 10, y: 20, k: 2 }), { x: 0, y: 0 });
  } finally {
    await server.close();
  }
});

test("canvas nodes become the same workbench request as the generation page", async () => {
  const server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false },
    esbuild: { jsx: "automatic" },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { buildCanvasGenerationRequest, buildCanvasQueue, canvasModelOptions } = await server.ssrLoadModule(
      "/src/features/canvas/canvas-generation.ts",
    );
    const {
      addNodeSelection,
      alignNodeOps,
      cloneCanvasEdges,
      cloneCanvasNode,
      cloneCanvasParams,
      autoGrowTextHeight,
      canvasNodeKeyAction,
      clampCanvasNodeSize,
      collapsedGroupIds,
      createGroupOps,
      deriveDraftFromImage,
      findCanvasMatches,
      formatMediaDimensions,
      formatMediaDuration,
      groupMemberIds,
      mergeCanvasOps,
      nextDialogFocusIndex,
      replaceCanvasPromptOps,
      nudgeNodeOps,
      searchCanvasNodes,
      toggleGroupCollapsedOps,
      visibleCanvasNodes,
      removeGroupOps,
      selectedGroupIds,
      textPromptOps,
      succeededOutputPaths,
      draftNode,
      draftNodeAt,
      duplicateCanvasDocument,
      edgeRolesFor,
      filterCanvasProjects,
      fitViewport,
      fitViewportForSelection,
      missingLibraryOutputs,
      moveNodeOps,
      nodesInRect,
      nodeFromLibrary,
      previewSources,
      primaryOutputOf,
      rectFromPoints,
      recoverInterruptedNodes,
      snapDragMoves,
      snapNodePosition,
      textDropTarget,
      toggleNodeSelection,
    } = await server.ssrLoadModule("/src/features/canvas/canvas-helpers.ts");
    const document = createMediaCanvasDocument({
      id: "canvas-2",
      title: "Generate",
      now: "2026-12-15T00:00:00.000Z",
    });
    const source = nodeFromLibrary(entry, { x: 0, y: 0 }, "2026-12-15T00:00:00.000Z");
    source.id = "source";
    const note = draftNode("text", { x: 4, y: 5 }, "2026-12-15T00:00:00.000Z");
    assert.equal(note.type, "text");
    assert.equal(note.width, 280);
    assert.equal(note.height, 160);
    assert.deepEqual(note.outputs, []);
    const placedNote = draftNodeAt(document, "text", { width: 1000, height: 800 }, "2026-12-15T00:00:00.000Z", { x: 300, y: 200 });
    assert.equal(placedNote.x, 160);
    assert.equal(placedNote.y, 120);
    const dupTarget = createMediaCanvasDocument({ id: "copy-1", title: "Copy", now: "2026-12-15T00:00:00.000Z" });
    const duplicated = duplicateCanvasDocument(
      { ...document, nodes: [source], revision: 1 },
      { ...dupTarget, revision: 3 },
    );
    assert.equal(duplicated.id, "copy-1");
    assert.equal(duplicated.title, "Copy");
    assert.equal(duplicated.revision, 3);
    assert.equal(duplicated.nodes.length, 1);
    assert.notEqual(duplicated.nodes[0], source);
    assert.equal(duplicated.nodes[0].id, source.id);

    const groupedDoc = {
      ...document,
      nodes: [
        { ...source, groupId: "group-1" },
        { ...note, id: "note-2", groupId: "group-1" },
      ],
      groups: [{ id: "group-1", title: "Group 1" }],
    };
    assert.deepEqual(selectedGroupIds(groupedDoc.nodes, [source.id]), ["group-1"]);
    assert.deepEqual(groupMemberIds(groupedDoc.nodes, "group-1"), [source.id, "note-2"]);
    assert.deepEqual(groupMemberIds(groupedDoc.nodes, "missing"), []);
    const collapsedDoc = {
      ...groupedDoc,
      groups: [{ id: "group-1", title: "Group 1", collapsed: true }],
    };
    assert.deepEqual([...collapsedGroupIds(collapsedDoc)], ["group-1"]);
    assert.deepEqual(visibleCanvasNodes(collapsedDoc, collapsedGroupIds(collapsedDoc)), []);
    assert.deepEqual(toggleGroupCollapsedOps(collapsedDoc, "group-1"), [
      { type: "set_group_collapsed", id: "group-1", collapsed: false },
    ]);
    assert.deepEqual(toggleGroupCollapsedOps(collapsedDoc, "missing"), []);
    const searchable = [
      { ...source, id: "hero", title: "Hero shot", prompt: "red car" },
      { ...note, id: "sky", title: "", prompt: "blue sky" },
    ];
    assert.deepEqual(searchCanvasNodes(searchable, " ").map((node) => node.id), []);
    assert.deepEqual(searchCanvasNodes(searchable, "HERO").map((node) => node.id), ["hero"]);
    assert.deepEqual(searchCanvasNodes(searchable, "sky").map((node) => node.id), ["sky"]);
    assert.deepEqual(searchCanvasNodes(searchable, "blue").map((node) => node.id), ["sky"]);
    assert.equal(formatMediaDimensions(1280, 720), "1280 × 720");
    assert.equal(formatMediaDimensions(0, 720), "");
    assert.equal(formatMediaDuration(65), "1:05");
    assert.equal(formatMediaDuration(65.4), "1:05");
    assert.equal(formatMediaDuration(3661), "1:01:01");
    assert.equal(formatMediaDuration(-1), "");
    assert.equal(nextDialogFocusIndex(0, -1, false), -1);
    assert.equal(nextDialogFocusIndex(3, -1, false), 0);
    assert.equal(nextDialogFocusIndex(3, -1, true), 2);
    assert.equal(nextDialogFocusIndex(3, 2, false), 0);
    assert.equal(nextDialogFocusIndex(3, 0, true), 2);
    assert.equal(nextDialogFocusIndex(3, 1, false), 2);
    const replaceDoc = {
      ...document,
      nodes: [
        { ...source, id: "p1", prompt: "red red sky" },
        { ...note, id: "p2", prompt: "red moon" },
      ],
    };
    assert.equal(findCanvasMatches(replaceDoc.nodes, ["p1"], "red"), 2);
    assert.equal(findCanvasMatches(replaceDoc.nodes, ["p1", "p2"], "red"), 3);
    assert.equal(findCanvasMatches(replaceDoc.nodes, ["p1"], ""), 0);
    const replaced = replaceCanvasPromptOps(replaceDoc, ["p1"], "red", "blue");
    assert.equal(replaced.replaced, 2);
    assert.equal(replaced.ops[0].type, "update_node");
    assert.equal(replaced.ops[0].patch.prompt, "blue blue sky");
    assert.deepEqual(replaceCanvasPromptOps(replaceDoc, ["p1"], "", "x"), { ops: [], replaced: 0 });
    const mergeTarget = { ...document, nodes: [{ ...source, id: "t1", x: 500, y: 50 }], edges: [], groups: [] };
    const mergeIncoming = {
      ...document,
      nodes: [
        { ...source, id: "m1", x: 10, y: 20, groupId: "mg" },
        { ...source, id: "m2", x: 10, y: 180, prompt: "second image", groupId: "mg" },
      ],
      edges: [{ id: "me", from: "m1", to: "m2", role: "reference" }],
      groups: [{ id: "mg", title: "Merged", collapsed: true }],
    };
    const mergeOps = mergeCanvasOps(mergeTarget, mergeIncoming);
    assert.ok(mergeOps.some((op) => op.type === "add_node"));
    assert.ok(mergeOps.some((op) => op.type === "create_group"));
    assert.ok(mergeOps.some((op) => op.type === "set_group_collapsed"));
    assert.ok(mergeOps.some((op) => op.type === "add_edge"));
    const merged = applyMediaCanvasOps(mergeTarget, mergeOps);
    assert.equal(isMediaCanvasDocument(merged), true);
    assert.equal(merged.nodes.length, 3);
    assert.equal(merged.nodes.find((node) => node.id === "t1")?.x, 500);
    assert.notEqual(merged.nodes.find((node) => node.id !== "t1")?.groupId, "mg");
    assert.equal(merged.groups?.[0]?.collapsed, true);
    assert.equal(merged.edges.length, 1);
    assert.deepEqual(mergeCanvasOps(mergeTarget, { ...document, nodes: [], edges: [], groups: [] }), []);
    assert.deepEqual(nudgeNodeOps([source, note], [source.id], 5, -2), [
      { type: "move_node", id: source.id, x: source.x + 5, y: source.y - 2 },
    ]);

    const createOps = createGroupOps(groupedDoc, [source.id, "note-2"], "New group");
    assert.equal(createOps.length, 1);
    assert.equal(createOps[0].type, "create_group");
    assert.deepEqual(removeGroupOps(groupedDoc, [source.id]).map((op) => op.type), ["remove_group"]);
    const dupWithGroup = duplicateCanvasDocument(groupedDoc, dupTarget);
    assert.deepEqual(dupWithGroup.groups, [{ id: "group-1", title: "Group 1" }]);
    assert.notEqual(dupWithGroup.groups?.[0], groupedDoc.groups[0]);

    assert.deepEqual(
      succeededOutputPaths({
        outputs: [
          { id: "1", status: "succeeded", path: "a.png" },
          { id: "2", status: "failed", path: "b.png" },
          { id: "3", status: "succeeded", path: "a.png" },
          { id: "4", status: "succeeded", path: "c.png" },
        ],
      }),
      ["a.png", "c.png"],
    );
    assert.equal(canvasNodeKeyAction("Enter", "image"), "preview");
    assert.equal(canvasNodeKeyAction("Enter", "text"), "edit");
    assert.equal(canvasNodeKeyAction(" ", "video"), "select");
    assert.equal(canvasNodeKeyAction("a", "image"), null);
    assert.equal(autoGrowTextHeight("short", 280, 160), 160);
    assert.ok(autoGrowTextHeight("line\n".repeat(12), 280, 160) > 160);
    assert.ok(autoGrowTextHeight("word ".repeat(60), 160, 160) >= autoGrowTextHeight("word ".repeat(60), 800, 160));
    assert.equal(autoGrowTextHeight("x".repeat(10000), 280, 160), 1600);
    const textNode = { id: "note", width: 280, height: 160 };
    assert.equal(textPromptOps(textNode, "hi").length, 1);
    assert.equal(textPromptOps(textNode, "line\n".repeat(12))[1]?.type, "resize_node");
    assert.deepEqual(clampCanvasNodeSize(10, 99999), { width: 160, height: 1600 });
    assert.deepEqual(clampCanvasNodeSize(480.4, 320.6), { width: 480, height: 321 });

    const paramsSource = { count: 2, durationSeconds: 5, frameFields: { first: "image", last: "tail" } };
    const paramsCopy = cloneCanvasParams(paramsSource);
    assert.deepEqual(paramsCopy, paramsSource);
    assert.notEqual(paramsCopy, paramsSource);
    assert.notEqual(paramsCopy.frameFields, paramsSource.frameFields);

    const target = draftNode("image", { x: 400, y: 0 }, "2026-12-15T00:00:00.000Z");
    target.id = "target";
    target.prompt = "  a quiet room, morning light  ";
    target.params = { count: 2, size: "1024x1024" };
    document.nodes = [source, target];
    document.edges = [{ id: "e1", from: "source", to: "target", role: "reference" }];

    const imagePlan = buildCanvasGenerationRequest(document, target, "session-1");
    assert.equal(imagePlan.error, undefined);
    assert.equal(imagePlan.request.capability, "image");
    assert.equal(imagePlan.request.sessionId, "session-1");
    assert.deepEqual(imagePlan.request.input, {
      items: [
        {
          prompt: "a quiet room, morning light",
          count: 2,
          size: "1024x1024",
          images: [entry.path],
        },
      ],
    });

    const queue = buildCanvasQueue(
      { ...document, nodes: [...document.nodes, note, { ...target, id: "target-2" }] },
      ["target-2", "note", "target"],
      "session-1",
    );
    assert.deepEqual(queue.map((job) => job.nodeId), ["target-2", "target"]);
    assert.equal(queue[0].request.sessionId, "session-1");

    const first = { ...source, id: "first" };
    const last = { ...source, id: "last" };
    const clip = draftNode("video", { x: 800, y: 0 }, "2026-12-15T00:00:00.000Z");
    clip.id = "clip";
    clip.prompt = "the same room at night";
    clip.params = { count: 1, durationSeconds: 5 };
    document.nodes = [first, last, clip];
    document.edges = [
      { id: "e1", from: "first", to: "clip", role: "first-frame" },
      { id: "e2", from: "last", to: "clip", role: "last-frame" },
    ];
    const videoPlan = buildCanvasGenerationRequest(document, clip, "");
    assert.deepEqual(videoPlan.request.input, {
      items: [
        {
          prompt: "the same room at night",
          count: 1,
          durationSeconds: 5,
          image: entry.path,
          lastFrame: entry.path,
        },
      ],
    });

    clip.prompt = "   ";
    assert.equal(buildCanvasGenerationRequest(document, clip, "").error, "MEDIA_CANVAS_PROMPT_REQUIRED");

    const providers = [
      {
        id: "p1",
        name: "Provider",
        enabled: true,
        authKind: "api_key",
        hasSecret: true,
        models: [{ id: "image-model" }, { id: "video-model" }],
      },
    ];
    const options = canvasModelOptions(providers, "image", null);
    assert.deepEqual(options.map((option) => option.modelId), ["image-model"]);

    source.generationId = "gen-old";
    const cloned = cloneCanvasNode(source, "copy", "2026-12-15T01:00:00.000Z");
    assert.equal(cloned.id, "copy");
    assert.equal(cloned.x, source.x + 40);
    assert.equal(cloned.y, source.y + 40);
    assert.equal(cloned.generationId, undefined);
    assert.notEqual(cloned.outputs[0], source.outputs[0]);
    assert.equal(primaryOutputOf(cloned).id, source.primaryOutputId);
    source.generationId = undefined;

    const copiedEdges = cloneCanvasEdges(
      [
        { id: "e1", from: "source", to: "target", role: "reference" },
        { id: "e2", from: "source", to: "outside", role: "reference" },
      ],
      new Map([[
        "source",
        "copy-source",
      ], [
        "target",
        "copy-target",
      ]]),
    );
    assert.equal(copiedEdges.length, 1);
    assert.equal(copiedEdges[0].from, "copy-source");
    assert.equal(copiedEdges[0].to, "copy-target");
    assert.equal(copiedEdges[0].role, "reference");
    assert.notEqual(copiedEdges[0].id, "e1");

    assert.equal(textDropTarget([source, note], note, { x: 100, y: 100 }), "source");
    assert.equal(textDropTarget([source, note], note, { x: 1000, y: 1000 }), null);
    assert.equal(textDropTarget([source, note], source, { x: 100, y: 100 }), null);

    const snapBase = { id: "snap-a", x: 0, y: 0, width: 100, height: 100 };
    const snapMove = { id: "snap-b", x: 200, y: 0, width: 100, height: 100 };
    const snapped = snapNodePosition(snapMove, { x: 103, y: 4 }, [snapBase], 8);
    assert.equal(snapped.x, 100);
    assert.equal(snapped.y, 0);
    assert.deepEqual(snapped.guides, [
      { axis: "x", value: 100 },
      { axis: "y", value: 0 },
    ]);
    assert.equal(snapNodePosition(snapMove, { x: 150, y: 4 }, [snapBase], 4).x, 150);
    assert.deepEqual(
      snapDragMoves([snapBase, snapMove], [{ id: "snap-a" }, { id: "snap-b" }], [
        { id: "snap-a", x: 103, y: 4 },
        { id: "snap-b", x: 103, y: 4 },
      ], 8).guides,
      [],
    );

    const projects = [
      { id: "p1", title: "Zeta", nodeCount: 5, createdAt: "2026-03-01", updatedAt: "2026-01-15", revision: 1 },
      { id: "p2", title: "alpha", nodeCount: 2, createdAt: "2026-02-01", updatedAt: "2026-02-01", revision: 1 },
    ];
    assert.deepEqual(filterCanvasProjects(projects, "", "updated").map((item) => item.id), ["p2", "p1"]);
    assert.deepEqual(filterCanvasProjects(projects, "", "created").map((item) => item.id), ["p1", "p2"]);
    assert.deepEqual(filterCanvasProjects(projects, "", "nodes").map((item) => item.id), ["p1", "p2"]);
    assert.deepEqual(filterCanvasProjects(projects, "ALP", "title").map((item) => item.id), ["p2"]);
    assert.deepEqual(filterCanvasProjects(projects, "missing", "updated"), []);

    const alignBase = [
      { id: "a", x: 0, y: 0, width: 100, height: 100 },
      { id: "b", x: 150, y: 100, width: 100, height: 100 },
      { id: "c", x: 400, y: 300, width: 100, height: 100 },
    ];
    assert.deepEqual(alignNodeOps(alignBase, ["a", "b", "c"], "left"), [
      { type: "move_node", id: "b", x: 0, y: 100 },
      { type: "move_node", id: "c", x: 0, y: 300 },
    ]);
    assert.deepEqual(alignNodeOps(alignBase, ["a", "b", "c"], "top"), [
      { type: "move_node", id: "b", x: 150, y: 0 },
      { type: "move_node", id: "c", x: 400, y: 0 },
    ]);
    assert.deepEqual(
      alignNodeOps(alignBase, ["a", "b", "c"], "distribute-h").map((op) => op.x),
      [0, 200, 400],
    );
    assert.deepEqual(
      alignNodeOps(alignBase, ["a", "b", "c"], "distribute-v").map((op) => op.y),
      [0, 150, 300],
    );
    assert.deepEqual(
      alignNodeOps(alignBase, ["a", "b", "c"], "center-h").map((op) => op.x),
      [200, 200, 200],
    );
    assert.deepEqual(
      alignNodeOps(alignBase, ["a", "b", "c"], "center-v").map((op) => op.y),
      [150, 150, 150],
    );
    assert.deepEqual(alignNodeOps(alignBase, ["a"], "left"), []);

    const img = { id: "i", type: "image" };
    const img2 = { id: "i2", type: "image" };
    const vid = { id: "v", type: "video" };
    assert.deepEqual(edgeRolesFor(img, img2), ["reference"]);
    assert.deepEqual(edgeRolesFor(img, vid), ["first-frame", "last-frame"]);
    assert.deepEqual(edgeRolesFor(vid, img), []);
    assert.deepEqual(edgeRolesFor({ id: "t", type: "text" }, img), []);
    assert.deepEqual(edgeRolesFor(img, img), []);

    const refDraft = deriveDraftFromImage(source, "image", "2026-12-15T02:00:00.000Z");
    assert.equal(refDraft.node.type, "image");
    assert.equal(refDraft.edge.from, source.id);
    assert.equal(refDraft.edge.to, refDraft.node.id);
    assert.equal(refDraft.edge.role, "reference");
    assert.equal(refDraft.node.x, source.x + source.width + 120);
    assert.equal(refDraft.node.y, source.y);
    assert.equal(source.outputs.length, 1);

    const videoDraft = deriveDraftFromImage(source, "video", "2026-12-15T02:00:00.000Z");
    assert.equal(videoDraft.node.type, "video");
    assert.equal(videoDraft.edge.role, "first-frame");
    assert.equal(deriveDraftFromImage({ ...source, outputs: [] }, "video", "now"), null);
    assert.equal(deriveDraftFromImage({ ...source, type: "video" }, "video", "now"), null);

    assert.deepEqual(previewSources(source.outputs[0]), [entry.thumbUrl, entry.url]);
    assert.equal(missingLibraryOutputs(source, new Set(["lib-1"])).length, 0);
    assert.equal(missingLibraryOutputs(source, new Set()).length, 1);

    const stuck = draftNode("image", { x: 0, y: 0 }, "2026-12-15T00:00:00.000Z");
    stuck.id = "stuck";
    stuck.status = "running";
    document.nodes = [stuck];
    document.edges = [];
    const recovered = recoverInterruptedNodes(document);
    assert.equal(recovered.nodes[0].status, "failed");
    assert.equal(recovered.nodes[0].error.code, "MEDIA_GENERATION_LOST");
  } finally {
    await server.close();
  }
});

test("canvas history moves snapshots backward and forward and clears redo on a new edit", async () => {
  const server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false },
    esbuild: { jsx: "automatic" },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { CanvasHistory, loadCanvasHistory, saveCanvasHistory } = await server.ssrLoadModule("/src/features/canvas/canvas-history.ts");
    const base = createMediaCanvasDocument({
      id: "history",
      title: "Board",
      now: "2026-12-15T00:00:00.000Z",
    });
    const first = { ...base, revision: 0, title: "First" };
    const second = { ...base, revision: 1, title: "Second" };
    const third = { ...base, revision: 2, title: "Third" };
    const history = new CanvasHistory();
    history.record(first);
    assert.equal(history.canUndo, true);
    assert.equal(history.undo(second).title, "First");
    assert.equal(history.canRedo, true);
    assert.equal(history.redo(first).title, "Second");
    history.record(second);
    assert.equal(history.canRedo, false);
    const undone = history.undo(third);
    assert.equal(undone.title, "Second");
    assert.equal(history.undo(undone).title, "First");
    assert.equal(history.canUndo, false);
    history.clear();
    assert.equal(history.canUndo, false);
    assert.equal(history.canRedo, false);

    const store = new Map();
    const storage = {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, value),
    };
    const persisted = new CanvasHistory();
    persisted.record(first);
    persisted.record(second);
    saveCanvasHistory(storage, "history", persisted, 5);
    const restored = loadCanvasHistory(storage, "history", 5);
    assert.equal(restored.canUndo, true);
    assert.equal(restored.undo(third).title, "Second");
    assert.equal(restored.canRedo, true);
    assert.equal(loadCanvasHistory(storage, "history", 6).canUndo, false);
    assert.equal(loadCanvasHistory(storage, "other", 5).canUndo, false);
    for (const key of store.keys()) store.set(key, "{broken");
    assert.equal(loadCanvasHistory(storage, "history", 5).canUndo, false);

    const many = new CanvasHistory();
    for (let index = 0; index < 15; index += 1) {
      many.record({ ...first, title: `Step ${index}` });
    }
    saveCanvasHistory(storage, "history", many, 9);
    const capped = loadCanvasHistory(storage, "history", 9);
    let current = third;
    let undoCount = 0;
    let previous = capped.undo(current);
    while (previous) {
      undoCount += 1;
      current = previous;
      previous = capped.undo(current);
    }
    assert.equal(undoCount, 10);
  } finally {
    await server.close();
  }
});

test("canvas size controls map saved sizes back to ratio and resolution presets", async () => {
  const server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false },
    esbuild: { jsx: "automatic" },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { CUSTOM_SIZE, DEFAULT_SIZE, parseCanvasSize, sizeForSelection, withCanvasSize } =
      await server.ssrLoadModule("/src/features/canvas/canvas-size.ts");
    const empty = parseCanvasSize("image", "");
    assert.equal(empty.ratioId, DEFAULT_SIZE);
    assert.equal(sizeForSelection("image", empty), "");

    const square = parseCanvasSize("image", "1024x1024");
    assert.equal(square.ratioId, "1:1");
    assert.equal(square.resolution, 1024);
    assert.equal(sizeForSelection("image", square), "1024x1024");

    const video = parseCanvasSize("video", "1280x720");
    assert.equal(video.ratioId, "16:9");
    assert.equal(video.resolution, 720);
    assert.equal(sizeForSelection("video", video), "1280x720");

    const custom = parseCanvasSize("image", "1000x1000");
    assert.equal(custom.ratioId, CUSTOM_SIZE);
    assert.equal(custom.custom, "1000x1000");
    assert.equal(sizeForSelection("image", custom), "1000x1000");
    assert.equal(sizeForSelection("image", { ...custom, custom: "nope" }), null);

    assert.deepEqual(withCanvasSize({ count: 2, size: "1024x1024" }, ""), { count: 2 });
    assert.deepEqual(withCanvasSize({ count: 2 }, "512x512"), { count: 2, size: "512x512" });
  } finally {
    await server.close();
  }
});
