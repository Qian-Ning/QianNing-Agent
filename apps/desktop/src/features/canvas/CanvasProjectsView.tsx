import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasSummary } from "@pi-desktop/shared";
import { Select } from "../../components/ui";
import { type CanvasProjectSort, filterCanvasProjects } from "./canvas-helpers";

type Props = {
  canvases: MediaCanvasSummary[];
  error: string | null;
  onDismissError: () => void;
  onCreate: (title: string) => void;
  onOpen: (id: string) => void;
  onDuplicate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
  onImport: () => void;
  onOpenWorkbench: () => void;
};

export function CanvasProjectsView({
  canvases,
  error,
  onDismissError,
  onCreate,
  onOpen,
  onDuplicate,
  onDelete,
  onImport,
  onOpenWorkbench,
}: Props) {
  const { t } = useTranslation();
  const [newTitle, setNewTitle] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<CanvasProjectSort>("updated");
  const visible = filterCanvasProjects(canvases, query, sort);
  const create = () => {
    onCreate(newTitle.trim() || t("canvas.untitled"));
    setNewTitle("");
  };
  return (
    <div className="canvas-page canvas-projects-page">
      <header className="canvas-projects-head">
        <div>
          <h1>{t("canvas.title")}</h1>
          <p>{t("canvas.subtitle")}</p>
        </div>
        <div className="canvas-projects-actions">
          <button type="button" className="canvas-ghost-button" onClick={onImport}>
            {t("canvas.importJson")}
          </button>
          <button type="button" className="canvas-ghost-button" onClick={onOpenWorkbench}>
            {t("canvas.openWorkbench")}
          </button>
        </div>
      </header>

      {error ? (
        <p className="canvas-error">
          <span>{error}</span>
          <button type="button" onClick={onDismissError}>
            {t("canvas.dismiss")}
          </button>
        </p>
      ) : null}

      <div className="canvas-create-row">
        <input
          value={newTitle}
          placeholder={t("canvas.namePlaceholder")}
          maxLength={200}
          onChange={(event) => setNewTitle(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") create();
          }}
        />
        <button type="button" className="canvas-primary-button" onClick={create}>
          {t("canvas.newCanvas")}
        </button>
      </div>

      {canvases.length ? (
        <div className="canvas-projects-tools">
          <input
            className="canvas-search"
            value={query}
            placeholder={t("canvas.searchProjects")}
            aria-label={t("canvas.searchProjects")}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Select
            value={sort}
            onChange={(event) => setSort(event.target.value as CanvasProjectSort)}
          >
            <option value="updated">{t("canvas.sortUpdated")}</option>
            <option value="created">{t("canvas.sortCreated")}</option>
            <option value="nodes">{t("canvas.sortNodes")}</option>
            <option value="title">{t("canvas.sortTitle")}</option>
          </Select>
        </div>
      ) : null}

      {canvases.length ? (
        visible.length ? (
        <div className="canvas-projects-grid">
          {visible.map((canvas) => (
            <article key={canvas.id} className="canvas-project-card">
              <button type="button" className="canvas-project-open" onClick={() => onOpen(canvas.id)}>
                <strong>{canvas.title}</strong>
                <span>{t("canvas.nodeCount", { count: canvas.nodeCount })}</span>
                <time dateTime={canvas.updatedAt}>{new Date(canvas.updatedAt).toLocaleString()}</time>
              </button>
              <button
                type="button"
                className="canvas-project-delete canvas-project-duplicate"
                onClick={() => onDuplicate(canvas.id, t("canvas.copyTitle", { title: canvas.title }))}
              >
                {t("canvas.duplicate")}
              </button>
              <button
                type="button"
                className="canvas-project-delete"
                aria-label={t("canvas.delete")}
                onClick={() => {
                  if (window.confirm(t("canvas.deleteConfirm"))) onDelete(canvas.id);
                }}
              >
                ×
              </button>
            </article>
          ))}
        </div>
        ) : (
          <div className="canvas-projects-empty">
            <strong>{t("canvas.noMatches")}</strong>
          </div>
        )
      ) : (
        <div className="canvas-projects-empty">
          <strong>{t("canvas.emptyProjects")}</strong>
          <span>{t("canvas.emptyProjectsHint")}</span>
        </div>
      )}
    </div>
  );
}
