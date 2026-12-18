import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNodePatch } from "@pi-desktop/shared";
import { useAppStore } from "../stores/app-store";
import { IconChevronLeft } from "../components/icons";
import { CanvasBoard } from "../features/canvas/CanvasBoard";
import { CanvasInspector } from "../features/canvas/CanvasInspector";
import { CanvasLibraryPanel } from "../features/canvas/CanvasLibraryPanel";
import { CanvasProjectsView } from "../features/canvas/CanvasProjectsView";
import { buildCanvasGenerationRequest, canvasModelOptions } from "../features/canvas/canvas-generation";
import { fitViewport } from "../features/canvas/canvas-helpers";
import { useCanvasGeneration } from "../features/canvas/useCanvasGeneration";
import { useCanvasWorkspace } from "../features/canvas/useCanvasWorkspace";

export function CanvasPage() {
  const { t } = useTranslation();
  const setPage = useAppStore((state) => state.setPage);
  const providers = useAppStore((state) => state.providers);
  const activeSessionId = useAppStore((state) => state.activeSessionId) ?? "";
  const workspace = useCanvasWorkspace();
  const generation = useCanvasGeneration({
    applyOps: workspace.applyOps,
    refreshLibrary: workspace.refreshLibrary,
  });
  const [titleDraft, setTitleDraft] = useState("");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [boardSize, setBoardSize] = useState({ width: 1200, height: 800 });
  const document = workspace.document;

  useEffect(() => {
    setTitleDraft(document?.title ?? "");
    setSelectedNodeId(null);
  }, [document?.id, document?.title]);

  const selectedNode = useMemo(
    () => document?.nodes.find((node) => node.id === selectedNodeId) ?? null,
    [document, selectedNodeId],
  );
  const modelOptions = useMemo(
    () =>
      selectedNode ? canvasModelOptions(providers, selectedNode.type, selectedNode.model ?? null) : [],
    [providers, selectedNode],
  );
  const libraryIds = useMemo(() => new Set(workspace.library.map((entry) => entry.id)), [workspace.library]);

  const commitTitle = () => {
    if (!document) return;
    const next = titleDraft.trim();
    if (!next || next === document.title) {
      setTitleDraft(document.title);
      return;
    }
    workspace.applyOps([{ type: "set_title", title: next }]);
  };

  const addEntry = (entryId: string) => {
    const entry = workspace.library.find((item) => item.id === entryId);
    if (!entry) return;
    const nodeId = workspace.addLibraryEntry(entry, boardSize);
    if (nodeId) setSelectedNodeId(nodeId);
  };

  const createDraft = (type: "image" | "video") => {
    const nodeId = workspace.addDraftNode(type, boardSize);
    if (nodeId) setSelectedNodeId(nodeId);
  };

  const fit = () => {
    if (!document) return;
    workspace.applyOps(
      [{ type: "set_viewport", viewport: fitViewport(document.nodes, boardSize.width, boardSize.height) }],
      false,
    );
  };

  const zoomBy = (factor: number) => {
    if (!document) return;
    const viewport = document.viewport;
    const nextK = Math.max(0.05, Math.min(5, viewport.k * factor));
    const x = boardSize.width / 2;
    const y = boardSize.height / 2;
    const worldX = (x - viewport.x) / viewport.k;
    const worldY = (y - viewport.y) / viewport.k;
    workspace.applyOps(
      [{ type: "set_viewport", viewport: { x: x - worldX * nextK, y: y - worldY * nextK, k: nextK } }],
      false,
    );
  };

  const generate = () => {
    if (!document || !selectedNode) return;
    const plan = buildCanvasGenerationRequest(document, selectedNode, activeSessionId);
    if (!plan.request) {
      workspace.setError(t("canvas.promptRequired"));
      return;
    }
    void generation.start(selectedNode.id, plan.request);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target !== null &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      const mod = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();
      if (mod && (key === "z" || key === "y")) {
        if (typing) return;
        event.preventDefault();
        if (key === "y" || event.shiftKey) workspace.redo();
        else workspace.undo();
        return;
      }
      if (mod && event.key === "Enter") {
        if (selectedNode) {
          event.preventDefault();
          generate();
        }
        return;
      }
      if (event.key === "Escape" && !typing) {
        setSelectedNodeId(null);
        return;
      }
      if ((event.key === "Delete" || event.key === "Backspace") && !typing && selectedNodeId) {
        event.preventDefault();
        workspace.applyOps([{ type: "remove_node", id: selectedNodeId }]);
        setSelectedNodeId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (workspace.loading) {
    return (
      <div className="canvas-page">
        <div className="canvas-loading">{t("canvas.loading")}</div>
      </div>
    );
  }

  if (!document) {
    return (
      <CanvasProjectsView
        canvases={workspace.canvases}
        error={workspace.error}
        onDismissError={() => workspace.setError(null)}
        onCreate={(title) => void workspace.createCanvas(title)}
        onOpen={(id) => void workspace.openCanvas(id)}
        onDelete={(id) => void workspace.deleteCanvas(id)}
        onOpenWorkbench={() => setPage("workbench")}
      />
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
          <button type="button" className="canvas-ghost-button" disabled={!workspace.canUndo} onClick={workspace.undo}>
            {t("canvas.undo")}
          </button>
          <button type="button" className="canvas-ghost-button" disabled={!workspace.canRedo} onClick={workspace.redo}>
            {t("canvas.redo")}
          </button>
          <button type="button" className="canvas-ghost-button" onClick={() => createDraft("image")}>
            {t("canvas.newImageNode")}
          </button>
          <button type="button" className="canvas-ghost-button" onClick={() => createDraft("video")}>
            {t("canvas.newVideoNode")}
          </button>
          <button type="button" className="canvas-ghost-button" onClick={fit}>
            {t("canvas.fit")}
          </button>
          <button type="button" className="canvas-ghost-button" onClick={() => setPage("workbench")}>
            {t("canvas.openWorkbench")}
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
        <CanvasLibraryPanel library={workspace.library} onAdd={addEntry} />

        <div className="canvas-stage">
          <CanvasBoard
            document={document}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            onMoveNode={(id, x, y) => workspace.applyOps([{ type: "move_node", id, x, y }])}
            onViewportChange={(viewport) =>
              workspace.applyOps([{ type: "set_viewport", viewport }], false)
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
            libraryIds={libraryIds}
            modelOptions={modelOptions}
            generating={generation.active?.nodeId === selectedNode.id}
            busy={Boolean(generation.active)}
            cancelReady={Boolean(generation.active?.generationId)}
            onModelChange={(model) =>
              workspace.applyOps(
                [{ type: "update_node", id: selectedNode.id, patch: { model } }],
                false,
              )
            }
            onPatch={(patch: MediaCanvasNodePatch) =>
              workspace.applyOps([{ type: "update_node", id: selectedNode.id, patch }], false)
            }
            onSelectPrimary={(outputId) =>
              workspace.applyOps(
                [
                  {
                    type: "set_outputs",
                    id: selectedNode.id,
                    outputs: selectedNode.outputs,
                    status: selectedNode.status,
                    primaryOutputId: outputId,
                    ...(selectedNode.generationId ? { generationId: selectedNode.generationId } : {}),
                    ...(selectedNode.error ? { error: selectedNode.error } : {}),
                  },
                ],
                false,
              )
            }
            onGenerate={generate}
            onCancel={() => void generation.cancel()}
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
