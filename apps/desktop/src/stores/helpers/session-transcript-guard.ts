import type { UiMessage } from "@pi-desktop/shared";
import type { SessionHistoryWindow } from "../app-state.js";

/**
 * A cached transcript entry that appeared or moved while a selection awaited
 * its workspace alignment or detail read belongs to an idle edit (delete,
 * revision switch) and must win over the read's stale window.
 */
export function supersedingSelectionTranscript(
  now: UiMessage[] | undefined,
  before: UiMessage[] | undefined,
  live: boolean,
  running: boolean,
): UiMessage[] | undefined {
  if (now === undefined || now === before || live || running) return undefined;
  return now;
}

/** The runtime cache guard for detail reads; self-writes and live turns are ignored. */
export function shouldSkipSessionDetailCache(
  previous: UiMessage[] | undefined,
  current: UiMessage[] | undefined,
  live: boolean,
  running: boolean,
): boolean {
  return current !== previous && !live && !running;
}

/**
 * Commit the selected transcript unless a superseding idle edit replaced it.
 * Keeping this here avoids adding branches to the selection slice hotspot.
 */
export function finishSelectedTranscriptCommit(
  hasDetail: boolean,
  messages: UiMessage[],
  superseding: UiMessage[] | undefined,
  historyWindow: SessionHistoryWindow,
  cache: (messages: UiMessage[], window?: SessionHistoryWindow) => void,
  commit: (messages: UiMessage[], revalidating: boolean, window?: SessionHistoryWindow) => void,
): UiMessage[] {
  const committed = superseding ?? messages;
  if (hasDetail && superseding === undefined) cache(committed, historyWindow);
  commit(committed, false, superseding === undefined ? historyWindow : undefined);
  return committed;
}
