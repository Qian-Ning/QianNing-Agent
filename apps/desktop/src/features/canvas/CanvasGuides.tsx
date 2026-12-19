import type { MediaCanvasViewport } from "@pi-desktop/shared";
import type { CanvasGuide } from "./canvas-helpers";

/** Full-board alignment guides drawn in screen space over the transformed world. */
export function CanvasGuides({
  guides,
  viewport,
}: {
  guides: readonly CanvasGuide[];
  viewport: MediaCanvasViewport;
}) {
  return (
    <>
      {guides.map((guide, index) => {
        const position =
          guide.axis === "x"
            ? Math.round(guide.value * viewport.k + viewport.x)
            : Math.round(guide.value * viewport.k + viewport.y);
        return (
          <div
            key={`${guide.axis}-${index}`}
            className={`canvas-guide canvas-guide-${guide.axis}`}
            style={guide.axis === "x" ? { left: position } : { top: position }}
          />
        );
      })}
    </>
  );
}
