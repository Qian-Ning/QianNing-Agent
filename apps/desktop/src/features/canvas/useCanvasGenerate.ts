import type { MediaCanvasDocument, MediaCanvasNode, MediaWorkbenchRequest } from "@pi-desktop/shared";
import { buildCanvasGenerationRequest, buildCanvasQueue, type CanvasQueueJob } from "./canvas-generation";

/** Single-node generate and sequential multi-node queue actions. */
export function useCanvasGenerate({
  document,
  selectedNode,
  selectedIds,
  activeSessionId,
  start,
  startQueue,
  setError,
  promptRequired,
}: {
  document: MediaCanvasDocument | null;
  selectedNode: MediaCanvasNode | null;
  selectedIds: readonly string[];
  activeSessionId: string;
  start: (nodeId: string, request: MediaWorkbenchRequest) => Promise<boolean>;
  startQueue: (jobs: readonly CanvasQueueJob[], options?: { stopOnError?: boolean; retryCount?: number }) => Promise<boolean>;
  setError: (message: string | null) => void;
  promptRequired: string;
}) {
  const generate = () => {
    if (!document || !selectedNode || selectedNode.type === "text") return;
    const plan = buildCanvasGenerationRequest(document, selectedNode, activeSessionId);
    if (!plan.request) {
      setError(promptRequired);
      return;
    }
    void start(selectedNode.id, plan.request);
  };
  const generateQueue = (ids: readonly string[], stopOnError = false, retryCount = 0) => {
    const jobs = document ? buildCanvasQueue(document, ids, activeSessionId) : [];
    if (!jobs.length) {
      setError(promptRequired);
      return;
    }
    void startQueue(jobs, { stopOnError, retryCount });
  };
  return { generate, generateQueue };
}
