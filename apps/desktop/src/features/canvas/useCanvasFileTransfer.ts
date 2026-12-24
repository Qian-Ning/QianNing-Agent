import { type Dispatch, type MutableRefObject, type SetStateAction, useCallback } from "react";
import { isMediaCanvasDocument, type MediaCanvasDocument, type MediaCanvasOp, type MediaCanvasSummary } from "@pi-desktop/shared";
import { api } from "../../lib/api";
import { mergeCanvasOps } from "./canvas-helpers";
import { importCanvasProject } from "./canvas-project-actions";

type Params = {
  documentRef: MutableRefObject<MediaCanvasDocument | null>;
  flush: MutableRefObject<() => Promise<void>>;
  clearSaveTimer: () => void;
  generationRef: MutableRefObject<number>;
  changesRef: MutableRefObject<number>;
  savedChangesRef: MutableRefObject<number>;
  setConflict: Dispatch<SetStateAction<MediaCanvasDocument | null>>;
  setError: Dispatch<SetStateAction<string | null>>;
  setDocument: (next: MediaCanvasDocument | null) => void;
  setCanvases: Dispatch<SetStateAction<MediaCanvasSummary[]>>;
  applyOps: (ops: MediaCanvasOp[]) => void;
};

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** Export the active canvas to JSON, or import a file as a new active project. */
export function useCanvasFileTransfer({
  documentRef,
  flush,
  clearSaveTimer,
  generationRef,
  changesRef,
  savedChangesRef,
  setConflict,
  setError,
  setDocument,
  setCanvases,
  applyOps,
}: Params) {
  const exportCanvas = useCallback(async () => {
    const current = documentRef.current;
    if (!current) return;
    try {
      const result = await api.exportMediaCanvas({
        fileName: current.title,
        json: JSON.stringify(current, null, 2),
      });
      if (!result.ok && !result.cancelled) setError("MEDIA_SAVE_FAILED");
    } catch {
      setError("MEDIA_SAVE_FAILED");
    }
  }, [documentRef, setError]);

  const importCanvas = useCallback(async () => {
    await flush.current();
    try {
      const picked = await api.importMediaCanvas();
      if (picked.cancelled) return;
      if (!picked.ok) {
        setError("MEDIA_CANVAS_INVALID");
        return;
      }
      const imported = await importCanvasProject(picked.document);
      clearSaveTimer();
      generationRef.current += 1;
      changesRef.current = 0;
      savedChangesRef.current = 0;
      setConflict(null);
      setError(null);
      setDocument(imported.canvas);
      setCanvases((list) => [imported.summary, ...list]);
    } catch (caught) {
      setError(messageOf(caught));
    }
  }, [clearSaveTimer, changesRef, documentRef, flush, generationRef, savedChangesRef, setCanvases, setConflict, setDocument, setError]);

  const mergeCanvas = useCallback(async () => {
    await flush.current();
    try {
      const picked = await api.importMediaCanvas();
      if (picked.cancelled) return;
      if (!picked.ok || !isMediaCanvasDocument(picked.document)) {
        setError("MEDIA_CANVAS_INVALID");
        return;
      }
      const current = documentRef.current;
      if (!current) return;
      const ops = mergeCanvasOps(current, picked.document);
      if (!ops.length) return;
      applyOps(ops);
      setError(null);
    } catch (caught) {
      setError(messageOf(caught));
    }
  }, [applyOps, documentRef, flush, setError]);

  return { exportCanvas, importCanvas, mergeCanvas };
}
