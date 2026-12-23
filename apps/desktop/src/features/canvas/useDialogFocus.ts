import { useEffect, useRef, type RefObject } from "react";
import { nextDialogFocusIndex } from "./canvas-helpers";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Trap Tab inside a canvas dialog, focus it on open, and restore focus on close. */
export function useDialogFocus<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onClose: () => void,
  active = true,
) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!active) return;
    const dialog = ref.current;
    if (!dialog) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.focus();
    const focusables = () =>
      Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => !element.hasAttribute("disabled") && element.tabIndex !== -1 && element.getClientRects().length > 0,
      );
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      event.preventDefault();
      const nodes = focusables();
      const current = nodes.indexOf(document.activeElement as HTMLElement);
      const next = nextDialogFocusIndex(nodes.length, current, event.shiftKey);
      if (next < 0) dialog.focus();
      else nodes[next]?.focus();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      if (previous?.isConnected) previous.focus();
    };
  }, [active, ref]);
}
