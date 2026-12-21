import { useState, type PointerEvent } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasDocument } from "@pi-desktop/shared";

const PADDING = 24;
const HEADER = 44;

function GroupTitle({
  id,
  title,
  onRename,
  onGroupPointerDown,
}: {
  id: string;
  title: string;
  onRename: (id: string, title: string) => void;
  onGroupPointerDown: (event: PointerEvent<HTMLButtonElement>, groupId: string) => void;
}) {
  const { t } = useTranslation();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);
  if (editing) {
    const commit = () => {
      setEditing(false);
      const next = draft.trim();
      if (next && next !== title) onRename(id, next);
    };
    return (
      <input
        className="canvas-group-title canvas-group-title-input"
        value={draft}
        autoFocus
        aria-label={t("canvas.groupTitle")}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
        onDoubleClick={(event) => event.stopPropagation()}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          event.stopPropagation();
          if (event.key === "Enter") event.currentTarget.blur();
        }}
      />
    );
  }
  return (
    <button
      type="button"
      className="canvas-group-title"
      title={t("canvas.renameGroupHint")}
      onPointerDown={(event) => {
        event.stopPropagation();
        onGroupPointerDown(event, id);
      }}
      onClick={(event) => event.stopPropagation()}
      onDoubleClick={(event) => {
        event.stopPropagation();
        setDraft(title);
        setEditing(true);
      }}
    >
      {title}
    </button>
  );
}

/** Visual frames around grouped nodes; bounds follow live node positions. */
export function CanvasGroups({
  document,
  positions,
  onRenameGroup,
  onGroupPointerDown,
}: {
  document: MediaCanvasDocument;
  positions: ReadonlyMap<string, { x: number; y: number }>;
  onRenameGroup: (id: string, title: string) => void;
  onGroupPointerDown: (event: PointerEvent<HTMLButtonElement>, groupId: string) => void;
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
            <GroupTitle
              id={group.id}
              title={group.title}
              onRename={onRenameGroup}
              onGroupPointerDown={onGroupPointerDown}
            />
          </div>
        );
      })}
    </>
  );
}
