import { useTranslation } from "react-i18next";
import type { MediaCanvasEdgeRole } from "@pi-desktop/shared";

const ROLE_KEYS: Record<MediaCanvasEdgeRole, string> = {
  reference: "canvas.edgeRoleReference",
  "first-frame": "canvas.edgeRoleFirst",
  "last-frame": "canvas.edgeRoleLast",
};

/** Menu for changing or removing one connection. */
export function CanvasEdgeMenu({
  x,
  y,
  currentRole,
  roles,
  onSelectRole,
  onDelete,
  onClose,
}: {
  x: number;
  y: number;
  currentRole: MediaCanvasEdgeRole;
  roles: readonly MediaCanvasEdgeRole[];
  onSelectRole: (role: MediaCanvasEdgeRole) => void;
  onDelete: () => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div
      className="canvas-context-menu"
      role="menu"
      style={{ left: x, top: y }}
      onPointerDown={(event) => event.stopPropagation()}
    >
      {roles.map((role) => (
        <button
          key={role}
          type="button"
          role="menuitem"
          disabled={role === currentRole}
          onClick={() => {
            onSelectRole(role);
            onClose();
          }}
        >
          {t(ROLE_KEYS[role])}
        </button>
      ))}
      <div className="canvas-context-menu-divider" />
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onDelete();
          onClose();
        }}
      >
        {t("canvas.removeEdge")}
      </button>
    </div>
  );
}
