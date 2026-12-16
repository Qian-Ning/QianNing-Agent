import { useTranslation } from "react-i18next";
import { useAppStore } from "../../stores/app-store";
import { IconCanvas, IconImage } from "../../components/icons";
import { TooltipButton } from "../../components/ui";

/**
 * Footer shortcut for the media surfaces. Kept as its own component so adding
 * the canvas entry does not grow the large Sidebar function past its budget.
 */
export function CanvasNavButton({ kind }: { kind: "canvas" | "workbench" }) {
  const { t } = useTranslation();
  const page = useAppStore((state) => state.page);
  const setPage = useAppStore((state) => state.setPage);
  const navBack = useAppStore((state) => state.navBack);
  const canNavBack = useAppStore((state) => state.canNavBack);
  const Icon = kind === "canvas" ? IconCanvas : IconImage;
  const title = t(kind === "canvas" ? "canvas.title" : "workbench.title");
  const active = page === kind;
  return (
    <TooltipButton
      type="button"
      className={`footer-action ${active ? "active" : ""}`}
      data-nav={kind}
      tooltip={title}
      ariaLabel={title}
      onClick={() => (active ? (canNavBack() ? navBack() : setPage("chat")) : setPage(kind))}
      aria-pressed={active}
    >
      <Icon size={14} aria-hidden />
    </TooltipButton>
  );
}
