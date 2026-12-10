import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { SessionSummary, WorktreeDiff, WorktreeStatus } from "@pi-desktop/shared";
import { api } from "../lib/api";
import { useBlockingOverlay } from "../lib/blocking-overlay";
import { portalToBody } from "../lib/portal-visibility";
import { Button, Input, Select } from "./ui";
import { CodexReviewPanel } from "./CodexReviewPanel";
import { ClaudeReviewPanel } from "./ClaudeReviewPanel";
import { OpenCodeReviewPanel } from "./OpenCodeReviewPanel";
import { IconBranch, IconCheck, IconClose, IconTrash } from "./icons";

function errorMessage(caught: unknown): string {
  return caught instanceof Error ? caught.message : String(caught);
}

function MergeStyleField({
  value,
  disabled,
  onChange,
}: {
  value: "squash" | "no-ff";
  disabled: boolean;
  onChange: (value: "squash" | "no-ff") => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="project-create-dialog-section">
      <label className="project-memory-dialog-section-title" htmlFor="worktree-merge-mode">
        {t("worktree.mergeMode", { defaultValue: "Merge style" })}
      </label>
      <Select
        id="worktree-merge-mode"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value === "no-ff" ? "no-ff" : "squash")}
      >
        <option value="squash">
          {t("worktree.mergeSquash", { defaultValue: "Squash into one commit" })}
        </option>
        <option value="no-ff">
          {t("worktree.mergeNoFf", { defaultValue: "Merge commit (--no-ff)" })}
        </option>
      </Select>
    </div>
  );
}

/**
 * Review and close an opt-in conversation worktree (ADR 0353).
 *
 * The dialog is deliberately a merge gate: it lists what changed, can show
 * the unified diff on demand, and explains why a merge is blocked. The real
 * project is only touched when the user presses Merge, and a conflict keeps the
 * checkout for inspection.
 */

function WorktreeEnvButton({ sessionId }: { sessionId: string }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const copy = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const copied = await api.copyWorktreeEnv(sessionId);
      setMessage(
        copied.length
          ? t("worktree.envCopied", { files: copied.join(", "), defaultValue: "Copied: {{files}}" })
          : t("worktree.envNone", { defaultValue: "No .env or .env.local file to copy." }),
      );
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        data-action="worktree-copy-env"
        disabled={busy}
        onClick={() => void copy()}
      >
        {busy
          ? t("worktree.envCopying", { defaultValue: "Copying env files…" })
          : t("worktree.envCopy", { defaultValue: "Copy env files" })}
      </Button>
      {message ? (
        <p className="project-memory-dialog-hint" data-env-result>
          {message}
        </p>
      ) : null}
      {error ? <p className="project-delete-dialog-warning">{error}</p> : null}
    </>
  );
}

function WorktreePrepareButton({ sessionId }: { sessionId: string }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const prepare = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const result = await api.prepareWorktree(sessionId);
      setMessage(t("worktree.prepareDone", { command: result.command, defaultValue: "Dependencies installed." }));
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Button type="button" variant="ghost" disabled={busy} onClick={() => void prepare()}>
        {busy
          ? t("worktree.preparing", { defaultValue: "Installing dependencies…" })
          : t("worktree.prepare", { defaultValue: "Install dependencies" })}
      </Button>
      {message ? <p className="project-delete-dialog-warning">{message}</p> : null}
      {error ? <p className="project-delete-dialog-warning">{error}</p> : null}
    </>
  );
}

function WorktreeFailure({ sessionId, error }: { sessionId: string; error: string }) {
  const { t } = useTranslation();
  return (
    <div className="project-delete-dialog-warning">
      <p>{error}</p>
      <p className="project-memory-dialog-hint">
        {t("worktree.conflictHint", {
          defaultValue:
            "The checkout is preserved. Resolve the conflict there, then retry; the project is left untouched when apply stops.",
        })}
      </p>
      <WorktreeOpenButton sessionId={sessionId} />
    </div>
  );
}

function WorktreeOpenButton({ sessionId }: { sessionId: string }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const open = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await api.openWorktree(sessionId);
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Button type="button" variant="ghost" disabled={busy} onClick={() => void open()}>
        {busy
          ? t("worktree.openingCheckout", { defaultValue: "Opening…" })
          : t("worktree.openCheckout", { defaultValue: "Open checkout" })}
      </Button>
      {error ? <p className="project-delete-dialog-warning">{error}</p> : null}
    </>
  );
}

function WorktreeDiffPreview({ sessionId }: { sessionId: string }) {
  const { t } = useTranslation();
  const [diff, setDiff] = useState<WorktreeDiff | null>(null);
  const [showDiff, setShowDiff] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggle = async () => {
    if (showDiff) {
      setShowDiff(false);
      return;
    }
    if (diff) {
      setShowDiff(true);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const next = await api.worktreeDiff(sessionId);
      setDiff(next);
      setShowDiff(true);
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Button type="button" variant="ghost" data-action="worktree-diff" disabled={busy} onClick={() => void toggle()}>
        {busy
          ? t("worktree.diffLoading", { defaultValue: "Loading diff…" })
          : showDiff
            ? t("worktree.hideDiff", { defaultValue: "Hide diff" })
            : t("worktree.diff", { defaultValue: "Show diff" })}
      </Button>
      {showDiff && diff ? (
        <pre className="worktree-dialog-diff">
          <code>
            {diff.diff || t("worktree.none", { defaultValue: "No changed files yet." })}
          </code>
        </pre>
      ) : null}
      {showDiff && diff?.truncated ? (
        <p className="project-memory-dialog-hint">
          {t("worktree.diffTruncated", {
            defaultValue: "The diff is large; open the checkout to see the rest.",
          })}
        </p>
      ) : null}
      {error ? <p className="project-delete-dialog-warning">{error}</p> : null}
    </>
  );
}

export function WorktreeDialog({
  session,
  onClose,
  onDone,
}: {
  session: SessionSummary;
  onClose: () => void;
  onDone: () => void | Promise<void>;
}) {
  useBlockingOverlay();
  const { t } = useTranslation();
  const [status, setStatus] = useState<WorktreeStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [mergeMessage, setMergeMessage] = useState("");
  const [mergeMode, setMergeMode] = useState<"squash" | "no-ff">("squash");
  const worktree = status?.worktree ?? session.worktree;

  useEffect(() => {
    let cancelled = false;
    void api
      .worktreeStatus(session.id)
      .then((next) => {
        if (!cancelled) setStatus(next);
      })
      .catch((caught: unknown) => {
        if (!cancelled) setError(errorMessage(caught));
      });
    return () => {
      cancelled = true;
    };
  }, [session.id]);

  const run = async (operation: "apply" | "merge" | "discard" | "forget") => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      if (operation === "apply") {
        await api.applyWorktree(session.id);
      } else if (operation === "merge") {
        await api.mergeWorktree(session.id, mergeMessage.trim() || undefined, mergeMode);
      } else if (operation === "forget") {
        await api.forgetWorktree(session.id);
      } else {
        await api.discardWorktree(session.id);
      }
      await onDone();
      onClose();
    } catch (caught) {
      setError(errorMessage(caught));
      if (operation === "discard") setConfirmDiscard(false);
    } finally {
      setBusy(false);
    }
  };

  const blockedReason = status?.blockedReason;

  const dialog = (
    <div
      className="overlay project-instructions-dialog-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div
        className="dialog project-instructions-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="worktree-dialog-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-instructions-dialog-head">
          <div>
            <h2 id="worktree-dialog-title" className="project-instructions-dialog-title">
              <IconBranch size={17} aria-hidden />
              {t("worktree.title", { defaultValue: "Independent worktree" })}
            </h2>
            <div className="project-instructions-dialog-project">{session.title}</div>
          </div>
          <Button
            type="button"
            variant="ghost"
            aria-label={t("worktree.close", { defaultValue: "Close" })}
            disabled={busy}
            onClick={onClose}
          >
            <IconClose size={16} />
          </Button>
        </div>

        {worktree ? (
          <div className="project-delete-dialog-body">
            <dl className="worktree-dialog-meta">
              <dt>{t("worktree.branch", { defaultValue: "Branch" })}</dt>
              <dd>
                <code>{worktree.branch}</code>
              </dd>
              <dt>{t("worktree.path", { defaultValue: "Checkout" })}</dt>
              <dd>
                <code>{worktree.path}</code>
              </dd>
              <dt>{t("worktree.ahead", { defaultValue: "Commits ahead" })}</dt>
              <dd>{status?.ahead ?? "—"}</dd>
            </dl>

            <p className="project-memory-dialog-description">
              {t("worktree.hint", {
                defaultValue:
                  "Merging writes one squash commit to the project. Conflicts are resolved in this checkout first.",
              })}
            </p>

            <div className="project-create-dialog-section">
              <label className="project-memory-dialog-section-title" htmlFor="worktree-merge-message">
                {t("worktree.mergeMessage", { defaultValue: "Merge commit message" })}
              </label>
              <Input
                id="worktree-merge-message"
                className="field-input"
                value={mergeMessage}
                onChange={(event) => setMergeMessage(event.target.value)}
                placeholder={t("worktree.mergeMessagePlaceholder", {
                  defaultValue: "Optional; defaults to the session title.",
                })}
                disabled={busy}
              />
            </div>
            <MergeStyleField value={mergeMode} disabled={busy} onChange={setMergeMode} />
            <CodexReviewPanel sessionId={session.id} />
            <ClaudeReviewPanel sessionId={session.id} />
            <OpenCodeReviewPanel sessionId={session.id} />

            {blockedReason ? (
              <p className="project-delete-dialog-warning">
                {t("worktree.blocked", { defaultValue: "Merge blocked" })}：{blockedReason}
              </p>
            ) : null}

            <div className="worktree-dialog-files">
              <h3 className="project-memory-dialog-section-title">
                {t("worktree.files", { defaultValue: "Changed files" })}
              </h3>
              {status?.files.length ? (
                <ul className="worktree-dialog-file-list">
                  {status.files.slice(0, 80).map((file) => (
                    <li key={file}>
                      <code>{file}</code>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="project-memory-dialog-hint">
                  {t("worktree.none", { defaultValue: "No changed files yet." })}
                </p>
              )}
            </div>

            <WorktreeDiffPreview sessionId={session.id} />
            <WorktreeOpenButton sessionId={session.id} />
            <WorktreeEnvButton sessionId={session.id} />
            <WorktreePrepareButton sessionId={session.id} />

            {error ? <WorktreeFailure sessionId={session.id} error={error} /> : null}
          </div>
        ) : (
          <div className="project-delete-dialog-body">
            <p className="project-memory-dialog-description">
              {error ??
                t("worktree.missing", {
                  defaultValue: "This worktree is no longer present.",
                })}
            </p>
          </div>
        )}

        <div className="project-instructions-dialog-actions">
          <Button type="button" variant="ghost" disabled={busy} onClick={onClose}>
            {t("worktree.close", { defaultValue: "Close" })}
          </Button>
          {worktree?.state === "orphaned" ? (
            <Button
              type="button"
              variant="ghost"
              disabled={busy}
              onClick={() => void run("forget")}
            >
              {t("worktree.forget", { defaultValue: "Forget missing checkout" })}
            </Button>
          ) : null}
          {worktree?.state === "active" ? (
            <>
              <Button
                type="button"
                variant="ghost"
                disabled={busy}
                onClick={() => {
                  if (!confirmDiscard) {
                    setConfirmDiscard(true);
                    return;
                  }
                  void run("discard");
                }}
              >
                <IconTrash size={14} />
                {busy
                  ? t("worktree.discarding", { defaultValue: "Discarding…" })
                  : confirmDiscard
                    ? t("worktree.discardConfirm", {
                        defaultValue: "Discard changes?",
                      })
                    : t("worktree.discard", { defaultValue: "Discard worktree" })}
              </Button>
              <Button
                type="button"
                variant="secondary"
                data-action="worktree-apply"
                disabled={busy || !status?.canMerge}
                onClick={() => void run("apply")}
              >
                {busy
                  ? t("worktree.applying", { defaultValue: "Applying…" })
                  : t("worktree.apply", { defaultValue: "Apply without commit" })}
              </Button>
              <Button
                type="button"
                variant="primary"
                data-action="worktree-merge"
                disabled={busy || !status?.canMerge}
                onClick={() => void run("merge")}
              >
                <IconCheck size={14} />
                {busy
                  ? t("worktree.merging", { defaultValue: "Merging…" })
                  : t("worktree.merge", { defaultValue: "Merge into project" })}
              </Button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );

  return typeof document === "undefined" ? dialog : portalToBody(dialog);
}
