import { useTranslation } from "react-i18next";
import type { CanvasAlignMode } from "./canvas-helpers";

/** Context menu for a node, positioned in board coordinates. */
export function CanvasContextMenu({
  x,
  y,
  hasPath,
  onFocus,
  onGenerateQueue,
  onGenerateQueueStopOnError,
  onGenerateQueueRetry,
  canCopyParams,
  canPasteParams,
  onCopyParams,
  onPasteParams,
  canExport,
  onExport,
  selectedCount,
  onDuplicate,
  onCopy,
  onSave,
  onReveal,
  onDelete,
  onAlign,
  onAutoLayout,
  canAutoLayoutSelected,
  onAutoLayoutSelected,
  canGroup,
  canUngroup,
  onCreateGroup,
  onUngroup,
  onClose,
}: {
  x: number;
  y: number;
  hasPath: boolean;
  onFocus: () => void;
  onGenerateQueue: () => void;
  onGenerateQueueStopOnError: () => void;
  onGenerateQueueRetry: () => void;
  canCopyParams: boolean;
  canPasteParams: boolean;
  onCopyParams: () => void;
  onPasteParams: () => void;
  canExport: boolean;
  onExport: () => void;
  selectedCount: number;
  onDuplicate: () => void;
  onCopy: () => void;
  onSave: () => void;
  onReveal: () => void;
  onDelete: () => void;
  onAlign: (mode: CanvasAlignMode) => void;
  onAutoLayout: () => void;
  canAutoLayoutSelected: boolean;
  onAutoLayoutSelected: () => void;
  canGroup: boolean;
  canUngroup: boolean;
  onCreateGroup: () => void;
  onUngroup: () => void;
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
      <button type="button" role="menuitem" onClick={() => { onFocus(); onClose(); }}>
        {t("canvas.focus")}
      </button>
      {selectedCount > 1 ? (
        <button type="button" role="menuitem" onClick={() => { onGenerateQueue(); onClose(); }}>
          {t("canvas.generateQueue")}
        </button>
      ) : null}
      <div className="canvas-context-menu-divider" />
      <button type="button" role="menuitem" onClick={() => { onDuplicate(); onClose(); }}>
        {t("canvas.duplicate")}
      </button>
      <button type="button" role="menuitem" onClick={() => { onCopy(); onClose(); }}>
        {t("canvas.copy")}
      </button>
      <button type="button" role="menuitem" disabled={!canCopyParams} onClick={() => { onCopyParams(); onClose(); }}>
        {t("canvas.copyParams")}
      </button>
      <button type="button" role="menuitem" disabled={!canPasteParams} onClick={() => { onPasteParams(); onClose(); }}>
        {t("canvas.pasteParams")}
      </button>
      <button type="button" role="menuitem" disabled={!canExport} onClick={() => { onExport(); onClose(); }}>
        {t("canvas.exportSelected")}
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
      {selectedCount > 1 ? (
        <>
          <div className="canvas-context-menu-divider" />
          <button type="button" role="menuitem" onClick={() => { onAlign("left"); onClose(); }}>
            {t("canvas.alignLeft")}
          </button>
          <button type="button" role="menuitem" onClick={() => { onAlign("center-h"); onClose(); }}>
            {t("canvas.alignCenterH")}
          </button>
          <button type="button" role="menuitem" onClick={() => { onAlign("top"); onClose(); }}>
            {t("canvas.alignTop")}
          </button>
          <button type="button" role="menuitem" onClick={() => { onAlign("center-v"); onClose(); }}>
            {t("canvas.alignCenterV")}
          </button>
          <button type="button" role="menuitem" onClick={() => { onAlign("distribute-h"); onClose(); }}>
            {t("canvas.distributeH")}
          </button>
          <button type="button" role="menuitem" onClick={() => { onAlign("distribute-v"); onClose(); }}>
            {t("canvas.distributeV")}
          </button>
          <button type="button" role="menuitem" onClick={() => { onAutoLayout(); onClose(); }}>
            {t("canvas.autoLayout")}
          </button>
          <button type="button" role="menuitem" disabled={!canAutoLayoutSelected} onClick={() => { onAutoLayoutSelected(); onClose(); }}>
            {t("canvas.autoLayoutSelected")}
          </button>
          <button type="button" role="menuitem" disabled={!canGroup} onClick={() => { onCreateGroup(); onClose(); }}>
            {t("canvas.createGroup")}
          </button>
          <button type="button" role="menuitem" disabled={!canUngroup} onClick={() => { onUngroup(); onClose(); }}>
            {t("canvas.ungroup")}
          </button>
        </>
      ) : null}
    </div>
  );
}
