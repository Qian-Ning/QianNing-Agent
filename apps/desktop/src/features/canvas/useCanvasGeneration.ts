import { useCallback, useEffect, useRef, useState } from "react";
import type {
  MediaCanvasDocument,
  MediaCanvasNodeStatus,
  MediaCanvasOp,
  MediaCanvasOutput,
  MediaLibraryEntry,
  MediaWorkbenchItemResult,
  MediaWorkbenchRequest,
} from "@pi-desktop/shared";
import { useAppStore } from "../../stores/app-store";
import { api } from "../../lib/api";
import type { CanvasQueueJob } from "./canvas-generation";

type ActiveGeneration = { nodeId: string; generationId: string; sessionId: string };

function nodeStatusFor(results: readonly MediaWorkbenchItemResult[]): MediaCanvasNodeStatus {
  const succeeded = results.filter((item) => item.status === "succeeded").length;
  if (succeeded > 0) return succeeded === results.length ? "succeeded" : "partial";
  return results.length > 0 && results.every((item) => item.status === "cancelled")
    ? "cancelled"
    : "failed";
}

function outputsFor(
  results: readonly MediaWorkbenchItemResult[],
  generationId: string,
  entries: readonly MediaLibraryEntry[],
): MediaCanvasOutput[] {
  const byPath = new Map(
    entries
      .filter((entry): entry is MediaLibraryEntry & { path: string } => Boolean(entry.path))
      .map((entry) => [entry.path, entry]),
  );
  return results.map((item, index) => {
    const entry = item.path ? byPath.get(item.path) : undefined;
    const thumbUrl = ("thumbUrl" in item ? item.thumbUrl : undefined) ?? entry?.thumbUrl;
    return {
      id: `out-${generationId}-${index}`,
      ...(entry ? { libraryId: entry.id } : {}),
      status: item.status,
      ...(item.path ? { path: item.path } : {}),
      ...(item.url ? { url: item.url } : {}),
      ...(thumbUrl ? { thumbUrl } : {}),
      ...(item.errorCode ? { errorCode: item.errorCode } : {}),
    };
  });
}

/**
 * Runs one canvas node at a time through the workbench service.
 *
 * Progress events arrive under the main process's generation id, which the
 * renderer only learns from the first event. Holding the active node in a ref
 * lets that first event bind to the node that started the request; cancel is
 * available once the id is known.
 */
export function useCanvasGeneration({
  applyOps,
  refreshLibrary,
}: {
  applyOps: (ops: readonly MediaCanvasOp[], record?: boolean) => MediaCanvasDocument | null;
  refreshLibrary: () => Promise<MediaLibraryEntry[]>;
}) {
  const sessionId = useAppStore((state) => state.activeSessionId) ?? "";
  const [active, setActive] = useState<ActiveGeneration | null>(null);
  const activeRef = useRef<ActiveGeneration | null>(null);
  const queueStopRef = useRef(false);
  const queueActiveRef = useRef(false);
  const pausedRef = useRef(false);
  const resumeRef = useRef<(() => void) | null>(null);
  const stopOnErrorRef = useRef(false);
  const retryCountRef = useRef(0);
  const [queuedIds, setQueuedIds] = useState<string[]>([]);
  const [queueActive, setQueueActive] = useState(false);
  const [paused, setPaused] = useState(false);
  const [stopOnError, setStopOnErrorState] = useState(false);
  const [retryCount, setRetryCountState] = useState(0);

  useEffect(
    () =>
      api.onWorkbenchProgress((event) => {
        const current = activeRef.current;
        if (!current || event.sessionId !== current.sessionId) return;
        if (current.generationId && event.generationId !== current.generationId) return;
        if (!current.generationId) {
          current.generationId = event.generationId;
          activeRef.current = { ...current };
          setActive({ ...current });
          applyOps(
            [{ type: "update_node", id: current.nodeId, patch: { generationId: event.generationId } }],
            false,
          );
        }
      }),
    [applyOps, sessionId],
  );

  const start = useCallback(
    async (nodeId: string, request: MediaWorkbenchRequest) => {
      if (activeRef.current) return false;
      const token: ActiveGeneration = { nodeId, generationId: "", sessionId: request.sessionId };
      activeRef.current = token;
      setActive(token);
      applyOps(
        [{ type: "set_outputs", id: nodeId, outputs: [], status: "running" }],
        false,
      );
      try {
        const result = await api.workbenchGenerate(request);
        if (activeRef.current?.nodeId !== nodeId) return false;
        const entries = await refreshLibrary().catch(() => []);
        const outputs = outputsFor(result.results, result.generationId, entries);
        const status = nodeStatusFor(result.results);
        const primary = outputs.find((output) => output.status === "succeeded")?.id;
        const error = result.errorCode
          ? {
              code: result.errorCode,
              ...(result.message ? { message: result.message } : {}),
            }
          : undefined;
        applyOps(
          [
            {
              type: "set_outputs",
              id: nodeId,
              outputs,
              status,
              ...(primary ? { primaryOutputId: primary } : {}),
              generationId: result.generationId,
              ...(error ? { error } : {}),
            },
          ],
          false,
        );
        return status === "succeeded" || status === "partial";
      } catch (error) {
        if (activeRef.current?.nodeId === nodeId) {
          applyOps(
            [
              {
                type: "set_outputs",
                id: nodeId,
                outputs: [],
                status: "failed",
                error: {
                  code: "MEDIA_FAILED",
                  message: error instanceof Error ? error.message : String(error),
                },
              },
            ],
            false,
          );
        }
        return false;
      } finally {
        if (activeRef.current?.nodeId === nodeId) {
          activeRef.current = null;
          setActive(null);
        }
      }
    },
    [applyOps, refreshLibrary],
  );

  const waitForResume = useCallback(async () => {
    if (!pausedRef.current) return;
    await new Promise<void>((resolve) => {
      resumeRef.current = resolve;
    });
  }, []);

  const setStopOnError = useCallback((value: boolean) => {
    stopOnErrorRef.current = value;
    setStopOnErrorState(value);
  }, []);

  const setRetryCount = useCallback((value: number) => {
    const next = Math.max(0, Math.min(3, Math.round(Number.isFinite(value) ? value : 0)));
    retryCountRef.current = next;
    setRetryCountState(next);
  }, []);

  const startQueue = useCallback(
    async (
      jobs: readonly CanvasQueueJob[],
      options?: { stopOnError?: boolean; retryCount?: number },
    ) => {
      if (activeRef.current || queueActiveRef.current || !jobs.length) return false;
      queueStopRef.current = false;
      pausedRef.current = false;
      setPaused(false);
      setStopOnError(options?.stopOnError ?? false);
      setRetryCount(options?.retryCount ?? 0);
      queueActiveRef.current = true;
      setQueueActive(true);
      const ids = jobs.map((job) => job.nodeId);
      setQueuedIds(ids);
      let stoppedOnError = false;
      try {
        for (const [index, job] of jobs.entries()) {
          if (queueStopRef.current) break;
          await waitForResume();
          if (queueStopRef.current) break;
          let ok = await start(job.nodeId, job.request);
          for (let attempt = 0; !ok && attempt < retryCountRef.current && !queueStopRef.current; attempt += 1) {
            await new Promise((resolve) => setTimeout(resolve, 400));
            if (queueStopRef.current) break;
            ok = await start(job.nodeId, job.request);
          }
          setQueuedIds(ids.slice(index + 1));
          if (!ok && stopOnErrorRef.current) {
            stoppedOnError = true;
            break;
          }
        }
        return !queueStopRef.current && !stoppedOnError;
      } finally {
        queueActiveRef.current = false;
        setQueueActive(false);
        pausedRef.current = false;
        setPaused(false);
        const resolve = resumeRef.current;
        resumeRef.current = null;
        resolve?.();
        setQueuedIds([]);
      }
    },
    [setRetryCount, setStopOnError, start, waitForResume],
  );

  const pauseQueue = useCallback(() => {
    if (!queueActiveRef.current) return;
    pausedRef.current = true;
    setPaused(true);
  }, []);

  const resumeQueue = useCallback(() => {
    if (!queueActiveRef.current) return;
    pausedRef.current = false;
    setPaused(false);
    const resolve = resumeRef.current;
    resumeRef.current = null;
    resolve?.();
  }, []);

  const cancel = useCallback(async () => {
    queueStopRef.current = true;
    pausedRef.current = false;
    setPaused(false);
    const resolve = resumeRef.current;
    resumeRef.current = null;
    resolve?.();
    setQueuedIds([]);
    const generationId = activeRef.current?.generationId;
    if (generationId) await api.workbenchCancel(generationId);
  }, []);

  return {
    active,
    queuedIds,
    queueActive,
    paused,
    stopOnError,
    setStopOnError,
    retryCount,
    setRetryCount,
    start,
    startQueue,
    pauseQueue,
    resumeQueue,
    cancel,
  };
}

