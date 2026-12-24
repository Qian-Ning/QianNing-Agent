import type { MediaCanvasEdge, MediaCanvasNode, MediaCanvasOp } from "@pi-desktop/shared";

const H_GAP = 96;
const V_GAP = 48;
const ISOLATED_ROW_WIDTH = 1400;

function layersFor(
  nodes: readonly MediaCanvasNode[],
  edges: readonly MediaCanvasEdge[],
): Map<string, number> {
  const incoming = new Map<string, number>(nodes.map((node) => [node.id, 0]));
  const outgoing = new Map<string, MediaCanvasEdge[]>();
  for (const edge of edges) {
    if (!incoming.has(edge.from) || !incoming.has(edge.to) || edge.from === edge.to) continue;
    incoming.set(edge.to, (incoming.get(edge.to) ?? 0) + 1);
    const list = outgoing.get(edge.from);
    if (list) list.push(edge);
    else outgoing.set(edge.from, [edge]);
  }
  const layer = new Map<string, number>(nodes.map((node) => [node.id, 0]));
  const queue = nodes.filter((node) => incoming.get(node.id) === 0).map((node) => node.id);
  while (queue.length) {
    const id = queue.shift() as string;
    const base = layer.get(id) ?? 0;
    for (const edge of outgoing.get(id) ?? []) {
      layer.set(edge.to, Math.max(layer.get(edge.to) ?? 0, base + 1));
      const remaining = (incoming.get(edge.to) ?? 1) - 1;
      incoming.set(edge.to, remaining);
      if (remaining === 0) queue.push(edge.to);
    }
  }
  return layer;
}

/**
 * Lay connected nodes out left-to-right by edge depth, and pack unconnected nodes
 * into a grid beneath them. Positions only move; cycles are left at depth zero so
 * malformed input still terminates.
 */
export function autoLayoutOps(
  nodes: readonly MediaCanvasNode[],
  edges: readonly MediaCanvasEdge[],
): MediaCanvasOp[] {
  if (!nodes.length) return [];
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const validEdges = edges.filter(
    (edge) => byId.has(edge.from) && byId.has(edge.to) && edge.from !== edge.to,
  );
  const connectedIds = new Set<string>();
  for (const edge of validEdges) {
    connectedIds.add(edge.from);
    connectedIds.add(edge.to);
  }
  const connected = nodes.filter((node) => connectedIds.has(node.id));
  const isolated = nodes.filter((node) => !connectedIds.has(node.id));
  const minX = Math.min(...nodes.map((node) => node.x));
  const minY = Math.min(...nodes.map((node) => node.y));
  const positions = new Map<string, { x: number; y: number }>();
  let bottom = minY;

  if (connected.length) {
    const layers = layersFor(connected, validEdges);
    const groups = new Map<number, MediaCanvasNode[]>();
    for (const node of connected) {
      const key = layers.get(node.id) ?? 0;
      const list = groups.get(key);
      if (list) list.push(node);
      else groups.set(key, [node]);
    }
    for (const list of groups.values()) {
      list.sort((a, b) => a.y - b.y || a.x - b.x || a.id.localeCompare(b.id));
    }
    const keys = [...groups.keys()].sort((a, b) => a - b);
    const columnHeights = keys.map((key) => {
      const list = groups.get(key) as MediaCanvasNode[];
      return list.reduce((sum, node) => sum + node.height, 0) + V_GAP * (list.length - 1);
    });
    const tallest = Math.max(...columnHeights);
    let columnX = minX;
    keys.forEach((key, index) => {
      const list = groups.get(key) as MediaCanvasNode[];
      const columnWidth = Math.max(...list.map((node) => node.width));
      let y = minY + Math.round((tallest - columnHeights[index]) / 2);
      for (const node of list) {
        positions.set(node.id, {
          x: Math.round(columnX + (columnWidth - node.width) / 2),
          y: Math.round(y),
        });
        y += node.height + V_GAP;
      }
      columnX += columnWidth + H_GAP;
    });
    bottom = minY + tallest;
  }

  if (isolated.length) {
    const ordered = [...isolated].sort(
      (a, b) => a.y - b.y || a.x - b.x || a.id.localeCompare(b.id),
    );
    let x = minX;
    let y = connected.length ? bottom + V_GAP * 2 : minY;
    let rowHeight = 0;
    for (const node of ordered) {
      if (x > minX && x + node.width - minX > ISOLATED_ROW_WIDTH) {
        x = minX;
        y += rowHeight + V_GAP;
        rowHeight = 0;
      }
      positions.set(node.id, { x: Math.round(x), y: Math.round(y) });
      x += node.width + H_GAP;
      rowHeight = Math.max(rowHeight, node.height);
    }
  }

  const ops: MediaCanvasOp[] = [];
  for (const node of nodes) {
    const position = positions.get(node.id);
    if (!position) continue;
    if (Math.abs(position.x - node.x) < 0.5 && Math.abs(position.y - node.y) < 0.5) continue;
    ops.push({ type: "move_node", id: node.id, x: position.x, y: position.y });
  }
  return ops;
}

/** Lay out only the selected nodes; edges with an endpoint outside the selection are ignored. */
export function autoLayoutSelectionOps(
  nodes: readonly MediaCanvasNode[],
  edges: readonly MediaCanvasEdge[],
  ids: readonly string[],
): MediaCanvasOp[] {
  const selected = new Set(ids);
  const selectedNodes = nodes.filter((node) => selected.has(node.id));
  if (selectedNodes.length < 2) return [];
  const selectedEdges = edges.filter((edge) => selected.has(edge.from) && selected.has(edge.to));
  return autoLayoutOps(selectedNodes, selectedEdges);
}
