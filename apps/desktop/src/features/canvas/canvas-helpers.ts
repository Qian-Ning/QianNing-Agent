/**
 * Pure geometry and document helpers for the media canvas.
 *
 * The page keeps persistence and pointer state in React; everything here is a
 * plain function so the coordinate math and the library-to-node conversion can
 * be tested without a DOM.
 */
import {
  MEDIA_CANVAS_MAX_ZOOM,
  MEDIA_CANVAS_MIN_ZOOM,
  applyMediaCanvasOps,
  type MediaCanvasDocument,
  type MediaCanvasEdge,
  type MediaCanvasEdgeRole,
  type MediaCanvasNode,
  type MediaCanvasNodeType,
  type MediaCanvasOp,
  type MediaCanvasOutput,
  type MediaCanvasParams,
  type MediaCanvasSummary,
  type MediaCanvasViewport,
} from "@pi-desktop/shared";
import type { MediaLibraryEntry } from "@pi-desktop/shared";

export type CanvasPoint = { x: number; y: number };

const IMAGE_WIDTH = 320;
const VIDEO_WIDTH = 360;

export function nodeSizeForType(type: MediaCanvasNodeType): { width: number; height: number } {
  if (type === "text") return { width: 280, height: 160 };
  return type === "video"
    ? { width: VIDEO_WIDTH, height: Math.round(VIDEO_WIDTH * 0.5625) + 56 }
    : { width: IMAGE_WIDTH, height: IMAGE_WIDTH + 56 };
}

export function nodeSizeFor(entry: MediaLibraryEntry): { width: number; height: number } {
  return nodeSizeForType(entry.capability);
}

export function draftNode(
  type: MediaCanvasNodeType,
  position: CanvasPoint,
  now: string,
): MediaCanvasNode {
  const size = nodeSizeForType(type);
  return {
    id: crypto.randomUUID(),
    type,
    x: Math.round(position.x),
    y: Math.round(position.y),
    width: size.width,
    height: size.height,
    prompt: "",
    model: null,
    params: {},
    outputs: [],
    status: "draft",
    createdAt: now,
    updatedAt: now,
  };
}

export function outputFromLibrary(entry: MediaLibraryEntry): MediaCanvasOutput {
  return {
    id: `out-${entry.id}`,
    libraryId: entry.id,
    status: entry.status,
    ...(entry.path ? { path: entry.path } : {}),
    ...(entry.url ? { url: entry.url } : {}),
    ...(entry.thumbUrl ? { thumbUrl: entry.thumbUrl } : {}),
    ...(entry.errorCode ? { errorCode: entry.errorCode } : {}),
  };
}

export function nodeFromLibrary(
  entry: MediaLibraryEntry,
  position: CanvasPoint,
  now: string,
): MediaCanvasNode {
  const size = nodeSizeFor(entry);
  const output = outputFromLibrary(entry);
  const model =
    entry.providerId && entry.modelId
      ? { providerId: entry.providerId, modelId: entry.modelId }
      : null;
  return {
    id: crypto.randomUUID(),
    type: entry.capability,
    x: Math.round(position.x),
    y: Math.round(position.y),
    width: size.width,
    height: size.height,
    prompt: entry.prompt ?? "",
    model,
    params: entry.size ? { size: entry.size } : {},
    outputs: [output],
    primaryOutputId: output.id,
    status: entry.status,
    createdAt: now,
    updatedAt: now,
  };
}

/** Choose the edge role the gesture most likely means, or null when invalid. */
export function edgeRoleFor(
  document: MediaCanvasDocument,
  fromId: string,
  toId: string,
): MediaCanvasEdgeRole | null {
  if (fromId === toId) return null;
  const from = document.nodes.find((node) => node.id === fromId);
  const to = document.nodes.find((node) => node.id === toId);
  if (!from || !to) return null;
  if (from.type === "image" && to.type === "image") return "reference";
  if (from.type !== "image" || to.type !== "video") return null;
  const hasFirst = document.edges.some((edge) => edge.to === toId && edge.role === "first-frame");
  return hasFirst ? "last-frame" : "first-frame";
}


/** Roles that are structurally valid between two nodes, ignoring other edges. */
export function edgeRolesFor(
  from: MediaCanvasNode | undefined,
  to: MediaCanvasNode | undefined,
): MediaCanvasEdgeRole[] {
  if (!from || !to || from.id === to.id) return [];
  if (from.type === "image" && to.type === "image") return ["reference"];
  if (from.type === "image" && to.type === "video") return ["first-frame", "last-frame"];
  return [];
}

export function screenToWorld(point: CanvasPoint, viewport: MediaCanvasViewport): CanvasPoint {
  return { x: (point.x - viewport.x) / viewport.k, y: (point.y - viewport.y) / viewport.k };
}

export function fitViewport(
  nodes: readonly MediaCanvasNode[],
  width: number,
  height: number,
  padding = 96,
): MediaCanvasViewport {
  if (!nodes.length || width <= 0 || height <= 0) return { x: 0, y: 0, k: 1 };
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const node of nodes) {
    minX = Math.min(minX, node.x);
    minY = Math.min(minY, node.y);
    maxX = Math.max(maxX, node.x + node.width);
    maxY = Math.max(maxY, node.y + node.height);
  }
  const contentWidth = Math.max(1, maxX - minX);
  const contentHeight = Math.max(1, maxY - minY);
  const usableWidth = Math.max(80, width - padding * 2);
  const usableHeight = Math.max(80, height - padding * 2);
  const k = Math.min(1.2, usableWidth / contentWidth, usableHeight / contentHeight);
  const zoom = Math.max(MEDIA_CANVAS_MIN_ZOOM, Math.min(MEDIA_CANVAS_MAX_ZOOM, k));
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  return { x: Math.round(width / 2 - centerX * zoom), y: Math.round(height / 2 - centerY * zoom), k: zoom };
}


/** Fit selected nodes when there is a selection, otherwise fit the whole board. */
export function fitViewportForSelection(
  nodes: readonly MediaCanvasNode[],
  selectedIds: readonly string[],
  width: number,
  height: number,
): MediaCanvasViewport {
  const selected = nodes.filter((node) => selectedIds.includes(node.id));
  return fitViewport(selected.length ? selected : nodes, width, height);
}

/** Place a new node near the viewport centre without stacking exactly on top. */
export function placementPoint(
  nodes: readonly MediaCanvasNode[],
  center: CanvasPoint,
  width: number,
  height: number,
): CanvasPoint {
  const index = nodes.length % 8;
  const column = index % 3;
  const row = Math.floor(index / 3);
  return {
    x: center.x - width / 2 + column * 34,
    y: center.y - height / 2 + row * 34,
  };
}
/** Mark nodes left running by a closed window as interrupted, so they stop spinning. */
export function recoverInterruptedNodes(document: MediaCanvasDocument): MediaCanvasDocument | null {
  const interrupted = document.nodes.filter((node) => node.status === "running");
  if (!interrupted.length) return null;
  return applyMediaCanvasOps(
    document,
    interrupted.map((node) => ({
      type: "update_node" as const,
      id: node.id,
      patch: {
        status: "failed" as const,
        error: { code: "MEDIA_GENERATION_LOST", message: "The app closed before this render finished." },
      },
    })),
  );
}

export function draftNodeAt(
  document: MediaCanvasDocument,
  type: MediaCanvasNodeType,
  board: { width: number; height: number },
  now: string,
  point?: CanvasPoint,
): MediaCanvasNode {
  const size = nodeSizeForType(type);
  const center = point ?? screenToWorld({ x: board.width / 2, y: board.height / 2 }, document.viewport);
  const position = point
    ? { x: point.x - size.width / 2, y: point.y - size.height / 2 }
    : placementPoint(document.nodes, center, size.width, size.height);
  return draftNode(type, position, now);
}
/** Candidate preview URLs, small copy first, with blanks removed. */
export function formatMediaDimensions(width: number, height: number): string {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return "";
  return `${Math.round(width)} × ${Math.round(height)}`;
}

export function formatMediaDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "";
  const total = Math.round(seconds);
  const minutes = Math.floor(total / 60);
  const remainder = String(total % 60).padStart(2, "0");
  if (minutes < 60) return `${minutes}:${remainder}`;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}:${remainder}`;
}

export function previewSources(output: MediaCanvasOutput | undefined): string[] {
  if (!output) return [];
  return [...new Set([output.thumbUrl, output.url].filter((value): value is string => Boolean(value)))];
}

/** Outputs whose library id is no longer present in the library index. */
export function missingLibraryOutputs(
  node: MediaCanvasNode,
  libraryIds: ReadonlySet<string>,
): MediaCanvasOutput[] {
  return node.outputs.filter((output) => {
    if (!output.libraryId) return false;
    return !libraryIds.has(output.libraryId);
  });
}
/** Copy a node's content with a fresh id and an offset, dropping run identity. */
export function cloneCanvasNode(
  node: MediaCanvasNode,
  id: string,
  now: string,
  offset = 40,
): MediaCanvasNode {
  const { generationId: _generation, ...rest } = node;
  return {
    ...rest,
    id,
    x: Math.round(node.x + offset),
    y: Math.round(node.y + offset),
    outputs: node.outputs.map((output) => ({ ...output })),
    ...(node.error ? { error: { ...node.error } } : {}),
    createdAt: now,
    updatedAt: now,
  };
}

export function deriveDraftFromImage(
  source: MediaCanvasNode,
  type: "image" | "video",
  now: string,
): { node: MediaCanvasNode; edge: { id: string; from: string; to: string; role: MediaCanvasEdgeRole } } | null {
  if (source.type !== "image" || !source.outputs.length) return null;
  const node = draftNode(type, { x: source.x + source.width + 120, y: source.y }, now);
  return {
    node,
    edge: {
      id: crypto.randomUUID(),
      from: source.id,
      to: node.id,
      role: type === "image" ? "reference" : "first-frame",
    },
  };
}

export function primaryOutputOf(node: MediaCanvasNode): MediaCanvasOutput | undefined {
  return (
    node.outputs.find((output) => output.id === node.primaryOutputId) ??
    node.outputs.find((output) => output.status === "succeeded") ??
    node.outputs[0]
  );
}
/** Apply a click on a node to the current selection. */
export function toggleNodeSelection(
  current: readonly string[],
  id: string | null,
  additive: boolean,
): string[] {
  if (!id) return [];
  if (!additive) return [id];
  return current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
}
/** Build one undoable batch for a multi-node drag. */
export function moveNodeOps(moves: readonly { id: string; x: number; y: number }[]) {
  return moves.map((move) => ({
    type: "move_node" as const,
    id: move.id,
    x: move.x,
    y: move.y,
  }));
}
export function nudgeNodeOps(
  nodes: readonly MediaCanvasNode[],
  ids: readonly string[],
  dx: number,
  dy: number,
) {
  const selected = new Set(ids);
  return moveNodeOps(
    nodes
      .filter((node) => selected.has(node.id))
      .map((node) => ({ id: node.id, x: node.x + dx, y: node.y + dy })),
  );
}

export type CanvasRect = { x: number; y: number; width: number; height: number };

export function rectFromPoints(a: CanvasPoint, b: CanvasPoint): CanvasRect {
  return {
    x: Math.min(a.x, b.x),
    y: Math.min(a.y, b.y),
    width: Math.abs(a.x - b.x),
    height: Math.abs(a.y - b.y),
  };
}

export function nodesInRect(
  nodes: readonly MediaCanvasNode[],
  rect: CanvasRect,
): string[] {
  const left = Math.min(rect.x, rect.x + rect.width);
  const right = Math.max(rect.x, rect.x + rect.width);
  const top = Math.min(rect.y, rect.y + rect.height);
  const bottom = Math.max(rect.y, rect.y + rect.height);
  return nodes
    .filter(
      (node) =>
        node.x < right &&
        node.x + node.width > left &&
        node.y < bottom &&
        node.y + node.height > top,
    )
    .map((node) => node.id);
}
export function addNodeSelection(
  current: readonly string[],
  ids: readonly string[],
): string[] {
  return [...new Set([...current, ...ids])];
}
/** Clone edges whose endpoints both survive a node copy under new ids. */
export function cloneCanvasEdges(
  edges: readonly MediaCanvasEdge[],
  idMap: ReadonlyMap<string, string>,
): MediaCanvasEdge[] {
  return edges
    .filter((edge) => idMap.has(edge.from) && idMap.has(edge.to))
    .map((edge) => ({
      id: crypto.randomUUID(),
      from: idMap.get(edge.from) as string,
      to: idMap.get(edge.to) as string,
      role: edge.role,
    }));
}
/** Find the image or video node under a dragged text note's centre. */
export function textDropTarget(
  nodes: readonly MediaCanvasNode[],
  textNode: MediaCanvasNode,
  position: CanvasPoint,
): string | null {
  if (textNode.type !== "text") return null;
  const cx = position.x + textNode.width / 2;
  const cy = position.y + textNode.height / 2;
  const target = nodes.find(
    (node) =>
      node.type !== "text" &&
      cx >= node.x &&
      cx <= node.x + node.width &&
      cy >= node.y &&
      cy <= node.y + node.height,
  );
  return target?.id ?? null;
}
export type CanvasGuide = { axis: "x" | "y"; value: number };

type SnapMatch = { delta: number; value: number };

function nearestLine(candidates: number[], lines: number[], threshold: number): SnapMatch | null {
  let best: SnapMatch | null = null;
  for (const candidate of candidates) {
    for (const line of lines) {
      const delta = line - candidate;
      if (Math.abs(delta) > threshold) continue;
      if (!best || Math.abs(delta) < Math.abs(best.delta)) best = { delta, value: line };
    }
  }
  return best;
}

/** Snap one moved node's edges or centres to nearby nodes. */
export function snapNodePosition(
  node: MediaCanvasNode,
  position: CanvasPoint,
  others: readonly MediaCanvasNode[],
  threshold: number,
): { x: number; y: number; guides: CanvasGuide[] } {
  const xLines = others.flatMap((other) => [other.x, other.x + other.width / 2, other.x + other.width]);
  const yLines = others.flatMap((other) => [other.y, other.y + other.height / 2, other.y + other.height]);
  const xMatch = nearestLine(
    [position.x, position.x + node.width / 2, position.x + node.width],
    xLines,
    threshold,
  );
  const yMatch = nearestLine(
    [position.y, position.y + node.height / 2, position.y + node.height],
    yLines,
    threshold,
  );
  const guides: CanvasGuide[] = [];
  if (xMatch) guides.push({ axis: "x", value: xMatch.value });
  if (yMatch) guides.push({ axis: "y", value: yMatch.value });
  return {
    x: position.x + (xMatch?.delta ?? 0),
    y: position.y + (yMatch?.delta ?? 0),
    guides,
  };
}

export function snapDragMoves(
  nodes: readonly MediaCanvasNode[],
  items: readonly { id: string }[],
  moves: readonly { id: string; x: number; y: number }[],
  threshold: number,
): { moves: { id: string; x: number; y: number }[]; guides: CanvasGuide[] } {
  const item = items.length === 1 ? items[0] : undefined;
  const raw = moves.length === 1 ? moves[0] : undefined;
  const node = item ? nodes.find((entry) => entry.id === item.id) : undefined;
  if (!item || !raw || !node) return { moves: [...moves], guides: [] };
  const snapped = snapNodePosition(
    node,
    raw,
    nodes.filter((entry) => entry.id !== node.id),
    threshold,
  );
  return {
    moves: [{ id: node.id, x: snapped.x, y: snapped.y }],
    guides: snapped.guides,
  };
}
export type CanvasAlignMode = "left" | "center-h" | "top" | "center-v" | "distribute-h" | "distribute-v";

function alignEdgeOps(
  nodes: readonly MediaCanvasNode[],
  ids: readonly string[],
  axis: "left" | "top",
): MediaCanvasOp[] {
  const idSet = new Set(ids);
  const selected = nodes.filter((node) => idSet.has(node.id));
  if (selected.length < 2) return [];
  const key = axis === "left" ? "x" : "y";
  const target = Math.min(...selected.map((node) => node[key]));
  return selected
    .filter((node) => node[key] !== target)
    .map((node) => ({
      type: "move_node" as const,
      id: node.id,
      x: axis === "left" ? target : node.x,
      y: axis === "left" ? node.y : target,
    }));
}

function distributeOps(
  nodes: readonly MediaCanvasNode[],
  ids: readonly string[],
  axis: "h" | "v",
): MediaCanvasOp[] {
  const idSet = new Set(ids);
  const selected = nodes.filter((node) => idSet.has(node.id));
  if (selected.length < 3) return [];
  const horizontal = axis === "h";
  const sorted = [...selected].sort((a, b) =>
    horizontal ? a.x - b.x || a.y - b.y : a.y - b.y || a.x - b.x,
  );
  const size = (node: MediaCanvasNode) => (horizontal ? node.width : node.height);
  const start = Math.min(...sorted.map((node) => (horizontal ? node.x : node.y)));
  const end = Math.max(
    ...sorted.map((node) => (horizontal ? node.x + node.width : node.y + node.height)),
  );
  const gap = (end - start - sorted.reduce((sum, node) => sum + size(node), 0)) / (sorted.length - 1);
  let cursor = start;
  return sorted.map((node) => {
    const position = cursor;
    cursor += size(node) + gap;
    return {
      type: "move_node" as const,
      id: node.id,
      x: horizontal ? position : node.x,
      y: horizontal ? node.y : position,
    };
  });
}

function alignCenterOps(
  nodes: readonly MediaCanvasNode[],
  ids: readonly string[],
  axis: "h" | "v",
): MediaCanvasOp[] {
  const selected = nodes.filter((node) => ids.includes(node.id));
  if (selected.length < 2) return [];
  const horizontal = axis === "h";
  const start = Math.min(...selected.map((node) => (horizontal ? node.x : node.y)));
  const end = Math.max(
    ...selected.map((node) => (horizontal ? node.x + node.width : node.y + node.height)),
  );
  const center = (start + end) / 2;
  return selected.flatMap((node) => {
    const position = Math.round(center - (horizontal ? node.width : node.height) / 2);
    const current = horizontal ? node.x : node.y;
    if (current === position) return [];
    return [
      {
        type: "move_node" as const,
        id: node.id,
        x: horizontal ? position : node.x,
        y: horizontal ? node.y : position,
      },
    ];
  });
}

export function alignNodeOps(
  nodes: readonly MediaCanvasNode[],
  ids: readonly string[],
  mode: CanvasAlignMode,
): MediaCanvasOp[] {
  if (mode === "center-h" || mode === "center-v") {
    return alignCenterOps(nodes, ids, mode === "center-h" ? "h" : "v");
  }
  if (mode === "left" || mode === "top") return alignEdgeOps(nodes, ids, mode);
  return distributeOps(nodes, ids, mode === "distribute-h" ? "h" : "v");
}
/** Copy a saved canvas into a freshly created target document. */
export function mergeCanvasOps(
  target: MediaCanvasDocument,
  incoming: MediaCanvasDocument,
): MediaCanvasOp[] {
  const source = recoverInterruptedNodes(incoming) ?? incoming;
  if (!source.nodes.length) return [];
  const targetMinY = target.nodes.length ? Math.min(...target.nodes.map((node) => node.y)) : 0;
  const dx = target.nodes.length
    ? Math.max(...target.nodes.map((node) => node.x + node.width)) + 96 - Math.min(...source.nodes.map((node) => node.x))
    : -Math.min(...source.nodes.map((node) => node.x));
  const dy = targetMinY - Math.min(...source.nodes.map((node) => node.y));
  const nodeIds = new Map(source.nodes.map((node) => [node.id, crypto.randomUUID()]));
  const groupIds = new Map((source.groups ?? []).map((group) => [group.id, crypto.randomUUID()]));
  const ops: MediaCanvasOp[] = [];
  for (const node of source.nodes) {
    const groupId = node.groupId ? groupIds.get(node.groupId) : undefined;
    ops.push({
      type: "add_node",
      node: { ...node, id: nodeIds.get(node.id) as string, x: Math.round(node.x + dx), y: Math.round(node.y + dy), ...(groupId ? { groupId } : {}) },
    });
  }
  for (const group of source.groups ?? []) {
    const members = source.nodes.filter((node) => node.groupId === group.id).map((node) => nodeIds.get(node.id) as string);
    if (!members.length) continue;
    ops.push({ type: "create_group", group: { id: groupIds.get(group.id) as string, title: group.title }, nodeIds: members });
    if (group.collapsed) ops.push({ type: "set_group_collapsed", id: groupIds.get(group.id) as string, collapsed: true });
  }
  for (const edge of source.edges) {
    ops.push({
      type: "add_edge",
      edge: { ...edge, id: crypto.randomUUID(), from: nodeIds.get(edge.from) as string, to: nodeIds.get(edge.to) as string },
    });
  }
  return ops;
}

export function duplicateCanvasDocument(
  source: MediaCanvasDocument,
  target: MediaCanvasDocument,
): MediaCanvasDocument {
  return {
    ...source,
    id: target.id,
    title: target.title,
    revision: target.revision,
    createdAt: target.createdAt,
    updatedAt: target.updatedAt,
    nodes: source.nodes.map((node) => ({
      ...node,
      params: { ...node.params },
      outputs: node.outputs.map((output) => ({ ...output })),
      ...(node.error ? { error: { ...node.error } } : {}),
    })),
    edges: source.edges.map((edge) => ({ ...edge })),
    groups: (source.groups ?? []).map((group) => ({ ...group })),
  };
}

export function groupMemberIds(nodes: readonly MediaCanvasNode[], groupId: string): string[] {
  return nodes.filter((node) => node.groupId === groupId).map((node) => node.id);
}

export function nextDialogFocusIndex(count: number, current: number, backwards: boolean): number {
  if (count <= 0) return -1;
  if (current < 0) return backwards ? count - 1 : 0;
  const step = backwards ? -1 : 1;
  return (current + step + count) % count;
}

export function searchCanvasNodes(
  nodes: readonly MediaCanvasNode[],
  query: string,
): MediaCanvasNode[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return nodes.filter(
    (node) =>
      node.id.toLowerCase().includes(needle) ||
      (node.title ?? "").toLowerCase().includes(needle) ||
      node.prompt.toLowerCase().includes(needle),
  );
}

export function collapsedGroupIds(document: MediaCanvasDocument): Set<string> {
  const ids = new Set<string>();
  for (const group of document.groups ?? []) {
    if (group.collapsed) ids.add(group.id);
  }
  return ids;
}

export function visibleCanvasNodes(
  document: MediaCanvasDocument,
  collapsed: ReadonlySet<string>,
): MediaCanvasNode[] {
  if (!collapsed.size) return document.nodes;
  return document.nodes.filter((node) => !node.groupId || !collapsed.has(node.groupId));
}

export function toggleGroupCollapsedOps(
  document: MediaCanvasDocument,
  groupId: string,
): MediaCanvasOp[] {
  const group = document.groups?.find((entry) => entry.id === groupId);
  if (!group) return [];
  return [{ type: "set_group_collapsed", id: groupId, collapsed: !group.collapsed }];
}

export function selectedGroupIds(
  nodes: readonly MediaCanvasNode[],
  ids: readonly string[],
): string[] {
  const selected = new Set(ids);
  const result: string[] = [];
  for (const node of nodes) {
    if (!selected.has(node.id) || !node.groupId || result.includes(node.groupId)) continue;
    result.push(node.groupId);
  }
  return result;
}

export function createGroupOps(
  document: MediaCanvasDocument,
  ids: readonly string[],
  title: string,
): MediaCanvasOp[] {
  const idSet = new Set(ids);
  const selected = document.nodes.filter((node) => idSet.has(node.id));
  if (selected.length < 2 || !title.trim()) return [];
  return [
    {
      type: "create_group",
      group: { id: crypto.randomUUID(), title: title.trim() },
      nodeIds: selected.map((node) => node.id),
    },
  ];
}

export function removeGroupOps(
  document: MediaCanvasDocument,
  ids: readonly string[],
): MediaCanvasOp[] {
  return selectedGroupIds(document.nodes, ids).map((id) => ({ type: "remove_group", id }));
}
export type CanvasProjectSort = "updated" | "created" | "nodes" | "title";

export function filterCanvasProjects(
  canvases: readonly MediaCanvasSummary[],
  query: string,
  sort: CanvasProjectSort,
): MediaCanvasSummary[] {
  const needle = query.trim().toLocaleLowerCase();
  return [...canvases]
    .filter((canvas) => !needle || canvas.title.toLocaleLowerCase().includes(needle))
    .sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "created") {
        return b.createdAt.localeCompare(a.createdAt) || b.updatedAt.localeCompare(a.updatedAt);
      }
      if (sort === "nodes") return b.nodeCount - a.nodeCount || b.updatedAt.localeCompare(a.updatedAt);
      return b.updatedAt.localeCompare(a.updatedAt);
    });
}
export function cloneCanvasParams(params: MediaCanvasParams): MediaCanvasParams {
  return {
    ...params,
    ...(params.frameFields ? { frameFields: { ...params.frameFields } } : {}),
  };
}
export function succeededOutputPaths(node: MediaCanvasNode): string[] {
  const paths: string[] = [];
  for (const output of node.outputs) {
    if (output.status !== "succeeded" || !output.path || paths.includes(output.path)) continue;
    paths.push(output.path);
  }
  return paths;
}

export function hasExportableOutput(
  nodes: readonly MediaCanvasNode[],
  ids: readonly string[],
): boolean {
  return nodes.some((node) => ids.includes(node.id) && succeededOutputPaths(node).length > 0);
}

export const MIN_CANVAS_NODE_WIDTH = 160;
export const MIN_CANVAS_NODE_HEIGHT = 120;
export const MAX_CANVAS_NODE_WIDTH = 1600;
export const MAX_CANVAS_NODE_HEIGHT = 1600;

export function clampCanvasNodeSize(width: number, height: number): { width: number; height: number } {
  const clamp = (value: number, min: number, max: number) =>
    Math.round(Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min);
  return {
    width: clamp(width, MIN_CANVAS_NODE_WIDTH, MAX_CANVAS_NODE_WIDTH),
    height: clamp(height, MIN_CANVAS_NODE_HEIGHT, MAX_CANVAS_NODE_HEIGHT),
  };
}

const TEXT_CHAR_WIDTH = 14;
const TEXT_LINE_HEIGHT = 20;
const TEXT_BASE_HEIGHT = 52;
const WIDE_CHAR = /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60\uffe0-\uffe6]/;

/** Height a text note needs for its prompt, never shrinking below `currentHeight`. */
export function autoGrowTextHeight(prompt: string, width: number, currentHeight: number): number {
  const usable = Math.max(80, width - 20);
  const lines = prompt.split("\n").reduce((total, line) => {
    const units = Array.from(line).reduce((sum, char) => sum + (WIDE_CHAR.test(char) ? 1 : 0.55), 0);
    return total + Math.max(1, Math.ceil((units * TEXT_CHAR_WIDTH) / usable));
  }, 0);
  const needed = Math.min(
    MAX_CANVAS_NODE_HEIGHT,
    Math.max(MIN_CANVAS_NODE_HEIGHT, TEXT_BASE_HEIGHT + lines * TEXT_LINE_HEIGHT),
  );
  return Math.max(currentHeight, needed);
}

/** Update a text note's prompt and grow its height if more lines are needed. */
export function findCanvasMatches(
  nodes: readonly MediaCanvasNode[],
  ids: readonly string[],
  find: string,
): number {
  if (!find) return 0;
  const selected = new Set(ids);
  let matches = 0;
  for (const node of nodes) {
    if (!selected.has(node.id)) continue;
    matches += node.prompt.split(find).length - 1;
  }
  return matches;
}

export function replaceCanvasPromptOps(
  document: MediaCanvasDocument,
  ids: readonly string[],
  find: string,
  replacement: string,
): { ops: MediaCanvasOp[]; replaced: number } {
  if (!find) return { ops: [], replaced: 0 };
  const selected = new Set(ids);
  const ops: MediaCanvasOp[] = [];
  let replaced = 0;
  for (const node of document.nodes) {
    if (!selected.has(node.id) || !node.prompt.includes(find)) continue;
    const parts = node.prompt.split(find);
    replaced += parts.length - 1;
    ops.push(...textPromptOps(node, parts.join(replacement)));
  }
  return { ops, replaced };
}

export function textPromptOps(node: MediaCanvasNode, prompt: string): MediaCanvasOp[] {
  const ops: MediaCanvasOp[] = [{ type: "update_node", id: node.id, patch: { prompt } }];
  const height = autoGrowTextHeight(prompt, node.width, node.height);
  if (height > node.height) {
    ops.push({ type: "resize_node", id: node.id, width: node.width, height });
  }
  return ops;
}

export type CanvasNodeKeyAction = "edit" | "preview" | "select";

export function canvasNodeKeyAction(
  key: string,
  type: MediaCanvasNodeType,
): CanvasNodeKeyAction | null {
  if (key === "Enter") return type === "text" ? "edit" : "preview";
  if (key === " " || key === "Spacebar") return "select";
  return null;
}
