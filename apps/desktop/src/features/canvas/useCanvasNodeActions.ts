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
  setSelectedNodeId,
}: {
  document: MediaCanvasDocument | null;
  activeSessionId: string;
  applyOps: (ops: readonly MediaCanvasOp[], record?: boolean) => MediaCanvasDocument | null;
  setError: (message: string | null) => void;
  setSelectedNodeId: Dispatch<SetStateAction<string | null>>;
}) {
  const clipboard = useRef<MediaCanvasNode | null>(null);
  const pasteCount = useRef(0);

  const duplicate = useCallback(
    (nodeId: string) => {
      const node = document?.nodes.find((entry) => entry.id === nodeId);
      if (!node) return;
      const copy = cloneCanvasNode(node, crypto.randomUUID(), new Date().toISOString());
      if (applyOps([{ type: "add_node", node: copy }])) setSelectedNodeId(copy.id);
    },
    [applyOps, document, setSelectedNodeId],
  );

  const copy = useCallback(
    (nodeId: string) => {
      const node = document?.nodes.find((entry) => entry.id === nodeId);
      if (!node) return;
      clipboard.current = node;
      pasteCount.current = 0;
    },
    [document],
  );

  const paste = useCallback(() => {
    if (!document || !clipboard.current) return;
    pasteCount.current += 1;
    const copy = cloneCanvasNode(
      clipboard.current,
      crypto.randomUUID(),
      new Date().toISOString(),
      40 * pasteCount.current,
    );
    if (applyOps([{ type: "add_node", node: copy }])) setSelectedNodeId(copy.id);
  }, [applyOps, document, setSelectedNodeId]);

  const remove = useCallback(
    (nodeId: string) => {
      applyOps([{ type: "remove_node", id: nodeId }]);
      setSelectedNodeId((current) => (current === nodeId ? null : current));
    },
    [applyOps, setSelectedNodeId],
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
      if (applied) setSelectedNodeId(derived.node.id);
    },
    [applyOps, document, setSelectedNodeId],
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
