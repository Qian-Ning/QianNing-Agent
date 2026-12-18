import { useTranslation } from "react-i18next";

/** Context menu for a node, positioned in board coordinates. */
export function CanvasContextMenu({
  x,
  y,
  hasPath,
  selectedCount,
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
  selectedCount: number;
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
      <button type="button" role="menuitem" disabled={!hasPath || selectedCount > 1} onClick={() => { onSave(); onClose(); }}>
        {t("canvas.saveAs")}
      </button>
      <button type="button" role="menuitem" disabled={!hasPath || selectedCount > 1} onClick={() => { onReveal(); onClose(); }}>
        {t("canvas.reveal")}
      </button>
      <button type="button" role="menuitem" onClick={() => { onDelete(); onClose(); }}>
        {selectedCount > 1 ? t("canvas.removeSelected", { count: selectedCount }) : t("canvas.removeNode")}
      </button>
    </div>
  );
}
