import { type DragEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type {
  MediaCanvasDocument,
  MediaCanvasNode,
  MediaCanvasViewport,
} from "@pi-desktop/shared";
import { screenToWorld } from "./canvas-helpers";

type Props = {
  document: MediaCanvasDocument;
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
  onMoveNode: (id: string, x: number, y: number) => void;
  onViewportChange: (viewport: MediaCanvasViewport) => void;
  onConnect: (fromId: string, toId: string) => boolean;
  onDropLibrary: (entryId: string, point: { x: number; y: number }) => void;
  onBoardSize: (size: { width: number; height: number }) => void;
};

type Gesture =
  | { kind: "pan"; startX: number; startY: number; vx: number; vy: number }
  | { kind: "node"; id: string; startX: number; startY: number; originX: number; originY: number };

function nodePosition(node: MediaCanvasNode, preview: { id: string; x: number; y: number } | null) {
  return preview && preview.id === node.id ? { x: preview.x, y: preview.y } : { x: node.x, y: node.y };
}

function edgePath(from: MediaCanvasNode, to: MediaCanvasNode, positions: Map<string, { x: number; y: number }>) {
  const fromPos = positions.get(from.id) ?? from;
  const toPos = positions.get(to.id) ?? to;
  const x1 = fromPos.x + from.width;
  const y1 = fromPos.y + from.height / 2;
  const x2 = toPos.x;
  const y2 = toPos.y + to.height / 2;
  const bend = Math.max(48, Math.min(220, Math.abs(x2 - x1) * 0.5));
  return `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
}

export function CanvasBoard({
  document,
  selectedNodeId,
  onSelectNode,
  onMoveNode,
  onViewportChange,
  onConnect,
  onDropLibrary,
  onBoardSize,
}: Props) {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const gestureRef = useRef<Gesture | null>(null);
  const viewportRef = useRef(document.viewport);
  const onViewportRef = useRef(onViewportChange);
  const [dragPreview, setDragPreview] = useState<{ id: string; x: number; y: number } | null>(null);
  const dragPreviewRef = useRef<{ id: string; x: number; y: number } | null>(null);
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  viewportRef.current = document.viewport;
  onViewportRef.current = onViewportChange;

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) onBoardSize({ width: rect.width, height: rect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [onBoardSize]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const viewport = viewportRef.current;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const nextK = Math.max(
        0.05,
        Math.min(5, viewport.k * Math.exp(-event.deltaY * 0.0012)),
      );
      const world = screenToWorld({ x, y }, viewport);
      onViewportRef.current({
        x: x - world.x * nextK,
        y: y - world.y * nextK,
        k: nextK,
      });
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  const finishGesture = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    gestureRef.current = null;
    if (rootRef.current?.hasPointerCapture(event.pointerId)) {
      rootRef.current.releasePointerCapture(event.pointerId);
    }
    if (gesture?.kind === "node" && dragPreviewRef.current) {
      onMoveNode(gesture.id, dragPreviewRef.current.x, dragPreviewRef.current.y);
    }
    dragPreviewRef.current = null;
    setDragPreview(null);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture) return;
    if (gesture.kind === "pan") {
      onViewportChange({
        x: gesture.vx + event.clientX - gesture.startX,
        y: gesture.vy + event.clientY - gesture.startY,
        k: document.viewport.k,
      });
      return;
    }
    const k = document.viewport.k || 1;
    const next = {
      id: gesture.id,
      x: gesture.originX + (event.clientX - gesture.startX) / k,
      y: gesture.originY + (event.clientY - gesture.startY) / k,
    };
    dragPreviewRef.current = next;
    setDragPreview(next);
  };

  const startPan = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest(".canvas-node")) return;
    gestureRef.current = {
      kind: "pan",
      startX: event.clientX,
      startY: event.clientY,
      vx: document.viewport.x,
      vy: document.viewport.y,
    };
    rootRef.current?.setPointerCapture(event.pointerId);
    onSelectNode(null);
  };

  const startNodeDrag = (event: PointerEvent<HTMLDivElement>, node: MediaCanvasNode) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    onSelectNode(node.id);
    gestureRef.current = {
      kind: "node",
      id: node.id,
      startX: event.clientX,
      startY: event.clientY,
      originX: node.x,
      originY: node.y,
    };
    rootRef.current?.setPointerCapture(event.pointerId);
  };

  const positions = new Map<string, { x: number; y: number }>();
  for (const node of document.nodes) positions.set(node.id, nodePosition(node, dragPreview));

  const drop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const entryId = event.dataTransfer.getData("application/x-pi-media-library");
    if (!entryId || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const world = screenToWorld(
      { x: event.clientX - rect.left, y: event.clientY - rect.top },
      document.viewport,
    );
    onDropLibrary(entryId, world);
  };

  return (
    <div
      ref={rootRef}
      className="canvas-board"
      onPointerDown={startPan}
      onPointerMove={handlePointerMove}
      onPointerUp={finishGesture}
      onPointerCancel={finishGesture}
      onDragOver={(event) => event.preventDefault()}
      onDrop={drop}
    >
      <div
        className="canvas-world"
        style={{
          transform: `translate(${document.viewport.x}px, ${document.viewport.y}px) scale(${document.viewport.k})`,
        }}
      >
        <svg className="canvas-edges" aria-hidden>
          {document.edges.map((edge) => {
            const from = document.nodes.find((node) => node.id === edge.from);
            const to = document.nodes.find((node) => node.id === edge.to);
            if (!from || !to) return null;
            return (
              <path
                key={edge.id}
                d={edgePath(from, to, positions)}
                className={`canvas-edge canvas-edge-${edge.role}`}
              />
            );
          })}
        </svg>

        {document.nodes.map((node) => {
          const position = positions.get(node.id) ?? node;
          const output = node.outputs.find((item) => item.id === node.primaryOutputId) ?? node.outputs[0];
          const preview = output?.thumbUrl ?? output?.url;
          const selected = selectedNodeId === node.id;
          return (
            <div
              key={node.id}
              className={`canvas-node ${selected ? "is-selected" : ""} canvas-node-${node.type}`}
              style={{
                left: position.x,
                top: position.y,
                width: node.width,
                height: node.height,
              }}
              onPointerDown={(event) => startNodeDrag(event, node)}
              onClick={() => onSelectNode(node.id)}
            >
              <div className="canvas-node-head">
                <span className="canvas-node-kind">
                  {t(node.type === "image" ? "canvas.kindImage" : "canvas.kindVideo")}
                  {node.outputs.length > 1 ? ` · ${node.outputs.length}` : ""}
                </span>
                <span className={`canvas-node-status canvas-node-status-${node.status}`}>
                  {node.status}
                </span>
              </div>
              <div className="canvas-node-media">
                {preview ? (
                  node.type === "video" ? (
                    <video src={output?.url} poster={output?.thumbUrl} muted playsInline preload="metadata" />
                  ) : (
                    <img src={preview} alt={node.prompt || t("canvas.kindImage")} draggable={false} />
                  )
                ) : (
                  <span className="canvas-node-placeholder">
                    {node.status === "running" ? t("canvas.generating") : t("canvas.noPreview")}
                  </span>
                )}
              </div>
              <p className="canvas-node-prompt">
                {node.prompt.trim() || t("canvas.noPrompt")}
              </p>
              <button
                type="button"
                className="canvas-port canvas-port-in"
                aria-label={t("canvas.connectInput")}
                title={t("canvas.connectInput")}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.stopPropagation();
                  if (connectFrom && onConnect(connectFrom, node.id)) setConnectFrom(null);
                }}
              />
              <button
                type="button"
                className={`canvas-port canvas-port-out ${connectFrom === node.id ? "is-connecting" : ""}`}
                aria-label={t("canvas.connectOutput")}
                title={t("canvas.connectOutput")}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.stopPropagation();
                  setConnectFrom((current) => (current === node.id ? null : node.id));
                }}
              />
            </div>
          );
        })}
      </div>

      {!document.nodes.length ? (
        <div className="canvas-board-empty">
          <strong>{t("canvas.emptyBoard")}</strong>
          <span>{t("canvas.emptyBoardHint")}</span>
        </div>
      ) : null}
      {connectFrom ? <div className="canvas-connect-hint">{t("canvas.connectHint")}</div> : null}
    </div>
  );
}
