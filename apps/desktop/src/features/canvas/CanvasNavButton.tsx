import { useTranslation } from "react-i18next";
import { useAppStore } from "../../stores/app-store";
import { IconCanvas } from "../../components/icons";
import { TooltipButton } from "../../components/ui";

/**
 * Footer shortcut for the canvas. Kept as its own component so the entry does
 * not grow the large Sidebar function past its budget.
 */
export function CanvasNavButton() {
  const { t } = useTranslation();
  const page = useAppStore((state) => state.page);
  const setPage = useAppStore((state) => state.setPage);
  const navBack = useAppStore((state) => state.navBack);
  const canNavBack = useAppStore((state) => state.canNavBack);
  const title = t("canvas.title");
  const active = page === "canvas";
  return (
    <TooltipButton
      type="button"
      className={`footer-action ${active ? "active" : ""}`}
      data-nav="canvas"
      tooltip={title}
      ariaLabel={title}
      onClick={() => (active ? (canNavBack() ? navBack() : setPage("chat")) : setPage("canvas"))}
      aria-pressed={active}
    >
      <IconCanvas size={14} aria-hidden />
    </TooltipButton>
  );
}
