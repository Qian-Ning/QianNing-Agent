import type { MediaCanvasDocument } from "@pi-desktop/shared";

const PADDING = 24;
const HEADER = 44;

/** Visual frames around grouped nodes; bounds follow live node positions. */
export function CanvasGroups({
  document,
  positions,
}: {
  document: MediaCanvasDocument;
  positions: ReadonlyMap<string, { x: number; y: number }>;
}) {
  const groups = document.groups ?? [];
  if (!groups.length) return null;
  return (
    <>
      {groups.map((group) => {
        const members = document.nodes.filter((node) => node.groupId === group.id);
        if (!members.length) return null;
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;
        for (const node of members) {
          const position = positions.get(node.id) ?? node;
          minX = Math.min(minX, position.x);
          minY = Math.min(minY, position.y);
          maxX = Math.max(maxX, position.x + node.width);
          maxY = Math.max(maxY, position.y + node.height);
        }
        return (
          <div
            key={group.id}
            className="canvas-group"
            style={{
              left: minX - PADDING,
              top: minY - HEADER,
              width: maxX - minX + PADDING * 2,
              height: maxY - minY + HEADER + PADDING,
            }}
          >
            <span className="canvas-group-title">{group.title}</span>
          </div>
        );
      })}
    </>
  );
}
