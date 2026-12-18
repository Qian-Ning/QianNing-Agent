import { type Dispatch, type SetStateAction, useEffect } from "react";
import type { MediaCanvasNode } from "@pi-desktop/shared";

type ShortcutContext = {
  selectedNode: MediaCanvasNode | null;
  selectedNodeId: string | null;
  setSelectedNodeId: Dispatch<SetStateAction<string | null>>;
  generate: () => void;
  undo: () => void;
  redo: () => void;
  copy: (id: string) => void;
  paste: () => void;
  duplicate: (id: string) => void;
  remove: (id: string) => void;
};

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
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

function handleClipboard(
  event: KeyboardEvent,
  key: string,
  mod: boolean,
  typing: boolean,
  context: ShortcutContext,
): boolean {
  if (!mod || typing) return false;
  if (key === "c" && context.selectedNodeId) {
    event.preventDefault();
    context.copy(context.selectedNodeId);
    return true;
  }
  if (key === "v") {
    event.preventDefault();
    context.paste();
    return true;
  }
  if (key === "d" && context.selectedNodeId) {
    event.preventDefault();
    context.duplicate(context.selectedNodeId);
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
  if (event.key === "Escape" && !typing) {
    context.setSelectedNodeId(null);
    return true;
  }
  if ((event.key === "Delete" || event.key === "Backspace") && !typing && context.selectedNodeId) {
    event.preventDefault();
    context.remove(context.selectedNodeId);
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
      if (handleClipboard(event, key, mod, typing, context)) return;
      handleNodeKey(event, mod, typing, context);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });
}
