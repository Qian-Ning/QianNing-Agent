import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { previewSources } from "./canvas-helpers";

/**
 * Renders a node's primary output and degrades honestly when the file was
 * removed from the library after the canvas was saved: the derived thumb is
 * tried first, the full-size render second, then a missing-asset placeholder.
 */
export function CanvasMediaPreview({
  node,
  controls = false,
}: {
  node: MediaCanvasNode;
  controls?: boolean;
}) {
  const { t } = useTranslation();
  const output = node.outputs.find((item) => item.id === node.primaryOutputId) ?? node.outputs[0];
  const sources = previewSources(output);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSourceIndex(0);
    setFailed(false);
  }, [output?.id, output?.thumbUrl, output?.url]);

  if (!output || !sources.length || failed) {
    return (
      <span className="canvas-media-missing" role="img" aria-label={t("canvas.assetMissing")}>
        {t("canvas.assetMissing")}
      </span>
    );
  }

  if (node.type === "video" && output.url) {
    return (
      <video
        src={output.url}
        poster={output.thumbUrl}
        controls={controls}
        muted={!controls}
        playsInline
        preload={controls ? "metadata" : "none"}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <img
      src={sources[Math.min(sourceIndex, sources.length - 1)]}
      alt={node.prompt || t("canvas.kindImage")}
      draggable={false}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (sourceIndex + 1 < sources.length) setSourceIndex(sourceIndex + 1);
        else setFailed(true);
      }}
    />
  );
}
