import { useTranslation } from "react-i18next";

/** Context menu for a node, positioned in board coordinates. */
export function CanvasContextMenu({
  x,
  y,
  hasPath,
  onDuplicate,
  onCopy,
  onSave,
  onReveal,
  onDelete,
  onClose,
}: {
  x: number;
  y: number;
  hasPath: boolean;
  onDuplicate: () => void;
  onCopy: () => void;
  onSave: () => void;
  onReveal: () => void;
  onDelete: () => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div
      className="canvas-context-menu"
      role="menu"
      style={{ left: x, top: y }}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <button type="button" role="menuitem" onClick={() => { onDuplicate(); onClose(); }}>
        {t("canvas.duplicate")}
      </button>
      <button type="button" role="menuitem" onClick={() => { onCopy(); onClose(); }}>
        {t("canvas.copy")}
      </button>
      <button type="button" role="menuitem" disabled={!hasPath} onClick={() => { onSave(); onClose(); }}>
        {t("canvas.saveAs")}
      </button>
      <button type="button" role="menuitem" disabled={!hasPath} onClick={() => { onReveal(); onClose(); }}>
        {t("canvas.reveal")}
      </button>
      <button type="button" role="menuitem" onClick={() => { onDelete(); onClose(); }}>
        {t("canvas.removeNode")}
      </button>
    </div>
  );
}
