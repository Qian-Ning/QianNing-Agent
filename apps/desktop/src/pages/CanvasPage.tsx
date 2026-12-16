import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNodePatch } from "@pi-desktop/shared";
import { useAppStore } from "../stores/app-store";
import { IconChevronLeft, IconImage, IconVideo } from "../components/icons";
import { CanvasBoard } from "../features/canvas/CanvasBoard";
import { CanvasInspector } from "../features/canvas/CanvasInspector";
import { fitViewport } from "../features/canvas/canvas-helpers";
import { useCanvasWorkspace } from "../features/canvas/useCanvasWorkspace";

export function CanvasPage() {
  const { t } = useTranslation();
  const setPage = useAppStore((state) => state.setPage);
  const workspace = useCanvasWorkspace();
  const [titleDraft, setTitleDraft] = useState("");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [boardSize, setBoardSize] = useState({ width: 1200, height: 800 });
  const [query, setQuery] = useState("");
  const document = workspace.document;
  useEffect(() => {
    setTitleDraft(document?.title ?? "");
    setSelectedNodeId(null);
  }, [document?.id, document?.title]);

  const selectedNode = useMemo(
    () => document?.nodes.find((node) => node.id === selectedNodeId) ?? null,
    [document, selectedNodeId],
  );
  const entries = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return workspace.library;
    return workspace.library.filter((entry) =>
      `${entry.prompt ?? ""} ${entry.modelId ?? ""}`.toLowerCase().includes(needle),
    );
  }, [query, workspace.library]);

  const commitTitle = () => {
    if (!document) return;
    const next = titleDraft.trim();
    if (!next || next === document.title) {
      setTitleDraft(document.title);
      return;
    }
    workspace.applyOps([{ type: "set_title", title: next }]);
  };

  const create = async () => {
    const title = newTitle.trim() || t("canvas.untitled");
    await workspace.createCanvas(title);
    setNewTitle("");
  };

  const addEntry = (entryId: string) => {
    const entry = workspace.library.find((item) => item.id === entryId);
    if (!entry) return;
    const nodeId = workspace.addLibraryEntry(entry, boardSize);
    if (nodeId) setSelectedNodeId(nodeId);
  };

  const fit = () => {
    if (!document) return;
    workspace.applyOps([{ type: "set_viewport", viewport: fitViewport(document.nodes, boardSize.width, boardSize.height) }]);
  };

  const zoomBy = (factor: number) => {
    if (!document) return;
    const viewport = document.viewport;
    const nextK = Math.max(0.05, Math.min(5, viewport.k * factor));
    const x = boardSize.width / 2;
    const y = boardSize.height / 2;
    const worldX = (x - viewport.x) / viewport.k;
    const worldY = (y - viewport.y) / viewport.k;
    workspace.applyOps([
      { type: "set_viewport", viewport: { x: x - worldX * nextK, y: y - worldY * nextK, k: nextK } },
    ]);
  };

  if (workspace.loading) {
    return (
      <div className="canvas-page">
        <div className="canvas-loading">{t("canvas.loading")}</div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="canvas-page canvas-projects-page">
        <header className="canvas-projects-head">
          <div>
            <h1>{t("canvas.title")}</h1>
            <p>{t("canvas.subtitle")}</p>
          </div>
          <button type="button" className="canvas-ghost-button" onClick={() => setPage("workbench")}>
            {t("canvas.openWorkbench")}
          </button>
        </header>

        {workspace.error ? (
          <p className="canvas-error">
            <span>{workspace.error}</span>
            <button type="button" onClick={() => workspace.setError(null)}>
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
              if (event.key === "Enter") void create();
            }}
          />
          <button type="button" className="canvas-primary-button" onClick={() => void create()}>
            {t("canvas.newCanvas")}
          </button>
        </div>

        {workspace.canvases.length ? (
          <div className="canvas-projects-grid">
            {workspace.canvases.map((canvas) => (
              <article key={canvas.id} className="canvas-project-card">
                <button type="button" className="canvas-project-open" onClick={() => void workspace.openCanvas(canvas.id)}>
                  <strong>{canvas.title}</strong>
                  <span>{t("canvas.nodeCount", { count: canvas.nodeCount })}</span>
                  <time dateTime={canvas.updatedAt}>{new Date(canvas.updatedAt).toLocaleString()}</time>
                </button>
                <button
                  type="button"
                  className="canvas-project-delete"
                  aria-label={t("canvas.delete")}
                  onClick={() => {
                    if (window.confirm(t("canvas.deleteConfirm"))) void workspace.deleteCanvas(canvas.id);
                  }}
                >
                  ×
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="canvas-projects-empty">
            <strong>{t("canvas.emptyProjects")}</strong>
            <span>{t("canvas.emptyProjectsHint")}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="canvas-page canvas-editor-page">
      <header className="canvas-topbar">
        <div className="canvas-topbar-left">
          <button type="button" className="canvas-icon-button" onClick={() => void workspace.closeCanvas()} aria-label={t("canvas.back")}>
            <IconChevronLeft size={16} aria-hidden />
          </button>
          <input
            className="canvas-title-input"
            value={titleDraft}
            aria-label={t("canvas.canvasTitle")}
            maxLength={200}
            onChange={(event) => setTitleDraft(event.target.value)}
            onBlur={commitTitle}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
          />
          <span className="canvas-save-state">
            {workspace.conflict ? t("canvas.conflict") : workspace.saving ? t("canvas.saving") : t("canvas.saved")}
          </span>
        </div>
        <div className="canvas-topbar-right">
          <button type="button" className="canvas-ghost-button" onClick={() => void workspace.closeCanvas()}>
            {t("canvas.projects")}
          </button>
          <button type="button" className="canvas-ghost-button" onClick={fit}>
            {t("canvas.fit")}
          </button>
        </div>
      </header>

      {workspace.conflict ? (
        <div className="canvas-banner canvas-banner-conflict" role="status">
          <span>{t("canvas.conflictHint")}</span>
          <div>
            <button type="button" onClick={workspace.reloadConflict}>
              {t("canvas.reload")}
            </button>
            <button type="button" onClick={workspace.overwriteConflict}>
              {t("canvas.overwrite")}
            </button>
          </div>
        </div>
      ) : null}
      {workspace.error ? (
        <div className="canvas-banner canvas-banner-error" role="alert">
          <span>{workspace.error}</span>
          <button type="button" onClick={() => workspace.setError(null)}>
            {t("canvas.dismiss")}
          </button>
        </div>
      ) : null}

      <div className="canvas-workspace">
        <aside className="canvas-library" aria-label={t("canvas.library")}>
          <div className="canvas-library-head">
            <h2>{t("canvas.library")}</h2>
            <span>{t("canvas.libraryCount", { count: workspace.library.length })}</span>
          </div>
          <input
            className="canvas-search"
            value={query}
            placeholder={t("canvas.searchLibrary")}
            onChange={(event) => setQuery(event.target.value)}
          />
          {entries.length ? (
            <div className="canvas-library-list">
              {entries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  className="canvas-library-item"
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.setData("application/x-pi-media-library", entry.id);
                    event.dataTransfer.effectAllowed = "copy";
                  }}
                  onClick={() => addEntry(entry.id)}
                  title={t("canvas.addToCanvas")}
                >
                  <span className="canvas-library-thumb">
                    {entry.thumbUrl || entry.url ? (
                      <img src={entry.thumbUrl ?? entry.url} alt="" draggable={false} />
                    ) : entry.capability === "video" ? (
                      <IconVideo size={20} aria-hidden />
                    ) : (
                      <IconImage size={20} aria-hidden />
                    )}
                  </span>
                  <span className="canvas-library-meta">
                    <span>
                      {entry.capability === "image" ? t("canvas.kindImage") : t("canvas.kindVideo")}
                      {entry.modelId ? ` · ${entry.modelId}` : ""}
                    </span>
                    <small>{entry.prompt?.trim() || t("canvas.noPrompt")}</small>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="canvas-library-empty">{t("canvas.libraryEmpty")}</p>
          )}
          <p className="canvas-library-hint">{t("canvas.libraryHint")}</p>
        </aside>

        <div className="canvas-stage">
          <CanvasBoard
            document={document}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            onMoveNode={(id, x, y) =>
              workspace.applyOps([{ type: "move_node", id, x, y }])
            }
            onViewportChange={(viewport) =>
              workspace.applyOps([{ type: "set_viewport", viewport }])
            }
            onConnect={workspace.connectNodes}
            onDropLibrary={(entryId, point) => {
              const entry = workspace.library.find((item) => item.id === entryId);
              if (!entry) return;
              const nodeId = workspace.addLibraryEntryAt(entry, point);
              if (nodeId) setSelectedNodeId(nodeId);
            }}
            onBoardSize={setBoardSize}
          />
          <div className="canvas-zoom" aria-label={t("canvas.zoom")}>
            <button type="button" onClick={() => zoomBy(1 / 1.2)} aria-label={t("canvas.zoomOut")}>
              −
            </button>
            <span>{Math.round(document.viewport.k * 100)}%</span>
            <button type="button" onClick={() => zoomBy(1.2)} aria-label={t("canvas.zoomIn")}>
              +
            </button>
          </div>
        </div>

        {selectedNode ? (
          <CanvasInspector
            node={selectedNode}
            onPatch={(patch: MediaCanvasNodePatch) =>
              workspace.applyOps([{ type: "update_node", id: selectedNode.id, patch }])
            }
            onDelete={() => {
              workspace.applyOps([{ type: "remove_node", id: selectedNode.id }]);
              setSelectedNodeId(null);
            }}
            onClose={() => setSelectedNodeId(null)}
          />
        ) : null}
      </div>
    </div>
  );
}
