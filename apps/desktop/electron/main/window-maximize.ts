import type { Rectangle } from "electron";

export type MaximizeTogglePlan = "unmaximize" | "restoreWindowed" | "maximize";

const COVER_SLACK_PX = 8;

export function boundsCoverWorkArea(bounds: Rectangle, workArea: Rectangle): boolean {
  return (
    bounds.x <= workArea.x + COVER_SLACK_PX &&
    bounds.y <= workArea.y + COVER_SLACK_PX &&
    bounds.x + bounds.width >= workArea.x + workArea.width - COVER_SLACK_PX &&
    bounds.y + bounds.height >= workArea.y + workArea.height - COVER_SLACK_PX
  );
}

export function planMaximizeToggle(input: {
  isMaximized: boolean;
  isFullScreen: boolean;
  platform: string;
  bounds: Rectangle;
  workArea: Rectangle | null;
}): MaximizeTogglePlan {
  if (input.isMaximized) return "unmaximize";
  if (
    input.platform === "win32" &&
    !input.isFullScreen &&
    input.workArea &&
    boundsCoverWorkArea(input.bounds, input.workArea)
  ) {
    return "restoreWindowed";
  }
  return "maximize";
}

export function windowedRestoreBounds(input: {
  workArea: Rectangle;
  lastNormal: Rectangle | null;
  minWidth: number;
  minHeight: number;
}): Rectangle {
  const { workArea } = input;
  const lastNormal = input.lastNormal;
  if (
    lastNormal &&
    lastNormal.width >= input.minWidth &&
    lastNormal.height >= input.minHeight &&
    !boundsCoverWorkArea(lastNormal, workArea) &&
    lastNormal.x >= workArea.x &&
    lastNormal.y >= workArea.y &&
    lastNormal.x + lastNormal.width <= workArea.x + workArea.width &&
    lastNormal.y + lastNormal.height <= workArea.y + workArea.height
  ) {
    return lastNormal;
  }
  const width = Math.min(Math.max(Math.round(workArea.width * 2 / 3), input.minWidth), workArea.width);
  const height = Math.min(Math.max(Math.round(workArea.height * 2 / 3), input.minHeight), workArea.height);
  return {
    x: Math.round(workArea.x + (workArea.width - width) / 2),
    y: Math.round(workArea.y + (workArea.height - height) / 2),
    width,
    height,
  };
}
