import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasEdge, MediaCanvasNode } from "@pi-desktop/shared";

function edgePath(
  from: MediaCanvasNode,
  to: MediaCanvasNode,
  positions: Map<string, { x: number; y: number }>,
) {
  const fromPos = positions.get(from.id) ?? from;
  const toPos = positions.get(to.id) ?? to;
  const x1 = fromPos.x + from.width;
  const y1 = fromPos.y + from.height / 2;
  const x2 = toPos.x;
  const y2 = toPos.y + to.height / 2;
  const bend = Math.max(48, Math.min(220, Math.abs(x2 - x1) * 0.5));
  return `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
}

/** Edge curves plus a wide transparent hit path for the edge menu. */
export function CanvasEdges({
  nodes,
  edges,
  positions,
  onOpenMenu,
}: {
  nodes: readonly MediaCanvasNode[];
  edges: readonly MediaCanvasEdge[];
  positions: Map<string, { x: number; y: number }>;
  onOpenMenu: (edge: MediaCanvasEdge, clientX: number, clientY: number) => void;
}) {
  const { t } = useTranslation();
  const nodeById = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);
  return (
    <svg className="canvas-edges" aria-label={t("canvas.connections")}>
      {edges.map((edge) => {
        const from = nodeById.get(edge.from);
        const to = nodeById.get(edge.to);
        if (!from || !to) return null;
        const d = edgePath(from, to, positions);
        return (
          <g key={edge.id}>
            <path d={d} className={`canvas-edge canvas-edge-${edge.role}`} />
            <path
              d={d}
              className="canvas-edge-hit"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation();
                onOpenMenu(edge, event.clientX, event.clientY);
              }}
              onContextMenu={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onOpenMenu(edge, event.clientX, event.clientY);
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}
