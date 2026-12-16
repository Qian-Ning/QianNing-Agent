import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";

export function CanvasOutputStrip({
  node,
  onSelectPrimary,
}: {
  node: MediaCanvasNode;
  onSelectPrimary: (outputId: string) => void;
}) {
  const { t } = useTranslation();
  if (node.outputs.length <= 1) return null;
  const primaryId = node.primaryOutputId ?? node.outputs[0]?.id;
  return (
    <div className="canvas-output-strip" aria-label={t("canvas.outputs")}>
      {node.outputs.map((item, index) => {
        const thumb = item.thumbUrl ?? item.url;
        const primary = item.id === primaryId;
        return (
          <button
            key={item.id}
            type="button"
            className={`canvas-output-thumb ${primary ? "is-primary" : ""}`}
            aria-pressed={primary}
            title={`${t("canvas.outputs")} ${index + 1}`}
            onClick={() => onSelectPrimary(item.id)}
          >
            {thumb ? <img src={thumb} alt="" /> : <span>{index + 1}</span>}
          </button>
        );
      })}
    </div>
  );
}
