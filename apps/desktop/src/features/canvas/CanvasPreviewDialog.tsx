import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { CanvasFileActions } from "./CanvasFileActions";
import { CanvasMediaPreview } from "./CanvasMediaPreview";

/** Large preview for a node's primary output, opened by double-clicking it. */
export function CanvasPreviewDialog({
  node,
  onClose,
  onEdit,
  onOpen,
  onSave,
  onReveal,
  onDerive,
  onSelectPrimary,
}: {
  node: MediaCanvasNode;
  onClose: () => void;
  onEdit: () => void;
  onOpen: () => void;
  onSave: () => void;
  onReveal: () => void;
  onDerive: (type: "image" | "video") => void;
  onSelectPrimary: (outputId: string) => void;
}) {
  const { t } = useTranslation();
  const primaryIndex = Math.max(0, node.outputs.findIndex((output) => output.id === node.primaryOutputId));
  const [outputIndex, setOutputIndex] = useState(primaryIndex);
  const shownIndex = node.outputs.length ? Math.min(outputIndex, node.outputs.length - 1) : 0;
  const shownOutput = node.outputs[shownIndex];
  const previewNode =
    shownOutput && shownOutput.id !== node.primaryOutputId
      ? { ...node, primaryOutputId: shownOutput.id }
      : node;
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onClose]);
  useEffect(() => {
    setOutputIndex(primaryIndex);
  }, [node.id, primaryIndex]);
  const step = (delta: number) => {
    const count = node.outputs.length;
    const output = node.outputs[(shownIndex + delta + count) % count];
    if (!output) return;
    setOutputIndex((shownIndex + delta + count) % count);
    onSelectPrimary(output.id);
  };

  return (
    <div
      className="canvas-preview-backdrop"
      role="presentation"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="canvas-preview-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={t("canvas.preview")}
      >
        <header className="canvas-preview-head">
          <div className="canvas-preview-title">
            <span className="canvas-node-kind">
              {node.type === "video" ? t("canvas.kindVideo") : t("canvas.kindImage")}
            </span>
            <strong>{node.title?.trim() || node.id.slice(0, 8)}</strong>
          </div>
          <button
            type="button"
            className="canvas-icon-button"
            onClick={onClose}
            aria-label={t("canvas.close")}
          >
            ×
          </button>
        </header>
        <div className="canvas-preview-media">
          <CanvasMediaPreview node={previewNode} controls />
        </div>
        {node.outputs.length > 1 ? (
          <div className="canvas-preview-pager">
            <button type="button" className="canvas-icon-button" onClick={() => step(-1)} aria-label={t("canvas.previousOutput")}>
              ‹
            </button>
            <span>{shownIndex + 1} / {node.outputs.length}</span>
            <button type="button" className="canvas-icon-button" onClick={() => step(1)} aria-label={t("canvas.nextOutput")}>
              ›
            </button>
          </div>
        ) : null}
        {node.prompt ? <p className="canvas-preview-prompt">{node.prompt}</p> : null}
        <footer className="canvas-preview-actions">
          {node.type === "image" && node.outputs.length ? (
            <>
              <button
                type="button"
                className="canvas-ghost-button"
                onClick={() => onDerive("image")}
              >
                {t("canvas.deriveImage")}
              </button>
              <button
                type="button"
                className="canvas-ghost-button"
                onClick={() => onDerive("video")}
              >
                {t("canvas.deriveVideo")}
              </button>
            </>
          ) : null}
          <button type="button" className="canvas-ghost-button" onClick={onEdit}>
            {t("canvas.editNode")}
          </button>
          <CanvasFileActions node={previewNode} onOpen={onOpen} onSave={onSave} onReveal={onReveal} />
          <button type="button" className="canvas-ghost-button" onClick={onClose}>
            {t("canvas.close")}
          </button>
        </footer>
      </div>
    </div>
  );
}
