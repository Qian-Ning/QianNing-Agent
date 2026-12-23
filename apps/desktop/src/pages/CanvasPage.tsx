import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNodePatch, MediaCanvasNodeType } from "@pi-desktop/shared";
import { useAppStore } from "../stores/app-store";
import { IconChevronLeft } from "../components/icons";
import { CanvasBoard } from "../features/canvas/CanvasBoard";
import { CanvasInspector } from "../features/canvas/CanvasInspector";
import { CanvasPreviewDialog } from "../features/canvas/CanvasPreviewDialog";
import { CanvasLibraryPanel } from "../features/canvas/CanvasLibraryPanel";
import { CanvasProjectsView } from "../features/canvas/CanvasProjectsView";
import { CanvasQueueBar } from "../features/canvas/CanvasQueueBar";
import { CanvasFindReplace } from "../features/canvas/CanvasFindReplace"; import { CanvasSearch } from "../features/canvas/CanvasSearch"; import { CanvasShortcutsHelp } from "../features/canvas/CanvasShortcutsHelp";
import { canvasModelOptions } from "../features/canvas/canvas-generation";
import { addNodeSelection, collapsedGroupIds, createGroupOps, fitViewportForSelection, moveNodeOps, nudgeNodeOps, removeGroupOps, replaceCanvasPromptOps, textPromptOps, toggleGroupCollapsedOps, toggleNodeSelection, visibleCanvasNodes } from "../features/canvas/canvas-helpers";
import { autoLayoutOps, autoLayoutSelectionOps } from "../features/canvas/canvas-layout";
import { useCanvasGeneration } from "../features/canvas/useCanvasGeneration";
import { useCanvasGenerate } from "../features/canvas/useCanvasGenerate";
import { useCanvasNodeActions } from "../features/canvas/useCanvasNodeActions";
import { useCanvasShortcuts } from "../features/canvas/useCanvasShortcuts";
import { useCanvasWorkspace } from "../features/canvas/useCanvasWorkspace";

export function CanvasPage() {
  const { t } = useTranslation();
  const setPage = useAppStore((state) => state.setPage);
  const providers = useAppStore((state) => state.providers);
  const activeSessionId = useAppStore((state) => state.activeSessionId) ?? "";
  const workspace = useCanvasWorkspace();
  const generation = useCanvasGeneration({ applyOps: workspace.applyOps, refreshLibrary: workspace.refreshLibrary, documentId: workspace.document?.id ?? null, nodes: workspace.document?.nodes ?? [] });
  const [titleDraft, setTitleDraft] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const selectedNodeId = selectedIds[selectedIds.length - 1] ?? null;
  const [previewNodeId, setPreviewNodeId] = useState<string | null>(null); const [boardSize, setBoardSize] = useState({ width: 1200, height: 800 });
  const document = workspace.document;
  const actions = useCanvasNodeActions({
    document,
    activeSessionId,
    applyOps: workspace.applyOps,
    setError: workspace.setError,
    setSelectedIds,
  });

  const selectNode = (id: string | null, additive = false) => setSelectedIds((current) => toggleNodeSelection(current, id, additive));

  useEffect(() => {
    setTitleDraft(document?.title ?? "");
    setSelectedIds([]);
  }, [document?.id, document?.title]);

  const selectedNode = useMemo(
    () => document?.nodes.find((node) => node.id === selectedNodeId) ?? null,
    [document, selectedNodeId],
  );
  const previewNode = useMemo(() => document?.nodes.find((node) => node.id === previewNodeId && node.type !== "text") ?? null, [document, previewNodeId]);
  const modelOptions = useMemo(
    () =>
      selectedNode && selectedNode.type !== "text" ? canvasModelOptions(providers, selectedNode.type, selectedNode.model ?? null) : [],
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
    if (nodeId) setSelectedIds([nodeId]);
  };

  const createDraft = (type: MediaCanvasNodeType) => {
    const nodeId = workspace.addDraftNode(type, boardSize);
    if (nodeId) setSelectedIds([nodeId]);
  };

  const fit = () => {
    if (!document) return;
    workspace.applyOps([{ type: "set_viewport", viewport: fitViewportForSelection(document.nodes, selectedIds, boardSize.width, boardSize.height) }], false);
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

  const { generate, generateQueue } = useCanvasGenerate({
    document,
    selectedNode,
    selectedIds,
    activeSessionId,
    start: generation.start,
    startQueue: generation.startQueue,
    setError: workspace.setError,
    promptRequired: t("canvas.promptRequired"),
  });

  useCanvasShortcuts({
    selectedNode,
    selectedNodeId,
    selectedIds,
    clearSelection: () => setSelectedIds([]),
    selectAll: () => setSelectedIds(document ? visibleCanvasNodes(document, collapsedGroupIds(document)).map((node) => node.id) : []),
    generate,
    undo: workspace.undo,
    redo: workspace.redo,
    copy: actions.copy,
    paste: actions.paste,
    duplicate: actions.duplicate,
    remove: actions.remove,
    nudge: (dx, dy) => { if (document) workspace.applyOps(nudgeNodeOps(document.nodes, selectedIds, dx, dy)); },
    fit,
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
        onDuplicate={(id, title) => void workspace.duplicateCanvas(id, title)}
        onDelete={(id) => void workspace.deleteCanvas(id)}
        onImport={() => void workspace.importCanvas()}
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
          <button type="button" className="canvas-ghost-button" onClick={() => createDraft("text")}>{t("canvas.newTextNode")}</button>
          <button type="button" className="canvas-ghost-button" onClick={fit}>
            {t("canvas.fit")}
          </button>
          <button type="button" className="canvas-ghost-button" onClick={() => void workspace.exportCanvas()}>{t("canvas.exportJson")}</button><button type="button" className="canvas-ghost-button" onClick={() => void workspace.mergeCanvas()}>{t("canvas.mergeJson")}</button>
          <CanvasFindReplace nodes={document ? visibleCanvasNodes(document, collapsedGroupIds(document)) : []} selectedIds={selectedIds} onReplace={(ids, find, replacement) => { if (document) { const result = replaceCanvasPromptOps(document, ids, find, replacement); if (result.ops.length) workspace.applyOps(result.ops); } }} /><CanvasSearch nodes={document ? visibleCanvasNodes(document, collapsedGroupIds(document)) : []} onSelect={(id) => setSelectedIds([id])} /><CanvasShortcutsHelp />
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

      <CanvasQueueBar active={generation.queueActive} paused={generation.paused} waiting={generation.queuedIds.length} stopOnError={generation.stopOnError} onToggleStopOnError={generation.setStopOnError} retryCount={generation.retryCount} onRetryCountChange={generation.setRetryCount} onPause={generation.pauseQueue} onResume={generation.resumeQueue} onCancel={() => void generation.cancel()} />

      <div className="canvas-workspace">
        <CanvasLibraryPanel library={workspace.library} onAdd={addEntry} />

        <div className="canvas-stage">
          <CanvasBoard
            document={document}
            selectedNodeIds={selectedIds} queuedNodeIds={generation.queuedIds}
            onSelectNode={selectNode}
            onMoveNodes={(moves) => workspace.applyOps(moveNodeOps(moves))}
            onApplyTextPrompt={actions.applyTextPrompt}
            onViewportChange={(viewport) =>
              workspace.applyOps([{ type: "set_viewport", viewport }], false)
            }
            onConnect={workspace.connectNodes}
            onDuplicateNode={actions.duplicate}
            onCopyNode={actions.copy}
            onDeleteNode={actions.remove} onAlignNodes={actions.align} onAutoLayout={() => workspace.applyOps(autoLayoutOps(document.nodes, document.edges))} onAutoLayoutSelected={(ids) => workspace.applyOps(autoLayoutSelectionOps(document.nodes, document.edges, ids))} onCreateGroup={(ids) => workspace.applyOps(createGroupOps(document, ids, t("canvas.groupDefault", { count: (document.groups?.length ?? 0) + 1 })))} onUngroup={(ids) => workspace.applyOps(removeGroupOps(document, ids))} onRenameGroup={(groupId, title) => workspace.applyOps([{ type: "rename_group", id: groupId, title }])} onToggleGroup={(groupId) => workspace.applyOps(toggleGroupCollapsedOps(document, groupId))}
            onFocusNodes={(ids) => { if (document) workspace.applyOps([{ type: "set_viewport", viewport: fitViewportForSelection(document.nodes, ids, boardSize.width, boardSize.height) }], false); }}
            onGenerateQueue={generateQueue} onSetEdgeRole={actions.setEdgeRole} onRemoveEdge={actions.removeEdge} canPasteParams={actions.hasParams} onCopyParams={actions.copyParams} onPasteParams={actions.pasteParams} onExportOutputs={(ids) => void actions.exportOutputs(ids)}
            onSelectNodes={(ids, additive) => setSelectedIds((current) => (additive ? addNodeSelection(current, ids) : ids))}
            onSavePrimary={(id) => void actions.savePrimary(id)}
            onRevealPrimary={(id) => void actions.revealPrimary(id)}
            onPreviewNode={setPreviewNodeId}
            onPromptChange={(id, value) => { const node = document.nodes.find((entry) => entry.id === id); if (node) workspace.applyOps(textPromptOps(node, value), false); }}
            onResizeNode={(id, width, height) => workspace.applyOps([{ type: "resize_node", id, width, height }])}
            onCreateTextNode={(point) => { const nodeId = workspace.addDraftNode("text", boardSize, point); if (nodeId) setSelectedIds([nodeId]); }}
            onDropLibrary={(entryId, point) => {
              const entry = workspace.library.find((item) => item.id === entryId);
              if (!entry) return;
              const nodeId = workspace.addLibraryEntryAt(entry, point);
              if (nodeId) setSelectedIds([nodeId]);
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
            onPatch={(patch: MediaCanvasNodePatch) => workspace.applyOps(selectedNode.type === "text" && typeof patch.prompt === "string" ? textPromptOps(selectedNode, patch.prompt) : [{ type: "update_node", id: selectedNode.id, patch }], false)}
            onResize={(width, height) => workspace.applyOps([{ type: "resize_node", id: selectedNode.id, width, height }])}
            onSelectPrimary={(outputId) => actions.setPrimary(selectedNode.id, outputId)} onDerive={(type) => actions.derive(selectedNode.id, type)}
            onGenerate={generate}
            onCancel={() => void generation.cancel()}
            onOpenPrimary={() => void actions.openPrimary(selectedNode.id)}
            onSavePrimary={() => void actions.savePrimary(selectedNode.id)}
            onRevealPrimary={() => void actions.revealPrimary(selectedNode.id)}
            onDelete={() => actions.remove(selectedNode.id)}
            onClose={() => selectNode(null)}
          />
        ) : null}
      </div>

      {previewNode ? (
        <CanvasPreviewDialog
          node={previewNode}
          onClose={() => setPreviewNodeId(null)}
          onEdit={() => {
            setSelectedIds([previewNode.id]);
            setPreviewNodeId(null);
          }}
          onOpen={() => void actions.openPrimary(previewNode.id)}
          onSave={() => void actions.savePrimary(previewNode.id)}
          onReveal={() => void actions.revealPrimary(previewNode.id)}
          onDerive={(type) => {
            actions.derive(previewNode.id, type);
            setPreviewNodeId(null);
          }}
          onSelectPrimary={(outputId) => actions.setPrimary(previewNode.id, outputId)}
        />
      ) : null}
    </div>
  );
}
