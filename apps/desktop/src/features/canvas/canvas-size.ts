import type { MediaCanvasParams } from "@pi-desktop/shared";
import {
  composeFor,
  defaultResolutionFor,
  ratioById,
  ratiosFor,
  resolutionsFor,
  sizeValid,
} from "../workbench/presets";

export const DEFAULT_SIZE = "__default__";
export const CUSTOM_SIZE = "__custom__";

export type CanvasSizeSelection = {
  ratioId: string;
  resolution: number;
  custom: string;
};

/** Recognise a saved `WIDTHxHEIGHT` as one of the preset ratio/resolution pairs. */
export function parseCanvasSize(
  capability: "image" | "video",
  size: string | undefined,
): CanvasSizeSelection {
  const trimmed = size?.trim() ?? "";
  if (!trimmed) {
    return { ratioId: DEFAULT_SIZE, resolution: defaultResolutionFor(capability), custom: "" };
  }
  for (const ratio of ratiosFor(capability)) {
    for (const resolution of resolutionsFor(capability)) {
      if (composeFor(capability, ratio, resolution) === trimmed) {
        return { ratioId: ratio.id, resolution, custom: "" };
      }
    }
  }
  return { ratioId: CUSTOM_SIZE, resolution: defaultResolutionFor(capability), custom: trimmed };
}

/** The size a selection sends, `""` for the provider default, or `null` if invalid. */
export function sizeForSelection(
  capability: "image" | "video",
  selection: CanvasSizeSelection,
): string | null {
  if (selection.ratioId === DEFAULT_SIZE) return "";
  if (selection.ratioId === CUSTOM_SIZE) {
    return sizeValid(capability, selection.custom) ? selection.custom.trim() : null;
  }
  const ratio = ratioById(capability, selection.ratioId);
  if (!ratio) return null;
  return composeFor(capability, ratio, selection.resolution);
}

export function withCanvasSize(params: MediaCanvasParams, size: string): MediaCanvasParams {
  const { size: _previous, ...rest } = params;
  return size ? { ...rest, size } : rest;
}
