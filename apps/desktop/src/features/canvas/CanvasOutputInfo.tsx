import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { primaryOutputOf } from "./canvas-helpers";

/** Primary output path and MIME type with a copy button. */
export function CanvasOutputInfo({ node }: { node: MediaCanvasNode }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const output = primaryOutputOf(node);
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );
  if (!output?.path) return null;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output.path ?? "");
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard access is best effort */
    }
  };
  return (
    <div className="canvas-output-info">
      <div className="canvas-output-info-head">
        <span>{t("canvas.outputPath")}</span>
        <button type="button" onClick={() => void copy()}>
          {copied ? t("canvas.pathCopied") : t("canvas.copyPath")}
        </button>
      </div>
      <code className="canvas-output-path" title={output.path}>
        {output.path}
      </code>
      {output.mimeType ? <span className="canvas-output-mime">{output.mimeType}</span> : null}
    </div>
  );
}
