import type { SessionSummary, UiMessage } from "@pi-desktop/shared";
import { durableCoversLiveSessionMessages, isTaskMessage } from "../../lib/session-transcript";
import { estimateTranscriptBytes } from "./transcript-size";
import type { AppState, SessionHistoryWindow } from "../app-state";

const SESSION_TRANSCRIPT_CACHE_LIMIT = 20;
const SESSION_TRANSCRIPT_PAGE_SIZE = 100;
const IDLE_TRANSCRIPT_BYTES = 16 * 1024 * 1024;
const SNAPSHOT_RETRY_MS = 30_000;
const TASK_PROOF_MAX_PER_ROW = 8 * 1024;
const TASK_PROOF_PAGE_CHAR_BUDGET = 1024 * 1024;

function localHistory(session: SessionSummary) {
  return Boolean(session.createdAt && session.source !== "pi-native" &&
    !session.id.startsWith("native-pi:") && !session.id.startsWith("remote:"));
}

function unsettled(row: UiMessage) {
  return row.status === "streaming" || row.toolStatus === "running";
}

export type TranscriptBudgetOptions = {
  get: () => AppState;
  pendingSessionId: () => string | null;
  cache: Map<string, UiMessage[]>;
  history: Map<string, SessionHistoryWindow>;
  live: Set<string>;
  hasDraft: (id: string) => boolean;
  hasDetailLoad: (id: string) => boolean;
  fetchSession: (
    id: string,
    options: { messageLimit: number; contentLimit: number },
  ) => Promise<{ session: (SessionSummary & { messages?: UiMessage[] }) | null }>;
};

export function createTranscriptBudget(options: TranscriptBudgetOptions) {
  const { get, cache, history, live } = options;
  const fullReads = new Map<string, number>();
  const retryAfter = new WeakMap<UiMessage[], number>();
  let verifying = false;

  function owned(id: string, state = get()) {
    return id === state.activeSessionId || id === state.selectingSessionId ||
      id === options.pendingSessionId() || !!state.retainedTranscripts?.[id] ||
      !!state.runningSessions?.[id] || options.hasDraft(id) ||
      !!state.pendingAsks?.[id]?.length || !!state.pendingPermissions?.[id]?.length ||
      options.hasDetailLoad(id) || fullReads.has(id);
  }

  function evict(id: string) {
    cache.delete(id);
    history.delete(id);
    live.delete(id);
  }

  function trimReloadable() {
    const state = get();
    const disposable: string[] = [];
    let bytes = 0;
    for (const [id, rows] of cache) {
      if (owned(id, state)) continue;
      const size = estimateTranscriptBytes(rows);
      if (!live.has(id)) {
        if (size > IDLE_TRANSCRIPT_BYTES) {
          evict(id);
          continue;
        }
        disposable.push(id);
      }
      bytes += size;
    }
    const overBudget = () =>
      cache.size > SESSION_TRANSCRIPT_CACHE_LIMIT || bytes > IDLE_TRANSCRIPT_BYTES;
    for (const id of disposable) {
      if (!overBudget()) break;
      bytes -= estimateTranscriptBytes(cache.get(id)!);
      evict(id);
    }
    return overBudget();
  }

  function idleLocalSession(id: string) {
    const state = get();
    if (!live.has(id) || owned(id, state)) return;
    const session = state.sessions?.find(row => row.id === id);
    return session && localHistory(session) ? session : undefined;
  }

  // The Host caps a single page at 1,000 rows. Never infer durability from
  // just the tail, or combine pages from potentially different revisions.
  async function verifyLiveSnapshots() {
    verifying = true;
    try {
      for (const [id, rows] of cache) {
        const owner = idleLocalSession(id);
        if (!owner || rows.length > 1_000 || (retryAfter.get(rows) ?? 0) > Date.now() ||
            rows.some(unsettled)) continue;
        const messageLimit = Math.max(rows.length, SESSION_TRANSCRIPT_PAGE_SIZE);
        // Keep ID-only checks cheap. For Task, give the bounded same-page read
        // room for a final payload, but retain it if that payload is clipped.
        const contentLimit = rows.some(isTaskMessage)
          ? Math.min(TASK_PROOF_MAX_PER_ROW, Math.floor(TASK_PROOF_PAGE_CHAR_BUDGET / messageLimit))
          : 1;
        const detail = await options.fetchSession(id, { messageLimit, contentLimit }).catch(() => null);
        if (!trimReloadable()) return;
        if (cache.get(id) !== rows || idleLocalSession(id)?.createdAt !== owner.createdAt) continue;
        const durable = detail?.session;
        if (durable?.id !== id || !localHistory(durable) || durable.createdAt !== owner.createdAt ||
            !Array.isArray(durable.messages) || durable.messages.some(unsettled) ||
            !durableCoversLiveSessionMessages(durable.messages, rows)) {
          retryAfter.set(rows, Date.now() + SNAPSHOT_RETRY_MS);
          continue;
        }
        evict(id);
        if (!trimReloadable()) return;
      }
    } finally {
      verifying = false;
    }
  }

  function trimIdleTranscripts() {
    if (trimReloadable() && !verifying) void verifyLiveSnapshots();
  }

  return {
    owned,
    trimIdleTranscripts,
    beginFullRead(id: string) {
      fullReads.set(id, (fullReads.get(id) ?? 0) + 1);
    },
    endFullRead(id: string) {
      const count = (fullReads.get(id) ?? 1) - 1;
      if (count) fullReads.set(id, count);
      else {
        fullReads.delete(id);
        trimIdleTranscripts();
      }
    },
  };
}
