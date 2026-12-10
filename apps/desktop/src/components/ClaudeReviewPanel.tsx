import { useState } from "react";
import { useTranslation } from "react-i18next";

import { api } from "../lib/api";
import { Button } from "./ui";

/** One-shot, plan-mode Claude Code review of a worktree checkout (ADR 0354). */
export function ClaudeReviewPanel({ sessionId }: { sessionId: string }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; output: string; error?: string } | null>(
    null,
  );

  const run = async () => {
    setBusy(true);
    setResult(null);
    try {
      setResult(await api.reviewWorktreeWithClaude(sessionId));
    } catch (error) {
      setResult({ ok: false, output: "", error: error instanceof Error ? error.message : String(error) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="project-create-dialog-section">
      <label className="project-memory-dialog-section-title">
        {t("worktree.claudeReview", { defaultValue: "Claude review" })}
      </label>
      <p className="worktree-dialog-hint">
        {t("worktree.claudeReviewHint", {
          defaultValue: "Runs Claude Code in plan mode. It cannot edit files.",
        })}
      </p>
      <Button type="button" variant="secondary" size="sm" disabled={busy} onClick={() => void run()}>
        {busy
          ? t("worktree.claudeReviewing", { defaultValue: "Reviewing…" })
          : t("worktree.claudeReviewAction", { defaultValue: "Ask Claude to review" })}
      </Button>
      {result ? (
        <pre className="worktree-codex-output" aria-live="polite">
          {result.ok
            ? result.output
            : result.error ||
              t("worktree.claudeReviewFailed", { defaultValue: "Claude review failed." })}
        </pre>
      ) : null}
    </div>
  );
}
