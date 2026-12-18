import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { primaryOutputOf } from "./canvas-helpers";

export function CanvasFileActions({
  node,
  onSave,
  onReveal,
}: {
  node: MediaCanvasNode;
  onSave: () => void;
  onReveal: () => void;
}) {
  const { t } = useTranslation();
  if (!primaryOutputOf(node)?.path) return null;
  return (
    <div className="canvas-action-row">
      <button type="button" className="canvas-ghost-button" onClick={onSave}>
        {t("canvas.saveAs")}
      </button>
      <button type="button" className="canvas-ghost-button" onClick={onReveal}>
        {t("canvas.reveal")}
      </button>
    </div>
  );
}
