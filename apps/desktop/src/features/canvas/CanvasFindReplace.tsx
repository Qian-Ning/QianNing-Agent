import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { findCanvasMatches } from "./canvas-helpers";
import { useDialogFocus } from "./useDialogFocus";

/** Topbar dialog for literal find/replace across node prompts. */
export function CanvasFindReplace({
  nodes,
  selectedIds,
  onReplace,
}: {
  nodes: MediaCanvasNode[];
  selectedIds: string[];
  onReplace: (ids: string[], find: string, replacement: string) => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [find, setFind] = useState("");
  const [replacement, setReplacement] = useState("");
  const [scope, setScope] = useState<"all" | "selected">("all");
  const dialogRef = useRef<HTMLFormElement>(null);
  useDialogFocus(dialogRef, () => setOpen(false), open);
  const targetIds = scope === "selected" ? selectedIds : nodes.map((node) => node.id);
  const count = findCanvasMatches(nodes, targetIds, find);
  const submit = () => {
    if (!find || count === 0) return;
    onReplace(targetIds, find, replacement);
    setOpen(false);
  };
  return (
    <>
      <button type="button" className="canvas-ghost-button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {t("canvas.findReplace")}
      </button>
      {open ? (
        <div
          className="canvas-preview-backdrop"
          role="presentation"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <form
            ref={dialogRef}
            className="canvas-preview-dialog canvas-find-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="canvas-find-title"
            tabIndex={-1}
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
          >
            <header className="canvas-preview-head">
              <strong id="canvas-find-title">{t("canvas.findReplace")}</strong>
              <button type="button" className="canvas-icon-button" onClick={() => setOpen(false)} aria-label={t("canvas.close")}>
                ×
              </button>
            </header>
            <div className="canvas-find-body">
              <input
                className="canvas-find-input"
                value={find}
                placeholder={t("canvas.findPlaceholder")}
                aria-label={t("canvas.findPlaceholder")}
                onChange={(event) => setFind(event.target.value)}
              />
              <input
                className="canvas-find-input"
                value={replacement}
                placeholder={t("canvas.replacePlaceholder")}
                aria-label={t("canvas.replacePlaceholder")}
                onChange={(event) => setReplacement(event.target.value)}
              />
              <select
                className="canvas-find-select"
                value={scope}
                aria-label={t("canvas.replaceScope")}
                onChange={(event) => setScope(event.target.value === "selected" ? "selected" : "all")}
              >
                <option value="all">{t("canvas.replaceScopeAll")}</option>
                <option value="selected" disabled={selectedIds.length === 0}>
                  {t("canvas.replaceScopeSelected")}
                </option>
              </select>
              <span className="canvas-find-count" role="status">
                {t("canvas.findMatchCount", { count })}
              </span>
              <div className="canvas-find-actions">
                <button type="button" className="canvas-ghost-button" onClick={() => setOpen(false)}>
                  {t("common.cancel")}
                </button>
                <button type="submit" className="canvas-ghost-button" disabled={!find || count === 0}>
                  {t("canvas.replaceAll")}
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
