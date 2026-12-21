import { useEffect, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import {
  MAX_CANVAS_NODE_HEIGHT,
  MAX_CANVAS_NODE_WIDTH,
  MIN_CANVAS_NODE_HEIGHT,
  MIN_CANVAS_NODE_WIDTH,
  clampCanvasNodeSize,
} from "./canvas-helpers";

/** Numeric width and height fields for the selected node. */
export function CanvasSizeFields({
  width,
  height,
  onResize,
}: {
  width: number;
  height: number;
  onResize: (width: number, height: number) => void;
}) {
  const { t } = useTranslation();
  const [draftWidth, setDraftWidth] = useState(String(width));
  const [draftHeight, setDraftHeight] = useState(String(height));
  useEffect(() => {
    setDraftWidth(String(width));
    setDraftHeight(String(height));
  }, [width, height]);
  const commit = () => {
    const parsedWidth = Number.parseInt(draftWidth, 10);
    const parsedHeight = Number.parseInt(draftHeight, 10);
    if (!Number.isFinite(parsedWidth) || !Number.isFinite(parsedHeight)) {
      setDraftWidth(String(width));
      setDraftHeight(String(height));
      return;
    }
    const next = clampCanvasNodeSize(parsedWidth, parsedHeight);
    if (next.width !== width || next.height !== height) onResize(next.width, next.height);
    setDraftWidth(String(next.width));
    setDraftHeight(String(next.height));
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") event.currentTarget.blur();
  };
  return (
    <div className="canvas-size-fields">
      <label className="canvas-field">
        <span>{t("canvas.nodeWidth")}</span>
        <input
          type="number"
          min={MIN_CANVAS_NODE_WIDTH}
          max={MAX_CANVAS_NODE_WIDTH}
          value={draftWidth}
          onChange={(event) => setDraftWidth(event.target.value)}
          onBlur={commit}
          onKeyDown={onKeyDown}
        />
      </label>
      <label className="canvas-field">
        <span>{t("canvas.nodeHeight")}</span>
        <input
          type="number"
          min={MIN_CANVAS_NODE_HEIGHT}
          max={MAX_CANVAS_NODE_HEIGHT}
          value={draftHeight}
          onChange={(event) => setDraftHeight(event.target.value)}
          onBlur={commit}
          onKeyDown={onKeyDown}
        />
      </label>
    </div>
  );
}
