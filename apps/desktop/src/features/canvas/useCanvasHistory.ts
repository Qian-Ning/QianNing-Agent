import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import type { MediaCanvasDocument } from "@pi-desktop/shared";
import { CanvasHistory, type CanvasHistoryStorage, loadCanvasHistory, saveCanvasHistory } from "./canvas-history";

/**
 * Undo/redo for document-changing edits only. Viewport and generation-status
 * writes pass `record = false`, so undo steps are the moves, node edits, and
 * edges the user made rather than every pointer event.
 */
function localHistoryStorage(): CanvasHistoryStorage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function useCanvasHistory({
  documentId,
  documentRevision,
  documentRef,
  setDocument,
  schedule,
  changesRef,
}: {
  documentId: string | null;
  documentRevision: number | null;
  documentRef: MutableRefObject<MediaCanvasDocument | null>;
  setDocument: (next: MediaCanvasDocument | null) => void;
  schedule: () => void;
  changesRef: MutableRefObject<number>;
}) {
  const stack = useRef(new CanvasHistory());
  const [version, setVersion] = useState(0);
  const refresh = () => setVersion((current) => current + 1);
  const revisionRef = useRef(documentRevision);
  revisionRef.current = documentRevision;

  useEffect(() => {
    const storage = localHistoryStorage();
    stack.current = documentId && storage
      ? loadCanvasHistory(storage, documentId, revisionRef.current)
      : new CanvasHistory();
    refresh();
  }, [documentId]);

  useEffect(() => {
    const storage = localHistoryStorage();
    if (!documentId || !storage || documentRevision === null) return;
    saveCanvasHistory(storage, documentId, stack.current, documentRevision);
  }, [documentId, documentRevision, version]);

  const record = useCallback((document: MediaCanvasDocument) => {
    stack.current.record(document);
    refresh();
  }, []);

  const move = useCallback(
    (direction: "undo" | "redo") => {
      const current = documentRef.current;
      const snapshot =
        direction === "undo" ? stack.current.undo(current) : stack.current.redo(current);
      if (!snapshot || !current) return;
      changesRef.current += 1;
      setDocument({ ...snapshot, revision: current.revision, updatedAt: current.updatedAt });
      schedule();
      refresh();
    },
    [changesRef, documentRef, schedule, setDocument],
  );

  const undo = useCallback(() => move("undo"), [move]);
  const redo = useCallback(() => move("redo"), [move]);

  return useMemo(
    () => ({
      record,
      undo,
      redo,
      canUndo: stack.current.canUndo,
      canRedo: stack.current.canRedo,
    }),
    // `version` is the render trigger for the stack lengths read below.
    [record, redo, undo, version],
  );
}
