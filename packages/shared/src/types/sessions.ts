/** Shared public types grouped by the owning application domain. */
import type { Mode } from "./common.js";
import type { SessionThinkingLevel, ThinkingLevel } from "./models.js";
import type { PermissionMode } from "./permissions.js";
import type { UiMessage } from "./messages.js";
import type { PlanningState } from "./plans.js";

/**
 * Which authority owns a session's transcript.
 *
 * - `desktop`: this desktop's own host-core (the default; older hosts omit the
 *   field and it is normalized to `desktop`).
 * - `pi-native`: an imported Pi CLI session, read-mostly.
 * - `remote`: a session that lives on a paired remote `pi-host` and is driven
 *   over RACP-WS. The renderer treats it exactly like a `desktop` session apart
 *   from a display badge; the local/remote split is resolved in Electron main.
 */
export type SessionSource =
  | "desktop"
  | "pi-native"
  | "remote"
  | "codex"
  | "claude-code"
  | "opencode";

export type SessionCapabilities = {
  canPrompt: boolean;
  canStop: boolean;
  canRefresh: boolean;
};

/**
 * Opt-in git checkout metadata for one conversation (ADR 0353).
 *
 * `root` stays the real project for grouping and project context; `path` is
 * the checkout the agent runs in. `state` is `active`, `merged`, `discarded`,
 * or `orphaned`. A non-active state means the checkout is gone and the session
 * falls back to `projectPath`.
 */
export type SessionWorktree = {
  root: string;
  path: string;
  branch: string;
  baseBranch: string;
  baseCommit: string;
  state: "active" | "merged" | "discarded" | "orphaned";
  createdAt: string;
  mergedAt?: string;
};

/** Merge/discard preflight for an opt-in worktree (ADR 0353). */
export type WorktreeStatus = {
  worktree: SessionWorktree;
  files: string[];
  ahead: number;
  projectDirty: boolean;
  projectBranchMismatch: boolean;
  sessionRunning: boolean;
  canMerge: boolean;
  blockedReason?: string;
};

/** Unified diff preview for a worktree (ADR 0353). */
export type WorktreeDiff = {
  diff: string;
  truncated: boolean;
};

export type SessionSummary = {
  id: string;
  /** Which app owns this session's transcript. Omitted means `desktop`. */
  source?: SessionSource;
  /** Native sessions expose only safe actions in the first continuation slice. */
  capabilities?: SessionCapabilities;
  /** Stable machine-readable reason why a native session cannot be continued. */
  readOnlyReason?: string;
  title: string;
  /** Number of messages in the current canonical transcript. */
  messageCount: number;
  projectPath?: string;
  /** Present only for an opt-in worktree session (ADR 0353). */
  worktree?: SessionWorktree;
  modelId?: string;
  providerId?: string;
  mode: Mode;
  thinkingLevel: SessionThinkingLevel;
  /** Per-session permission mode; `inherit` follows the global default (D115). */
  permissionMode: PermissionMode;
  /**
   * Per-conversation system prompt. Present (non-blank) means this conversation
   * replaces the composed persona for its own turns; absent means the built-in
   * default, or a project/global `SYSTEM.md`, applies.
   */
  systemPrompt?: string;
  /** Effective capability for this session's exact provider/model pair. */
  supportsReasoning?: boolean;
  /** Effective image-input capability for this session's exact model. */
  supportsVision?: boolean;
  supportedThinkingLevels?: ThinkingLevel[];
  updatedAt: string;
  createdAt: string;
};

/**
 * One saved prompt on the shelf.
 *
 * Source text only: the shelf is a library of reusable prompt text, not a
 * persona scope (ADR 0310). Applying a saved prompt copies `text` into a
 * conversation's editor draft; it never reaches a session row until the user
 * saves the editor.
 */
export type PromptPreset = {
  id: string;
  name: string;
  text: string;
  /** Creation time in epoch milliseconds; the shelf lists newest first. */
  createdAtMs: number;
};

export type SessionDetail = SessionSummary & {
  messages: UiMessage[];
  /** Owning Task for a nested search target; context only, outside page cursors. */
  navigationParent?: UiMessage;
  /** Zero-based offset of the first message returned by a bounded history read. */
  messageStart?: number;
  /** Exclusive physical end of a bounded read; not the deduplicated length. */
  messageEnd?: number;
  hasMoreAfter?: boolean;
  /** True when older messages must be requested with another bounded read. */
  hasMoreBefore?: boolean;
  /** The checkpoint that governs the next model request, i.e. the last of
   * `compactions`. Restored by the runtime on load. */
  compaction?: ContextCompactionRecord;
  /** Every durable checkpoint, oldest first: the transcript shows one row per
   * compaction, the way Codex emits one `ContextCompaction` turn item each. */
  compactions?: ContextCompactionRecord[];
};

/**
 * @deprecated Not surfaced in settings and not persisted through to the
 * runtime. Retained as the runtime's construction-time override, which the
 * tests use to build a compaction-disabled session.
 */
export type ContextCompactionSettings = {
  enabled: boolean;
  reserveTokens: number;
  keepRecentTokens: number;
};

export type ContextCompactionRecord = {
  id: string;
  summary: string;
  firstKeptMessageId?: string;
  throughMessageId: string;
  tokensBefore: number;
  usage?: unknown;
  retainedTail?: unknown[];
  details?: unknown;
  providerId?: string;
  modelId?: string;
  createdAt: string;
};

/** What the context inspector shows about the installed checkpoint. */
export type ContextCompactionStatus = {
  /** How many checkpoints this session has installed, oldest counted as 1. */
  generation: number;
  /** Estimated tokens the summary itself occupies in the model context. */
  summaryTokens: number;
};

/**
 * One compaction, as the transcript renders it — Codex emits a
 * `ContextCompaction` turn item per compaction and this is its equivalent.
 *
 * Both the durable record and the live `compaction_end` event carry a mark
 * rather than the record itself: a record holds the whole summary and retained
 * tail, which is far too much payload for a stream event.
 */
export type ContextCompactionMark = ContextCompactionStatus & {
  id: string;
  /** Last message the checkpoint covers; the row renders right after it. */
  throughMessageId: string;
  /** False when the window rolled over without asking for a summary. */
  summarized: boolean;
  /**
   * Present when summary generation failed and the checkpoint carries only a
   * recovery notice plus a retained tail; the row must not present that
   * notice as a summary.
   */
  fallback?: ContextCompactionFallback;
};

export type ContextCompactionReason = "manual" | "threshold" | "overflow";
export type ContextCompactionFallback = "retained_tail";

export type MessageRevisionSummary = {
  revisionIndex: number;
  isActive: boolean;
  createdAt: string;
  messageCount: number;
};

export type AgentStatus = {
  sessionId: string;
  isRunning: boolean;
  currentTurnId?: string;
  modelId?: string;
  pendingToolConfirmations: number;
  planningState?: PlanningState;
  pendingPlanId?: string;
  activity?: AgentActivity;
};

/** Bounded provider diagnostics shown while the runtime waits before retrying. */
export type AgentActivityError = {
  code: string;
  message: string;
  providerStatus?: number;
  /** Transport errno behind a NETWORK_ERROR, e.g. ENOTFOUND or ECONNRESET. */
  networkCode?: string;
};

/** Coarse child-agent action shown while the parent waits on delegates. */
export type AgentActivityAgentPhase = "waiting-model" | "thinking" | "tool";

export type AgentActivityAgent = {
  name: string;
  lastPhase?: AgentActivityAgentPhase;
  lastToolName?: string;
};

/** The runtime phase that explains a quiet interval in an active turn. */
export type AgentActivity =
  | { phase: "starting"; since: number }
  | { phase: "waiting-model"; since: number }
  | { phase: "preparing"; since: number }
  | {
      phase: "compacting";
      since: number;
      reason: ContextCompactionReason;
    }
  | { phase: "recovering"; since: number }
  | {
      phase: "retrying";
      since: number;
      attempt: number;
      /** The retry budget is unbounded for this active turn. */
      infinite?: boolean;
      retryDelayMs?: number;
      error?: AgentActivityError;
    }
  | {
      phase: "waiting-subagents";
      since: number;
      subagentCount: number;
      /** Running targets, in wait order, with the latest coarse child action. */
      agents?: AgentActivityAgent[];
    };

/** Host-owned global search, grouped and paginated by session. */
export type SessionMessageMatch = {
  messageId: string;
  role: "user" | "assistant";
  createdAt: string;
  snippet: string;
};

export type SessionSearchHit = {
  session: SessionSummary;
  projectName?: string | null;
  metadataMatch: boolean;
  messageCount: number;
  matches: SessionMessageMatch[];
};

export type SessionSearchPage = {
  hits: SessionSearchHit[];
  nextOffset: number | null;
};

export type SessionSearchContext = {
  /** Read-only canonical text projection; no mutation or model-facing fields. */
  messages: Pick<UiMessage, "id" | "role" | "content" | "createdAt" | "toolName">[];
  hasMoreBefore: boolean;
  hasMoreAfter: boolean;
  previousMatchId: string | null;
  nextMatchId: string | null;
};

export type SessionSearchContextRequest = {
  sessionId: string;
  messageId: string;
  query: string;
  direction?: "around" | "before" | "after";
};
