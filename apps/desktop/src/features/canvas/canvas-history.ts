import { isMediaCanvasDocument, type MediaCanvasDocument } from "@pi-desktop/shared";

const HISTORY_LIMIT = 50;
export const CANVAS_HISTORY_STORAGE_PREFIX = "pi.desktop.canvasHistory.v1:";
export const CANVAS_HISTORY_PERSIST_LIMIT = 10;
export const CANVAS_HISTORY_PERSIST_BYTES = 512 * 1024;

export type CanvasHistorySnapshot = {
  version: 1;
  past: MediaCanvasDocument[];
  future: MediaCanvasDocument[];
};

export type CanvasHistoryStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
};

/** The bounded undo/redo stack behind the canvas editor. */
export class CanvasHistory {
  private past: MediaCanvasDocument[] = [];
  private future: MediaCanvasDocument[] = [];

  constructor(snapshot?: CanvasHistorySnapshot) {
    if (snapshot?.version === 1) {
      this.past = snapshot.past.slice(-HISTORY_LIMIT);
      this.future = snapshot.future.slice(-HISTORY_LIMIT);
    }
  }

  get canUndo(): boolean {
    return this.past.length > 0;
  }

  get canRedo(): boolean {
    return this.future.length > 0;
  }

  clear(): void {
    this.past = [];
    this.future = [];
  }

  toSnapshot(): CanvasHistorySnapshot {
    return { version: 1, past: [...this.past], future: [...this.future] };
  }

  record(document: MediaCanvasDocument): void {
    this.past.push(document);
    if (this.past.length > HISTORY_LIMIT) this.past.shift();
    this.future = [];
  }

  undo(current: MediaCanvasDocument | null): MediaCanvasDocument | null {
    if (!current) return null;
    const snapshot = this.past.pop();
    if (!snapshot) return null;
    this.future.push(current);
    return snapshot;
  }

  redo(current: MediaCanvasDocument | null): MediaCanvasDocument | null {
    if (!current) return null;
    const snapshot = this.future.pop();
    if (!snapshot) return null;
    this.past.push(current);
    return snapshot;
  }
}

export function historyStorageKey(documentId: string): string {
  return `${CANVAS_HISTORY_STORAGE_PREFIX}${documentId}`;
}

function byteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

function trimPersistedHistory(
  past: MediaCanvasDocument[],
  future: MediaCanvasDocument[],
  revision: number,
): { past: MediaCanvasDocument[]; future: MediaCanvasDocument[] } {
  let nextPast = past.slice(-CANVAS_HISTORY_PERSIST_LIMIT);
  let nextFuture = future.slice(-CANVAS_HISTORY_PERSIST_LIMIT);
  for (;;) {
    const raw = JSON.stringify({ version: 1, revision, past: nextPast, future: nextFuture });
    if (byteLength(raw) <= CANVAS_HISTORY_PERSIST_BYTES) return { past: nextPast, future: nextFuture };
    if (!nextPast.length && !nextFuture.length) return { past: [], future: [] };
    if (nextPast.length >= nextFuture.length) nextPast = nextPast.slice(1);
    else nextFuture = nextFuture.slice(1);
  }
}

export function saveCanvasHistory(
  storage: CanvasHistoryStorage,
  documentId: string,
  history: CanvasHistory,
  revision: number,
): void {
  try {
    const snapshot = history.toSnapshot();
    const trimmed = trimPersistedHistory(snapshot.past, snapshot.future, revision);
    storage.setItem(
      historyStorageKey(documentId),
      JSON.stringify({ version: 1, revision, ...trimmed }),
    );
  } catch {
    /* blocked or full storage disables persistence for this session */
  }
}

export function loadCanvasHistory(
  storage: CanvasHistoryStorage,
  documentId: string,
  revision: number | null,
): CanvasHistory {
  if (revision === null) return new CanvasHistory();
  try {
    const raw = storage.getItem(historyStorageKey(documentId));
    if (!raw) return new CanvasHistory();
    const data = JSON.parse(raw) as {
      version?: unknown;
      revision?: unknown;
      past?: unknown;
      future?: unknown;
    };
    if (data.version !== 1 || data.revision !== revision) return new CanvasHistory();
    const valid = (value: unknown): MediaCanvasDocument[] =>
      Array.isArray(value)
        ? value.filter(
            (entry): entry is MediaCanvasDocument =>
              isMediaCanvasDocument(entry) && entry.id === documentId,
          )
        : [];
    const trimmed = trimPersistedHistory(valid(data.past), valid(data.future), revision);
    return new CanvasHistory({ version: 1, past: trimmed.past, future: trimmed.future });
  } catch {
    return new CanvasHistory();
  }
}
