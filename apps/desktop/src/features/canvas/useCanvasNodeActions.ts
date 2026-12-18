import { type Dispatch, type SetStateAction, useCallback, useRef } from "react";
import type { MediaCanvasDocument, MediaCanvasNode, MediaCanvasOp } from "@pi-desktop/shared";
import { api } from "../../lib/api";
import { cloneCanvasNode, deriveDraftFromImage, primaryOutputOf } from "./canvas-helpers";

/** Copy/duplicate/delete and the output file actions for a canvas node. */
export function useCanvasNodeActions({
  document,
  activeSessionId,
  applyOps,
  setError,
  setSelectedIds,
}: {
  document: MediaCanvasDocument | null;
  activeSessionId: string;
  applyOps: (ops: readonly MediaCanvasOp[], record?: boolean) => MediaCanvasDocument | null;
  setError: (message: string | null) => void;
  setSelectedIds: Dispatch<SetStateAction<string[]>>;
}) {
  const clipboard = useRef<MediaCanvasNode[]>([]);
  const pasteCount = useRef(0);

  const duplicate = useCallback(
    (nodeIds: string | string[]) => {
      const ids = Array.isArray(nodeIds) ? nodeIds : [nodeIds];
      const now = new Date().toISOString();
      const copies = (document?.nodes ?? [])
        .filter((entry) => ids.includes(entry.id))
        .map((entry) => cloneCanvasNode(entry, crypto.randomUUID(), now));
      if (!copies.length) return;
      const applied = applyOps(copies.map((node) => ({ type: "add_node", node })));
      if (applied) setSelectedIds(copies.map((node) => node.id));
    },
    [applyOps, document, setSelectedIds],
  );

  const copy = useCallback(
    (nodeIds: string | string[]) => {
      const ids = Array.isArray(nodeIds) ? nodeIds : [nodeIds];
      const nodes = (document?.nodes ?? []).filter((entry) => ids.includes(entry.id));
      if (!nodes.length) return;
      clipboard.current = nodes;
      pasteCount.current = 0;
    },
    [document],
  );

  const paste = useCallback(() => {
    if (!document || !clipboard.current.length) return;
    pasteCount.current += 1;
    const now = new Date().toISOString();
    const offset = 40 * pasteCount.current;
    const copies = clipboard.current.map((node) =>
      cloneCanvasNode(node, crypto.randomUUID(), now, offset),
    );
    const applied = applyOps(copies.map((node) => ({ type: "add_node", node })));
    if (applied) setSelectedIds(copies.map((node) => node.id));
  }, [applyOps, document, setSelectedIds]);

  const remove = useCallback(
    (nodeIds: string | string[]) => {
      const ids = Array.isArray(nodeIds) ? nodeIds : [nodeIds];
      if (!ids.length) return;
      applyOps(ids.map((id) => ({ type: "remove_node", id })));
      setSelectedIds((current) => current.filter((id) => !ids.includes(id)));
    },
    [applyOps, setSelectedIds],
  );

  const derive = useCallback(
    (sourceId: string, type: "image" | "video") => {
      const source = document?.nodes.find((entry) => entry.id === sourceId);
      const derived = source
        ? deriveDraftFromImage(source, type, new Date().toISOString())
        : null;
      if (!derived) return;
      const applied = applyOps([
        { type: "add_node", node: derived.node },
        { type: "add_edge", edge: derived.edge },
      ]);
      if (applied) setSelectedIds([derived.node.id]);
    },
    [applyOps, document, setSelectedIds],
  );

  const pathFor = (nodeId: string): string | undefined => {
    const node = document?.nodes.find((entry) => entry.id === nodeId);
    return node ? primaryOutputOf(node)?.path : undefined;
  };

  const savePrimary = useCallback(
    async (nodeId: string) => {
      const path = pathFor(nodeId);
      if (!path) return;
      try {
        const result = await api.workbenchSaveAs({ sessionId: activeSessionId, path });
        if (!result.ok && !result.cancelled) setError("MEDIA_SAVE_FAILED");
      } catch {
        setError("MEDIA_SAVE_FAILED");
      }
    },
    [activeSessionId, document, setError],
  );

  const revealPrimary = useCallback(
    async (nodeId: string) => {
      const path = pathFor(nodeId);
      if (!path) return;
      try {
        const result = await api.workbenchReveal({ sessionId: activeSessionId, path });
        if (!result.ok) setError("MEDIA_REVEAL_FAILED");
      } catch {
        setError("MEDIA_REVEAL_FAILED");
      }
    },
    [activeSessionId, document, setError],
  );

  return { duplicate, copy, paste, remove, derive, savePrimary, revealPrimary };
}
