import { useEffect } from "react";
import type { MediaCanvasNode } from "@pi-desktop/shared";

type ShortcutContext = {
  selectedNode: MediaCanvasNode | null;
  selectedNodeId: string | null;
  selectedIds: string[];
  clearSelection: () => void;
  selectAll: () => void;
  generate: () => void;
  fit: () => void;
  undo: () => void;
  redo: () => void;
  copy: (ids: string | string[]) => void;
  paste: () => void;
  duplicate: (ids: string | string[]) => void;
  remove: (ids: string | string[]) => void;
  nudge: (dx: number, dy: number) => void;
};

const ARROW_DIRECTIONS: Readonly<Record<string, readonly [number, number]>> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
};

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable;
}

function handleHistory(
  event: KeyboardEvent,
  key: string,
  mod: boolean,
  typing: boolean,
  context: ShortcutContext,
): boolean {
  if (!mod || (key !== "z" && key !== "y") || typing) return false;
  event.preventDefault();
  if (key === "y" || event.shiftKey) context.redo();
  else context.undo();
  return true;
}

function handleSelectAll(
  event: KeyboardEvent,
  key: string,
  mod: boolean,
  typing: boolean,
  context: ShortcutContext,
): boolean {
  if (!mod || key !== "a" || typing) return false;
  event.preventDefault();
  context.selectAll();
  return true;
}

function handleClipboard(
  event: KeyboardEvent,
  key: string,
  mod: boolean,
  typing: boolean,
  context: ShortcutContext,
): boolean {
  if (!mod || typing || !context.selectedIds.length) return false;
  if (key === "c") {
    event.preventDefault();
    context.copy(context.selectedIds);
    return true;
  }
  if (key === "v") {
    event.preventDefault();
    context.paste();
    return true;
  }
  if (key === "d") {
    event.preventDefault();
    context.duplicate(context.selectedIds);
    return true;
  }
  return false;
}

function handleNodeKey(
  event: KeyboardEvent,
  mod: boolean,
  typing: boolean,
  context: ShortcutContext,
): boolean {
  if (mod && event.key === "Enter" && context.selectedNode) {
    event.preventDefault();
    context.generate();
    return true;
  }
  if (!mod && !typing && event.key.toLowerCase() === "f") {
    event.preventDefault();
    context.fit();
    return true;
  }
  if (event.key === "Escape" && !typing) {
    context.clearSelection();
    return true;
  }
  if ((event.key === "Delete" || event.key === "Backspace") && !typing && context.selectedIds.length) {
    event.preventDefault();
    context.remove(context.selectedIds);
    return true;
  }
  const direction = ARROW_DIRECTIONS[event.key];
  if (direction && !typing && !mod && !event.altKey && context.selectedIds.length) {
    event.preventDefault();
    const step = event.shiftKey ? 10 : 1;
    context.nudge(direction[0] * step, direction[1] * step);
    return true;
  }
  return false;
}

/** Canvas keyboard shortcuts; text fields keep their native editing keys. */
export function useCanvasShortcuts(context: ShortcutContext) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = isTypingTarget(event.target);
      const mod = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();
      if (handleHistory(event, key, mod, typing, context)) return;
      if (handleSelectAll(event, key, mod, typing, context)) return;
      if (handleClipboard(event, key, mod, typing, context)) return;
      handleNodeKey(event, mod, typing, context);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });
}
