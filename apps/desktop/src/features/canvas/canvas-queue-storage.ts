import type { MediaCanvasNode } from "@pi-desktop/shared";
import type { CanvasQueueJob } from "./canvas-generation";

export const CANVAS_QUEUE_STORAGE_PREFIX = "pi.desktop.canvasQueue.v1:";

export type CanvasQueueStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
};

export type CanvasQueueSnapshot = {
  jobs: CanvasQueueJob[];
  stopOnError: boolean;
  retryCount: number;
};

export function queueStorageKey(documentId: string): string {
  return `${CANVAS_QUEUE_STORAGE_PREFIX}${documentId}`;
}

export function canvasQueueLocalStorage(): CanvasQueueStorage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isQueueJob(value: unknown): value is CanvasQueueJob {
  if (!isRecord(value) || typeof value.nodeId !== "string" || !isRecord(value.request)) return false;
  const request = value.request;
  if (request.capability !== "image" && request.capability !== "video") return false;
  if (typeof request.sessionId !== "string" || !isRecord(request.input)) return false;
  return Array.isArray(request.input.items) && request.input.items.length > 0;
}

/** Drop jobs whose node disappeared or already finished before the restore. */
export function restorableQueueJobs(
  jobs: readonly CanvasQueueJob[],
  nodes: readonly MediaCanvasNode[],
): CanvasQueueJob[] {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  return jobs.filter((job) => {
    const node = byId.get(job.nodeId);
    return Boolean(node && node.status !== "succeeded" && node.status !== "partial");
  });
}

export function saveCanvasQueue(
  storage: CanvasQueueStorage,
  documentId: string,
  snapshot: CanvasQueueSnapshot,
): void {
  try {
    if (!snapshot.jobs.length) {
      storage.removeItem(queueStorageKey(documentId));
      return;
    }
    storage.setItem(
      queueStorageKey(documentId),
      JSON.stringify({
        version: 1,
        jobs: snapshot.jobs,
        stopOnError: snapshot.stopOnError,
        retryCount: snapshot.retryCount,
      }),
    );
  } catch {
    /* blocked or full storage disables queue persistence for this session */
  }
}

export function loadCanvasQueue(
  storage: CanvasQueueStorage,
  documentId: string,
  nodes: readonly MediaCanvasNode[],
): CanvasQueueSnapshot | null {
  try {
    const raw = storage.getItem(queueStorageKey(documentId));
    if (!raw) return null;
    const data = JSON.parse(raw) as {
      version?: unknown;
      jobs?: unknown;
      stopOnError?: unknown;
      retryCount?: unknown;
    };
    if (data.version !== 1 || !Array.isArray(data.jobs)) return null;
    const jobs = restorableQueueJobs(data.jobs.filter(isQueueJob), nodes);
    if (!jobs.length) return null;
    const retry = typeof data.retryCount === "number" && Number.isFinite(data.retryCount)
      ? Math.max(0, Math.min(3, Math.round(data.retryCount)))
      : 0;
    return {
      jobs,
      stopOnError: data.stopOnError === true,
      retryCount: retry,
    };
  } catch {
    return null;
  }
}
