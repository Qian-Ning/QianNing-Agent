import { useTranslation } from "react-i18next";
import type { MediaCanvasNode, MediaCanvasNodePatch } from "@pi-desktop/shared";

type Props = {
  node: MediaCanvasNode;
  onPatch: (patch: MediaCanvasNodePatch) => void;
  onDelete: () => void;
  onClose: () => void;
};

export function CanvasInspector({ node, onPatch, onDelete, onClose }: Props) {
  const { t } = useTranslation();
  const output = node.outputs.find((item) => item.id === node.primaryOutputId) ?? node.outputs[0];
  const preview = output?.thumbUrl ?? output?.url;
  return (
    <aside className="canvas-inspector" aria-label={t("canvas.inspector")}>
      <div className="canvas-inspector-head">
        <div>
          <span className="canvas-node-kind">
            {t(node.type === "image" ? "canvas.kindImage" : "canvas.kindVideo")}
          </span>
          <strong className="canvas-inspector-id">{node.id.slice(0, 8)}</strong>
        </div>
        <button type="button" className="canvas-icon-button" onClick={onClose} aria-label={t("canvas.close")}>
          ×
        </button>
      </div>

      {preview ? (
        <div className="canvas-inspector-preview">
          {node.type === "video" ? (
            <video src={output?.url} poster={output?.thumbUrl} controls />
          ) : (
            <img src={preview} alt={node.prompt || t("canvas.kindImage")} />
          )}
        </div>
      ) : null}

      <label className="canvas-field">
        <span>{t("canvas.prompt")}</span>
        <textarea
          value={node.prompt}
          rows={5}
          placeholder={t("canvas.promptPlaceholder")}
          onChange={(event) => onPatch({ prompt: event.target.value })}
        />
      </label>

      <dl className="canvas-facts">
        <div>
          <dt>{t("canvas.model")}</dt>
          <dd>{node.model ? node.model.modelId : t("canvas.noModel")}</dd>
        </div>
        <div>
          <dt>{t("canvas.outputs")}</dt>
          <dd>{node.outputs.length}</dd>
        </div>
        <div>
          <dt>{t("canvas.status")}</dt>
          <dd>{node.status}</dd>
        </div>
      </dl>

      {node.error ? (
        <p className="canvas-error">
          <strong>{node.error.code}</strong>
          {node.error.message ? <span>{node.error.message}</span> : null}
        </p>
      ) : null}

      <button type="button" className="canvas-danger-button" onClick={onDelete}>
        {t("canvas.removeNode")}
      </button>
    </aside>
  );
}
