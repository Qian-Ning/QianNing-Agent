import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { CanvasMediaPreview } from "./CanvasMediaPreview";
import { canvasNodeKeyAction, clampCanvasNodeSize } from "./canvas-helpers";

function nodeAriaLabel(node: MediaCanvasNode): string {
  const title = node.title?.trim();
  return title ? `${node.type}: ${title}` : `${node.type} ${node.id.slice(0, 8)}`;
}

/** One node card on the board; gestures and selection stay with the board. */
export function CanvasNodeView({
  node,
  position,
  selected,
  queued,
  connectFrom,
  viewportScale,
  onPointerDown,
  onSelect,
  onPreview,
  onPromptChange,
  onResize,
  onContextMenu,
  onConnectInput,
  onToggleOutput,
}: {
  node: MediaCanvasNode;
  position: { x: number; y: number };
  selected: boolean;
  queued: boolean;
  connectFrom: string | null;
  viewportScale: number;
  onPointerDown: (event: PointerEvent<HTMLDivElement>) => void;
  onSelect: (additive: boolean) => void;
  onPreview: () => void;
  onPromptChange: (value: string) => void;
  onResize: (width: number, height: number) => void;
  onContextMenu: (event: MouseEvent<HTMLDivElement>) => void;
  onConnectInput: () => void;
  onToggleOutput: () => void;
}) {
  const { t } = useTranslation();
  const [editing, setEditing] = useState(false);
  const [resize, setResize] = useState<{ width: number; height: number } | null>(null);
  const resizeStart = useRef<{ pointerId: number; clientX: number; clientY: number; width: number; height: number } | null>(null);
  const resizeRef = useRef<{ width: number; height: number } | null>(null);
  const showQueued = queued && node.status !== "running";
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    const action = canvasNodeKeyAction(event.key, node.type);
    if (!action) return;
    event.preventDefault();
    if (action === "edit") setEditing(true);
    else if (action === "preview") onPreview();
    else onSelect(false);
  };
  const size = resize ?? { width: node.width, height: node.height };
  const startResize = (event: PointerEvent<HTMLSpanElement>) => {
    event.stopPropagation();
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    resizeStart.current = { pointerId: event.pointerId, clientX: event.clientX, clientY: event.clientY, width: node.width, height: node.height };
    resizeRef.current = null;
  };
  const moveResize = (event: PointerEvent<HTMLSpanElement>) => {
    const start = resizeStart.current;
    if (!start) return;
    event.stopPropagation();
    const k = viewportScale || 1;
    const next = clampCanvasNodeSize(
      start.width + (event.clientX - start.clientX) / k,
      start.height + (event.clientY - start.clientY) / k,
    );
    resizeRef.current = next;
    setResize(next);
  };
  const finishResize = (event: PointerEvent<HTMLSpanElement>) => {
    const start = resizeStart.current;
    resizeStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const next = resizeRef.current;
    resizeRef.current = null;
    setResize(null);
    if (start && next && (next.width !== start.width || next.height !== start.height)) {
      onResize(next.width, next.height);
    }
  };
  return (
    <div
      className={`canvas-node ${selected ? "is-selected" : ""} canvas-node-${node.type}`}
      role="group"
      tabIndex={0}
      aria-label={nodeAriaLabel(node)}
      onKeyDown={onKeyDown}
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
      }}
      onPointerDown={onPointerDown}
      onClick={(event) => {
        const additive = event.shiftKey || event.metaKey || event.ctrlKey;
        onSelect(additive);
      }}
      onDoubleClick={(event) => {
        event.stopPropagation();
        if (node.type === "text") setEditing(true);
        else onPreview();
      }}
      onContextMenu={onContextMenu}
    >
      <div className="canvas-node-head">
        <div className="canvas-node-title-wrap">
          <span className="canvas-node-kind">
            {t(
              node.type === "image"
                ? "canvas.kindImage"
                : node.type === "video"
                  ? "canvas.kindVideo"
                  : "canvas.kindText",
            )}
            {node.outputs.length > 1 ? ` · ${node.outputs.length}` : ""}
          </span>
          {node.title?.trim() ? <strong className="canvas-node-title">{node.title.trim()}</strong> : null}
        </div>
        {node.type === "text" ? null : (
          <span className={`canvas-node-status canvas-node-status-${showQueued ? "queued" : node.status}`}>
            {showQueued ? t("canvas.queued") : node.status}
          </span>
        )}
      </div>
      {node.type === "text" ? (
        editing ? (
          <textarea
            className="canvas-node-note canvas-node-note-input"
            value={node.prompt}
            aria-label={t("canvas.prompt")}
            placeholder={t("canvas.textPlaceholder")}
            autoFocus
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => event.stopPropagation()}
            onDoubleClick={(event) => event.stopPropagation()}
            onChange={(event) => onPromptChange(event.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={(event) => {
              event.stopPropagation();
              if (event.key === "Escape" || (event.key === "Enter" && (event.metaKey || event.ctrlKey))) {
                event.preventDefault();
                setEditing(false);
              }
            }}
          />
        ) : (
          <p className="canvas-node-note">{node.prompt.trim() || t("canvas.noPrompt")}</p>
        )
      ) : (
        <>
          <div className="canvas-node-media">
            {node.status === "running" && !node.outputs.length ? (
              <span className="canvas-node-placeholder">{t("canvas.generating")}</span>
            ) : (
              <CanvasMediaPreview node={node} />
            )}
          </div>
          <p className="canvas-node-prompt">
            {node.prompt.trim() || t("canvas.noPrompt")}
          </p>
        </>
      )}
      {node.type === "text" ? null : (
        <>
      <button
        type="button"
        className="canvas-port canvas-port-in"
        aria-label={t("canvas.connectInput")}
        title={t("canvas.connectInput")}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          event.stopPropagation();
          onConnectInput();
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
          onToggleOutput();
        }}
      />
        </>
      )}
      <span
        className="canvas-node-resize"
        aria-hidden="true"
        onPointerDown={startResize}
        onPointerMove={moveResize}
        onPointerUp={finishResize}
        onPointerCancel={finishResize}
        onDoubleClick={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
      />
    </div>
  );
}
