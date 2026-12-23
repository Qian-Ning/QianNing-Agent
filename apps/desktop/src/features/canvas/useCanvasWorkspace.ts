import { type Dispatch, type SetStateAction, useCallback, useEffect, useRef, useState } from "react";
import {
  applyMediaCanvasOps,
  isMediaCanvasDocument,
  mediaCanvasSummary,
  type MediaCanvasDocument,
  type MediaCanvasNodeType,
  type MediaCanvasOp,
  type MediaCanvasSummary,
} from "@pi-desktop/shared";
import type { MediaLibraryEntry } from "@pi-desktop/shared";
import { api } from "../../lib/api";
import { draftNodeAt, edgeRoleFor, nodeFromLibrary, nodeSizeFor, placementPoint, recoverInterruptedNodes, screenToWorld } from "./canvas-helpers";
import { duplicateCanvasProject } from "./canvas-project-actions";
import { useCanvasFileTransfer } from "./useCanvasFileTransfer";
import { useCanvasHistory } from "./useCanvasHistory";

type BoardSize = { width: number; height: number };

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/**
 * Canvas list + active document + debounced optimistic saves.
 *
 * The host owns revisions; this hook only queues one save at a time and folds
 * the returned revision back into local state so a later edit never reuses a
 * stale baseRevision.
 */
function useCanvasBootstrap({
  setCanvases,
  setLibrary,
  setError,
  setLoading,
  clearSaveTimer,
}: {
  setCanvases: Dispatch<SetStateAction<MediaCanvasSummary[]>>;
  setLibrary: Dispatch<SetStateAction<MediaLibraryEntry[]>>;
  setError: Dispatch<SetStateAction<string | null>>;
  setLoading: Dispatch<SetStateAction<boolean>>;
  clearSaveTimer: () => void;
}) {
  useEffect(() => {
    let alive = true;
    void (async () => {
      try {
        const [listed, media] = await Promise.all([api.listMediaCanvases(), api.workbenchLibrary()]);
        if (!alive) return;
        setCanvases(listed.canvases);
        setLibrary(media.entries.filter((entry) => entry.status === "succeeded"));
      } catch (caught) {
        if (alive) setError(messageOf(caught));
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
      clearSaveTimer();
    };
  }, [clearSaveTimer, setCanvases, setError, setLibrary, setLoading]);
  return useCallback(async () => {
    const result = await api.workbenchLibrary();
    const entries = result.entries.filter((entry) => entry.status === "succeeded");
    setLibrary(entries);
    return entries;
  }, [setLibrary]);
}

export function useCanvasWorkspace() {
  const [canvases, setCanvases] = useState<MediaCanvasSummary[]>([]);
  const [library, setLibrary] = useState<MediaLibraryEntry[]>([]);
  const [document, setDocumentState] = useState<MediaCanvasDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [conflict, setConflict] = useState<MediaCanvasDocument | null>(null);
  const [error, setError] = useState<string | null>(null);

  const documentRef = useRef<MediaCanvasDocument | null>(null);
  const saveTimer = useRef<number | null>(null);
  const savingRef = useRef(false);
  const changesRef = useRef(0);
  const savedChangesRef = useRef(0);
  const generationRef = useRef(0);
  const flushRef = useRef<() => Promise<void>>(async () => {});

  const setDocument = useCallback((next: MediaCanvasDocument | null) => { documentRef.current = next; setDocumentState(next); }, []);

  const clearSaveTimer = useCallback(() => { if (saveTimer.current !== null) { window.clearTimeout(saveTimer.current); saveTimer.current = null; } }, []);

  const flush = useCallback(async () => {
    if (savingRef.current) return;
    const target = documentRef.current;
    if (!target || changesRef.current === savedChangesRef.current) return;
    savingRef.current = true;
    setSaving(true);
    const generation = generationRef.current;
    const changesAtStart = changesRef.current;
    try {
      const result = await api.saveMediaCanvas({ id: target.id, baseRevision: target.revision, document: target });
      if (generation !== generationRef.current) return;
      if (result.conflict) {
        savedChangesRef.current = changesRef.current;
        setConflict(result.canvas);
        return;
      }
      savedChangesRef.current = changesAtStart;
      const current = documentRef.current;
      if (current && current.id === target.id) {
        const next =
          changesRef.current === changesAtStart
            ? result.canvas
            : { ...current, revision: result.canvas.revision, updatedAt: result.canvas.updatedAt };
        setDocument(next);
      }
      const summary = mediaCanvasSummary(result.canvas);
      setCanvases((list) =>
        list.some((item) => item.id === summary.id)
          ? list.map((item) => (item.id === summary.id ? summary : item))
          : [summary, ...list],
      );
      if (generation === generationRef.current && changesRef.current !== changesAtStart) {
        saveTimer.current = window.setTimeout(() => void flushRef.current(), 700);
      }
    } catch (caught) {
      if (generation === generationRef.current) setError(messageOf(caught));
    } finally {
      if (generation === generationRef.current) {
        savingRef.current = false;
        setSaving(false);
      }
    }
  }, [setDocument]);

  flushRef.current = flush;
  const applyOpsRef = useRef<(ops: readonly MediaCanvasOp[]) => void>(() => {});
  const { exportCanvas, importCanvas, mergeCanvas } = useCanvasFileTransfer({ documentRef, flush: flushRef, clearSaveTimer, generationRef, changesRef, savedChangesRef, setConflict, setError, setDocument, setCanvases, applyOps: (ops) => applyOpsRef.current(ops) });

  const refreshLibrary = useCanvasBootstrap({ setCanvases, setLibrary, setError, setLoading, clearSaveTimer });
  const schedule = useCallback(() => {
    clearSaveTimer();
    saveTimer.current = window.setTimeout(() => void flushRef.current(), 700);
  }, [clearSaveTimer]);
  const history = useCanvasHistory({ documentId: document?.id ?? null, documentRevision: document?.revision ?? null, documentRef, setDocument, schedule, changesRef });
  const commit = useCallback(
    (
      mutator: (current: MediaCanvasDocument) => MediaCanvasDocument,
      record = true,
    ): MediaCanvasDocument | null => {
      const current = documentRef.current;
      if (!current) return null;
      try {
        const next = mutator(current);
        if (next === current) return current;
        if (record) history.record(current);
        changesRef.current += 1;
        setDocument(next);
        setError(null);
        schedule();
        return next;
      } catch (caught) {
        setError(messageOf(caught));
        return null;
      }
    },
    [history, schedule, setDocument],
  );

  const applyOps = useCallback(
    (ops: readonly MediaCanvasOp[], record = true) =>
      commit((current) => applyMediaCanvasOps(current, ops), record),
    [commit],
  );

  applyOpsRef.current = applyOps;

  const addLibraryEntry = useCallback(
    (entry: MediaLibraryEntry, board: BoardSize): string | null => {
      const current = documentRef.current;
      if (!current) return null;
      const size = nodeSizeFor(entry);
      const center = screenToWorld({ x: board.width / 2, y: board.height / 2 }, current.viewport);
      const position = placementPoint(current.nodes, center, size.width, size.height);
      const node = nodeFromLibrary(entry, position, new Date().toISOString());
      const next = applyOps([{ type: "add_node", node }]);
      return next ? node.id : null;
    },
    [applyOps],
  );

  const addLibraryEntryAt = useCallback(
    (entry: MediaLibraryEntry, point: { x: number; y: number }): string | null => {
      const size = nodeSizeFor(entry);
      const node = nodeFromLibrary(entry, { x: point.x - size.width / 2, y: point.y - size.height / 2 }, new Date().toISOString());
      const next = applyOps([{ type: "add_node", node }]);
      return next ? node.id : null;
    },
    [applyOps],
  );

  const addDraftNode = useCallback(
    (type: MediaCanvasNodeType, board: BoardSize, point?: { x: number; y: number }): string | null => {
      const current = documentRef.current;
      if (!current) return null;
      const node = draftNodeAt(current, type, board, new Date().toISOString(), point);
      return applyOps([{ type: "add_node", node }]) ? node.id : null;
    },
    [applyOps],
  );

  const connectNodes = useCallback(
    (fromId: string, toId: string): boolean => {
      const current = documentRef.current;
      if (!current) return false;
      const role = edgeRoleFor(current, fromId, toId);
      if (!role) return false;
      return applyOps([
        {
          type: "add_edge",
          edge: { id: crypto.randomUUID(), from: fromId, to: toId, role },
        },
      ]) !== null;
    },
    [applyOps],
  );

  const createCanvas = useCallback(
    async (title: string) => {
      await flushRef.current();
      try {
        const result = await api.createMediaCanvas(title);
        clearSaveTimer();
        generationRef.current += 1;
        changesRef.current = 0;
        savedChangesRef.current = 0;
        setConflict(null);
        setError(null);
        setDocument(result.canvas);
        const summary = mediaCanvasSummary(result.canvas);
        setCanvases((list) => [summary, ...list]);
      } catch (caught) {
        setError(messageOf(caught));
      }
    },
    [clearSaveTimer, setDocument],
  );

  const openCanvas = useCallback(
    async (id: string) => {
      await flushRef.current();
      try {
        const result = await api.getMediaCanvas(id);
        if (!result.canvas || !isMediaCanvasDocument(result.canvas)) {
          setError("MEDIA_CANVAS_INVALID");
          return;
        }
        clearSaveTimer();
        generationRef.current += 1;
        changesRef.current = 0;
        savedChangesRef.current = 0;
        setConflict(null);
        setError(null);
        const recovered = recoverInterruptedNodes(result.canvas);
        setDocument(recovered ?? result.canvas);
        if (recovered) {
          changesRef.current = 1;
          schedule();
        }
      } catch (caught) {
        setError(messageOf(caught));
      }
    },
    [clearSaveTimer, schedule, setDocument],
  );

  const closeCanvas = useCallback(async () => {
    await flushRef.current();
    clearSaveTimer();
    generationRef.current += 1;
    changesRef.current = 0;
    savedChangesRef.current = 0;
    setConflict(null);
    setDocument(null);
  }, [clearSaveTimer, setDocument]);

  const duplicateCanvas = useCallback(async (id: string, title: string) => {
    try {
      const summary = await duplicateCanvasProject(id, title);
      setCanvases((list) => [summary, ...list]);
    } catch (caught) {
      setError(messageOf(caught));
    }
  }, []);

  const deleteCanvas = useCallback(
    async (id: string) => {
      try {
        await api.deleteMediaCanvas(id);
        if (documentRef.current?.id === id) {
          clearSaveTimer();
          generationRef.current += 1;
          setDocument(null);
          setConflict(null);
        }
        setCanvases((list) => list.filter((item) => item.id !== id));
      } catch (caught) {
        setError(messageOf(caught));
      }
    },
    [clearSaveTimer, setDocument],
  );

  const reloadConflict = useCallback(() => {
    if (!conflict) return;
    clearSaveTimer();
    savedChangesRef.current = changesRef.current;
    setDocument(conflict);
    setConflict(null);
    setError(null);
  }, [clearSaveTimer, conflict, setDocument]);

  const overwriteConflict = useCallback(() => {
    if (!conflict) return;
    const current = documentRef.current;
    if (!current) return;
    clearSaveTimer();
    changesRef.current += 1;
    setDocument({
      ...current,
      revision: conflict.revision,
      updatedAt: conflict.updatedAt,
    });
    setConflict(null);
    schedule();
  }, [clearSaveTimer, conflict, schedule, setDocument]);

  return {
    canvases,
    library,
    document,
    loading,
    saving,
    conflict,
    error,
    setError,
    applyOps,
    addLibraryEntry,
    addLibraryEntryAt,
    addDraftNode,
    refreshLibrary,
    connectNodes,
    createCanvas,
    duplicateCanvas,
    exportCanvas,
    importCanvas,
    mergeCanvas,
    openCanvas,
    closeCanvas,
    deleteCanvas,
    reloadConflict,
    overwriteConflict,
    undo: history.undo,
    redo: history.redo,
    canUndo: history.canUndo,
    canRedo: history.canRedo,
  };
}
