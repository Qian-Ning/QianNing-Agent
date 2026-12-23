import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { formatMediaDimensions, formatMediaDuration, primaryOutputOf } from "./canvas-helpers";

/** Primary output path and MIME type with a copy button. */
export function CanvasOutputInfo({ node }: { node: MediaCanvasNode }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const output = primaryOutputOf(node);
  const [metadata, setMetadata] = useState("");
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );
  useEffect(() => {
    const url = output?.url;
    if (!url || (node.type !== "image" && node.type !== "video")) {
      setMetadata("");
      return;
    }
    let cancelled = false;
    setMetadata("");
    if (node.type === "video") {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.muted = true;
      video.onloadedmetadata = () => {
        const dimensions = formatMediaDimensions(video.videoWidth, video.videoHeight);
        const duration = formatMediaDuration(video.duration);
        if (!cancelled) setMetadata([dimensions, duration].filter(Boolean).join(" · "));
      };
      video.onerror = () => {
        if (!cancelled) setMetadata("");
      };
      video.src = url;
      return () => {
        cancelled = true;
        video.onloadedmetadata = null;
        video.onerror = null;
        video.removeAttribute("src");
        video.load();
      };
    }
    const image = new Image();
    image.onload = () => {
      if (!cancelled) setMetadata(formatMediaDimensions(image.naturalWidth, image.naturalHeight));
    };
    image.onerror = () => {
      if (!cancelled) setMetadata("");
    };
    image.src = url;
    return () => {
      cancelled = true;
      image.onload = null;
      image.onerror = null;
    };
  }, [node.type, output?.url]);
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
      {output.mimeType || metadata ? (
        <span className="canvas-output-mime">
          {[output.mimeType, metadata].filter(Boolean).join(" · ")}
        </span>
      ) : null}
    </div>
  );
}
