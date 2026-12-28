/**
 * New Task empty-slot reuse (ADR 0113) and first-frame empty reveal (ADR 0154).
 *
 * Host `messageCount` is the durable empty predicate, but the renderer may
 * already know the latest session is no longer empty: a prompt can be
 * streaming, live in the transcript cache, or sitting in the submitted-draft
 * map before `session.list` refreshes. Those in-memory signals replace a
 * blocking list round-trip on New Task.
 */

export const EMPTY_SESSION_WINDOW = {
  messageStart: 0,
  hasMoreBefore: false,
} as const;

export function sessionIsReusableEmpty(
  session: { messageCount: number },
  options: {
    running?: boolean;
    liveMessageCount?: number;
    submitted?: boolean;
  } = {},
): boolean {
  if (session.messageCount > 0) return false;
  if (options.running === true) return false;
  if ((options.liveMessageCount ?? 0) > 0) return false;
  if (options.submitted === true) return false;
  return true;
}

export function worktreeScopeSuffix(worktree: boolean, base?: string): string {
  if (!worktree) return "";
  return base ? `:worktree:${base}` : ":worktree";
}

/**
 * An unsent New Task slot: the conversation the user is composing and has not
 * sent yet. It is the "new conversation" rather than a conversation with a
 * project history, so a project switch carries this same slot — and with it
 * the composer draft keyed by this session id — into the opened scope instead
 * of leaving it behind or selecting another slot.
 *
 * Isolated worktrees, automation transcripts, running, submitted, and live
 * rows are excluded by the reusable-empty rules. A native Pi session is
 * excluded because the host refuses to move it between projects.
 */
export function sessionIsUnsentDraft(
  session: { messageCount: number; worktree?: unknown; scheduledRun?: boolean; source?: string },
  options: {
    running?: boolean;
    liveMessageCount?: number;
    submitted?: boolean;
  } = {},
): boolean {
  if (session.source === "pi-native") return false;
  if (session.worktree) return false;
  if (session.scheduledRun === true) return false;
  return sessionIsReusableEmpty(session, options);
}
