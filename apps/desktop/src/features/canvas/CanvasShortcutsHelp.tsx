import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDialogFocus } from "./useDialogFocus";

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
}

const ROWS = [
  { keys: "F", label: "shortcutFit" },
  { keys: "Ctrl/Cmd + A", label: "shortcutSelectAll" },
  { keys: "Ctrl/Cmd + C / V / D", label: "shortcutClipboard" },
  { keys: "Ctrl/Cmd + Z / Shift + Z", label: "shortcutHistory" },
  { keys: "Ctrl/Cmd + Enter", label: "shortcutGenerate" },
  { keys: "Arrow keys / Shift + Arrow keys", label: "shortcutNudge" },
  { keys: "Delete / Backspace", label: "shortcutDelete" },
  { keys: "Escape", label: "shortcutEscape" },
  { keys: "Shift / Alt + drag", label: "shortcutMarquee" },
  { keys: "Wheel / drag empty board", label: "shortcutZoomPan" },
  { keys: "Double-click", label: "shortcutDoubleClick" },
] as const;

/** Topbar button and dialog listing the canvas keyboard and pointer shortcuts. */
export function CanvasShortcutsHelp() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogFocus(dialogRef, () => setOpen(false), open);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "?" && !isTypingTarget(event.target)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);
  return (
    <>
      <button
        type="button"
        className="canvas-ghost-button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {t("canvas.shortcutsOpen")}
      </button>
      {open ? (
        <div
          className="canvas-preview-backdrop"
          role="presentation"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div
            ref={dialogRef}
            className="canvas-preview-dialog canvas-shortcuts-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="canvas-shortcuts-title"
            tabIndex={-1}
          >
            <header className="canvas-preview-head">
              <strong id="canvas-shortcuts-title">{t("canvas.shortcutsTitle")}</strong>
              <button
                type="button"
                className="canvas-icon-button"
                onClick={() => setOpen(false)}
                aria-label={t("canvas.close")}
              >
                ×
              </button>
            </header>
            <ul className="canvas-shortcuts-list">
              {ROWS.map((row) => (
                <li key={row.label}>
                  <kbd>{row.keys}</kbd>
                  <span>{t(`canvas.${row.label}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
