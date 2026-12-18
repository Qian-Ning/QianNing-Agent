import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { CanvasFileActions } from "./CanvasFileActions";
import { CanvasMediaPreview } from "./CanvasMediaPreview";

/** Large preview for a node's primary output, opened by double-clicking it. */
export function CanvasPreviewDialog({
  node,
  onClose,
  onEdit,
  onSave,
  onReveal,
  onDerive,
}: {
  node: MediaCanvasNode;
  onClose: () => void;
  onEdit: () => void;
  onSave: () => void;
  onReveal: () => void;
  onDerive: (type: "image" | "video") => void;
}) {
  const { t } = useTranslation();
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onClose]);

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
            <strong>{node.title}</strong>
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
          <CanvasMediaPreview node={node} controls />
        </div>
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
          <CanvasFileActions node={node} onSave={onSave} onReveal={onReveal} />
          <button type="button" className="canvas-ghost-button" onClick={onClose}>
            {t("canvas.close")}
          </button>
        </footer>
      </div>
    </div>
  );
}
