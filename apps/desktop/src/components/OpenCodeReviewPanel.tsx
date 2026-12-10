import { useState } from "react";
import { useTranslation } from "react-i18next";

import { api } from "../lib/api";
import { Button } from "./ui";

/** One-shot, plan-agent OpenCode review of a worktree checkout (ADR 0354). */
export function OpenCodeReviewPanel({ sessionId }: { sessionId: string }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; output: string; error?: string } | null>(
    null,
  );

  const run = async () => {
    setBusy(true);
    setResult(null);
    try {
      setResult(await api.reviewWorktreeWithOpenCode(sessionId));
    } catch (error) {
      setResult({ ok: false, output: "", error: error instanceof Error ? error.message : String(error) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="project-create-dialog-section">
      <label className="project-memory-dialog-section-title">
        {t("worktree.opencodeReview", { defaultValue: "OpenCode review" })}
      </label>
      <p className="worktree-dialog-hint">
        {t("worktree.opencodeReviewHint", {
          defaultValue: "Runs OpenCode with the plan agent. It cannot edit files.",
        })}
      </p>
      <Button type="button" variant="secondary" size="sm" disabled={busy} onClick={() => void run()}>
        {busy
          ? t("worktree.opencodeReviewing", { defaultValue: "Reviewing…" })
          : t("worktree.opencodeReviewAction", { defaultValue: "Ask OpenCode to review" })}
      </Button>
      {result ? (
        <pre className="worktree-codex-output" aria-live="polite">
          {result.ok
            ? result.output
            : result.error ||
              t("worktree.opencodeReviewFailed", { defaultValue: "OpenCode review failed." })}
        </pre>
      ) : null}
    </div>
  );
}
