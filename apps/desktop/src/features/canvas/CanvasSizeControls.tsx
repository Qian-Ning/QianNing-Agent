import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Input, Select } from "../../components/ui";
import {
  CUSTOM_SIZE,
  DEFAULT_SIZE,
  parseCanvasSize,
  sizeForSelection,
  type CanvasSizeSelection,
} from "./canvas-size";
import { ratiosFor, resolutionTierLabel, resolutionsFor } from "../workbench/presets";

export function CanvasSizeControls({
  capability,
  size,
  onChange,
}: {
  capability: "image" | "video";
  size: string;
  onChange: (size: string) => void;
}) {
  const { t } = useTranslation();
  const [selection, setSelection] = useState(() => parseCanvasSize(capability, size));
  useEffect(() => {
    setSelection(parseCanvasSize(capability, size));
  }, [capability, size]);

  const change = (next: CanvasSizeSelection) => {
    setSelection(next);
    const value = sizeForSelection(capability, next);
    if (value !== null) onChange(value);
  };
  const ratios = ratiosFor(capability);
  const resolutions = resolutionsFor(capability);
  return (
    <div className="canvas-size-grid">
      <label className="canvas-field">
        <span>{t("canvas.ratio")}</span>
        <Select
          value={selection.ratioId}
          onChange={(event) => change({ ...selection, ratioId: event.target.value })}
        >
          <option value={DEFAULT_SIZE}>{t("canvas.sizeDefault")}</option>
          {ratios.map((ratio) => (
            <option key={ratio.id} value={ratio.id}>
              {ratio.label}
            </option>
          ))}
          <option value={CUSTOM_SIZE}>{t("canvas.sizeCustom")}</option>
        </Select>
      </label>
      {selection.ratioId !== DEFAULT_SIZE && selection.ratioId !== CUSTOM_SIZE ? (
        <label className="canvas-field">
          <span>{t("canvas.resolution")}</span>
          <Select
            value={String(selection.resolution)}
            onChange={(event) =>
              change({ ...selection, resolution: Number(event.target.value) })
            }
          >
            {resolutions.map((resolution) => (
              <option key={resolution} value={resolution}>
                {resolutionTierLabel(capability, resolution)}
              </option>
            ))}
          </Select>
        </label>
      ) : null}
      {selection.ratioId === CUSTOM_SIZE ? (
        <label className="canvas-field">
          <span>{t("canvas.customSize")}</span>
          <Input
            value={selection.custom}
            placeholder="1024x1024"
            onChange={(event) => change({ ...selection, custom: event.target.value })}
          />
        </label>
      ) : null}
    </div>
  );
}
