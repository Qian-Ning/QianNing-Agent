import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { api } from "../lib/api";
import { Button, Input } from "./ui";

type Turn = { role: "user" | "codex"; text: string; failed?: boolean };

/** Persisted, read-only Codex review and follow-up turns in a worktree. */
export function CodexReviewPanel({ sessionId }: { sessionId: string }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [threadId, setThreadId] = useState<string | undefined>();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [followUp, setFollowUp] = useState("");

  useEffect(() => {
    let cancelled = false;
    api
      .codexReviewHistory(sessionId)
      .then((history) => {
        if (cancelled) return;
        setThreadId(history.threadId);
        setTurns(history.turns);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const send = async (prompt?: string) => {
    const text = prompt?.trim();
    if (!text && threadId) return;
    setBusy(true);
    if (text) setTurns((previous) => [...previous, { role: "user", text }]);
    try {
      const result = await api.reviewWorktreeWithCodex(sessionId, text, threadId);
      if (result.threadId) setThreadId(result.threadId);
      if (result.history) {
        setTurns(result.history.turns);
      } else {
        setTurns((previous) => [
          ...previous,
          {
            role: "codex",
            text:
              result.error ||
              t("worktree.codexReviewFailed", { defaultValue: "Codex review failed." }),
            failed: true,
          },
        ]);
      }
      if (result.ok) setFollowUp("");
    } catch (error) {
      setTurns((previous) => [
        ...previous,
        {
          role: "codex",
          text: error instanceof Error ? error.message : String(error),
          failed: true,
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const submitFollowUp = () => {
    const text = followUp.trim();
    if (!busy && text && threadId) void send(text);
  };

  const clear = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await api.clearCodexReviewHistory(sessionId);
      setThreadId(undefined);
      setTurns([]);
      setFollowUp("");
    } catch {
      // A failed clear leaves the persisted history in place.
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="project-create-dialog-section">
      <label className="project-memory-dialog-section-title">
        {t("worktree.codexReview", { defaultValue: "Codex review" })}
      </label>
      <p className="worktree-dialog-hint">
        {t("worktree.codexReviewHint", {
          defaultValue: "Runs Codex read-only in this checkout. It cannot edit files.",
        })}{" "}
        {t("worktree.codexReviewEphemeral", {
          defaultValue: "This conversation is not saved.",
        })}
      </p>
      {turns.length > 0 ? (
        <div className="worktree-codex-thread" aria-live="polite">
          {turns.map((turn, index) =>
            turn.role === "user" ? (
              <p className="worktree-codex-user" key={`${index}-user`}>
                {turn.text}
              </p>
            ) : (
              <pre
                className="worktree-codex-output"
                data-failed={turn.failed ? "true" : undefined}
                key={`${index}-codex`}
              >
                {turn.text}
              </pre>
            ),
          )}
        </div>
      ) : null}
      {threadId ? (
        <div className="worktree-codex-followup">
          <Input
            value={followUp}
            disabled={busy}
            placeholder={t("worktree.codexFollowUp", {
              defaultValue: "Ask a follow-up about this checkout…",
            })}
            aria-label={t("worktree.codexFollowUp", {
              defaultValue: "Ask a follow-up about this checkout…",
            })}
            onChange={(event) => setFollowUp(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                submitFollowUp();
              }
            }}
          />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={busy || !followUp.trim()}
            onClick={submitFollowUp}
          >
            {t("worktree.codexSend", { defaultValue: "Send" })}
          </Button>
        </div>
      ) : (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={busy}
          onClick={() => void send()}
        >
          {busy
            ? t("worktree.codexReviewing", { defaultValue: "Reviewing…" })
            : t("worktree.codexReviewAction", { defaultValue: "Ask Codex to review" })}
        </Button>
      )}
      {turns.length > 0 && !busy ? (
        <Button type="button" variant="ghost" size="sm" onClick={() => void clear()}>
          {t("worktree.codexClear", { defaultValue: "Clear review" })}
        </Button>
      ) : null}
    </div>
  );
}
