import type { SessionSummary } from "@pi-desktop/shared";

/** Composer send readiness for a Pi, native, or external-runtime session. */
export function composerModelReady(
  summary: SessionSummary | undefined,
  nativeSession: boolean,
  providerReady: boolean,
): boolean {
  if (["codex", "claude-code", "opencode"].includes(summary?.source ?? "")) return Boolean(summary?.worktree);
  if (nativeSession) return summary?.capabilities?.canPrompt === true;
  return providerReady;
}
