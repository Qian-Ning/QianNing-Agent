import { type DragEvent, type MouseEvent, type PointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type {
  MediaCanvasDocument,
  MediaCanvasEdge,
  MediaCanvasEdgeRole,
  MediaCanvasNode,
  MediaCanvasViewport,
} from "@pi-desktop/shared";
import { type CanvasAlignMode, type CanvasGuide, collapsedGroupIds, edgeRolesFor, groupMemberIds, hasExportableOutput, nodesInRect, primaryOutputOf, rectFromPoints, screenToWorld, selectedGroupIds, snapDragMoves, textDropTarget, visibleCanvasNodes } from "./canvas-helpers";
import { CanvasContextMenu } from "./CanvasContextMenu";
import { CanvasEdgeMenu } from "./CanvasEdgeMenu";
import { CanvasEdges } from "./CanvasEdges";
import { CanvasGroups } from "./CanvasGroups";
import { CanvasGuides } from "./CanvasGuides";
import { CanvasNodeView } from "./CanvasNodeView";

type Props = {
  document: MediaCanvasDocument;
  selectedNodeIds: string[]; queuedNodeIds: string[];
  onSelectNode: (id: string | null, additive?: boolean) => void;
  onMoveNodes: (moves: { id: string; x: number; y: number }[]) => void;
  onApplyTextPrompt: (textId: string, targetId: string) => void;
  onViewportChange: (viewport: MediaCanvasViewport) => void;
  onConnect: (fromId: string, toId: string) => boolean;
  onDuplicateNode: (ids: string | string[]) => void;
  onCopyNode: (ids: string | string[]) => void;
  onDeleteNode: (ids: string | string[]) => void;
  onAlignNodes: (ids: string[], mode: CanvasAlignMode) => void;
  onAutoLayout: () => void;
  onAutoLayoutSelected: (ids: string[]) => void;
  onCreateGroup: (ids: string[]) => void;
  onUngroup: (ids: string[]) => void;
  onRenameGroup: (groupId: string, title: string) => void;
  onToggleGroup: (groupId: string) => void;
  onFocusNodes: (ids: string[]) => void;
  onGenerateQueue: (ids: string[], stopOnError?: boolean, retryCount?: number) => void;
  onSetEdgeRole: (edgeId: string, role: MediaCanvasEdgeRole) => void; onRemoveEdge: (edgeId: string) => void; canPasteParams: boolean; onCopyParams: (nodeId: string) => void; onPasteParams: (ids: string[]) => void;
  onSelectNodes: (ids: string[], additive: boolean) => void;
  onSavePrimary: (id: string) => void;
  onExportOutputs: (ids: string[]) => void;
  onRevealPrimary: (id: string) => void;
  onPreviewNode: (id: string) => void;
  onPromptChange: (id: string, value: string) => void;
  onResizeNode: (id: string, width: number, height: number) => void;
  onCreateTextNode: (point: { x: number; y: number }) => void;
  onDropLibrary: (entryId: string, point: { x: number; y: number }) => void;
  onBoardSize: (size: { width: number; height: number }) => void;
};

type NodeMove = { id: string; x: number; y: number };
type Marquee = { x: number; y: number; width: number; height: number };
type Gesture =
  | { kind: "pan"; startX: number; startY: number; vx: number; vy: number }
  | { kind: "marquee"; startX: number; startY: number; originX: number; originY: number; additive: boolean }
  | {
      kind: "node";
      startX: number;
      startY: number;
      items: { id: string; originX: number; originY: number }[];
    };

function nodePosition(node: MediaCanvasNode, preview: NodeMove[]) {
  const moved = preview.find((item) => item.id === node.id);
  return moved ? { x: moved.x, y: moved.y } : { x: node.x, y: node.y };
}

function commitNodeMoves(
  document: MediaCanvasDocument,
  moves: NodeMove[],
  onApplyTextPrompt: (textId: string, targetId: string) => void,
  onMoveNodes: (moves: NodeMove[]) => void,
) {
  const move = moves.length === 1 ? moves[0] : undefined;
  const node = move ? document.nodes.find((entry) => entry.id === move.id) : undefined;
  const targetId = node && move ? textDropTarget(document.nodes, node, move) : null;
  if (node && move && targetId) onApplyTextPrompt(node.id, targetId);
  else onMoveNodes(moves);
}


function createTextAt(
  event: MouseEvent<HTMLDivElement>,
  onCreateTextNode: (point: { x: number; y: number }) => void,
  viewport: MediaCanvasViewport,
) {
  if (event.target instanceof Element && event.target.closest(".canvas-node, .canvas-context-menu")) return;
  const rect = event.currentTarget.getBoundingClientRect();
  onCreateTextNode(screenToWorld({ x: event.clientX - rect.left, y: event.clientY - rect.top }, viewport));
}

export function CanvasBoard({
  document,
  selectedNodeIds, queuedNodeIds,
  onSelectNode,
  onMoveNodes,
  onApplyTextPrompt,
  onViewportChange,
  onConnect,
  onDuplicateNode,
  onCopyNode,
  onDeleteNode,
  onAlignNodes, onAutoLayout, onAutoLayoutSelected, onCreateGroup, onUngroup, onRenameGroup, onToggleGroup, onFocusNodes, onGenerateQueue, onSetEdgeRole, onRemoveEdge, onSelectNodes, canPasteParams, onCopyParams, onPasteParams, onExportOutputs,
  onSavePrimary,
  onRevealPrimary,
  onPreviewNode, onPromptChange, onResizeNode, onCreateTextNode, onDropLibrary,
  onBoardSize,
}: Props) {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const gestureRef = useRef<Gesture | null>(null);
  const viewportRef = useRef(document.viewport);
  const onViewportRef = useRef(onViewportChange);
  const [dragPreview, setDragPreview] = useState<NodeMove[]>([]);
  const dragPreviewRef = useRef<NodeMove[]>([]);
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number; nodeId: string; ids: string[] } | null>(null);
  const [marquee, setMarquee] = useState<Marquee | null>(null);
  const [guides, setGuides] = useState<CanvasGuide[]>([]);
  const [edgeMenu, setEdgeMenu] = useState<{ x: number; y: number; edgeId: string } | null>(null);
  viewportRef.current = document.viewport;
  onViewportRef.current = onViewportChange;
  const collapsedIds = useMemo(() => collapsedGroupIds(document), [document]);
  const visibleNodes = useMemo(() => visibleCanvasNodes(document, collapsedIds), [document, collapsedIds]);
  const selectedSet = useMemo(() => new Set(selectedNodeIds), [selectedNodeIds]);
  const queuedSet = useMemo(() => new Set(queuedNodeIds), [queuedNodeIds]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) onBoardSize({ width: rect.width, height: rect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [onBoardSize]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const viewport = viewportRef.current;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const nextK = Math.max(
        0.05,
        Math.min(5, viewport.k * Math.exp(-event.deltaY * 0.0012)),
      );
      const world = screenToWorld({ x, y }, viewport);
      onViewportRef.current({
        x: x - world.x * nextK,
        y: y - world.y * nextK,
        k: nextK,
      });
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  const finishGesture = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    gestureRef.current = null;
    if (rootRef.current?.hasPointerCapture(event.pointerId)) {
      rootRef.current.releasePointerCapture(event.pointerId);
    }
    if (gesture?.kind === "node" && dragPreviewRef.current.length) commitNodeMoves(document, dragPreviewRef.current, onApplyTextPrompt, onMoveNodes);
    if (gesture?.kind === "marquee") {
      const rect = rootRef.current?.getBoundingClientRect();
      if (rect) {
        const point = screenToWorld(
          { x: event.clientX - rect.left, y: event.clientY - rect.top },
          viewportRef.current,
        );
        const area = rectFromPoints(
          { x: gesture.originX, y: gesture.originY },
          point,
        );
        onSelectNodes(nodesInRect(visibleNodes, area), gesture.additive);
      }
      setMarquee(null);
    }
    setGuides([]);
    dragPreviewRef.current = [];
    setDragPreview([]);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture) return;
    if (gesture.kind === "pan") {
      onViewportChange({
        x: gesture.vx + event.clientX - gesture.startX,
        y: gesture.vy + event.clientY - gesture.startY,
        k: document.viewport.k,
      });
      return;
    }
    const k = document.viewport.k || 1;
    if (gesture.kind === "marquee") {
      const rect = rootRef.current?.getBoundingClientRect();
      if (!rect) return;
      const point = screenToWorld(
        { x: event.clientX - rect.left, y: event.clientY - rect.top },
        document.viewport,
      );
      setMarquee(
        rectFromPoints({ x: gesture.originX, y: gesture.originY }, point),
      );
      return;
    }
    const raw = gesture.items.map((item) => ({ id: item.id, x: item.originX + (event.clientX - gesture.startX) / k, y: item.originY + (event.clientY - gesture.startY) / k }));
    const snapped = snapDragMoves(document.nodes, gesture.items, raw, 8 / k);
    dragPreviewRef.current = snapped.moves;
    setDragPreview(snapped.moves);
    setGuides(snapped.guides);
  };

  const startPan = (event: PointerEvent<HTMLDivElement>) => {
    if (menu) setMenu(null);
    if (edgeMenu) setEdgeMenu(null);
    if (event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest(".canvas-node")) return;
    if (event.shiftKey || event.altKey) {
      const rect = rootRef.current?.getBoundingClientRect();
      if (!rect) return;
      const world = screenToWorld(
        { x: event.clientX - rect.left, y: event.clientY - rect.top },
        viewportRef.current,
      );
      gestureRef.current = {
        kind: "marquee",
        startX: event.clientX,
        startY: event.clientY,
        originX: world.x,
        originY: world.y,
        additive: !event.altKey,
      };
      rootRef.current?.setPointerCapture(event.pointerId);
      return;
    }
    gestureRef.current = {
      kind: "pan",
      startX: event.clientX,
      startY: event.clientY,
      vx: document.viewport.x,
      vy: document.viewport.y,
    };
    rootRef.current?.setPointerCapture(event.pointerId);
    onSelectNode(null);
  };

  const startNodeDrag = (event: PointerEvent<HTMLElement>, node: MediaCanvasNode | null, groupId?: string) => {
    if (menu) setMenu(null);
    if (edgeMenu) setEdgeMenu(null);
    if (event.button !== 0) return;
    if (event.shiftKey || event.metaKey || event.ctrlKey) return;
    event.stopPropagation();
    if (node && !selectedSet.has(node.id)) onSelectNode(node.id);
    const ids = groupId ? groupMemberIds(document.nodes, groupId) : node ? (selectedSet.has(node.id) ? selectedNodeIds : [node.id]) : [];
    if (!ids.length) return;
    gestureRef.current = { kind: "node", startX: event.clientX, startY: event.clientY, items: document.nodes.filter((entry) => ids.includes(entry.id)).map((entry) => ({ id: entry.id, originX: entry.x, originY: entry.y })) };
    if (!groupId) rootRef.current?.setPointerCapture(event.pointerId);
  };

  const positions = new Map<string, { x: number; y: number }>();
  for (const node of document.nodes) positions.set(node.id, nodePosition(node, dragPreview));

  const menuNode = menu ? document.nodes.find((entry) => entry.id === menu.nodeId) : undefined; const menuPath = menuNode ? primaryOutputOf(menuNode)?.path : undefined;

  const drop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const entryId = event.dataTransfer.getData("application/x-pi-media-library");
    if (!entryId || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    onDropLibrary(entryId, screenToWorld({ x: event.clientX - rect.left, y: event.clientY - rect.top }, document.viewport));
  };

  const openEdgeMenu = (edge: MediaCanvasEdge, clientX: number, clientY: number) => { const rect = rootRef.current?.getBoundingClientRect(); setMenu(null); setEdgeMenu({ x: clientX - (rect?.left ?? 0), y: clientY - (rect?.top ?? 0), edgeId: edge.id }); };
  const edgeMenuEdge = edgeMenu ? document.edges.find((edge) => edge.id === edgeMenu.edgeId) : undefined;
  const edgeMenuRoles = edgeMenuEdge ? edgeRolesFor(document.nodes.find((node) => node.id === edgeMenuEdge.from), document.nodes.find((node) => node.id === edgeMenuEdge.to)) : [];

  return (
    <div
      ref={rootRef}
      className="canvas-board"
      onDoubleClick={(event) => createTextAt(event, onCreateTextNode, document.viewport)}
      onPointerDown={startPan}
      onPointerMove={handlePointerMove}
      onPointerUp={finishGesture}
      onPointerCancel={finishGesture}
      onDragOver={(event) => event.preventDefault()}
      onDrop={drop}
    >
      <div
        className="canvas-world"
        style={{
          transform: `translate(${document.viewport.x}px, ${document.viewport.y}px) scale(${document.viewport.k})`,
        }}
      >
        <CanvasGroups document={document} positions={positions} onRenameGroup={onRenameGroup} onToggleGroup={(groupId) => { onToggleGroup(groupId); onSelectNode(null); }} onGroupPointerDown={(event, groupId) => startNodeDrag(event, null, groupId)} />
        <CanvasEdges nodes={visibleNodes} edges={document.edges} positions={positions} onOpenMenu={openEdgeMenu} />

        {visibleNodes.map((node) => (
          <CanvasNodeView
            key={node.id}
            node={node}
            position={positions.get(node.id) ?? node}
            selected={selectedSet.has(node.id)} queued={queuedSet.has(node.id)}
            connectFrom={connectFrom} viewportScale={document.viewport.k}
            onPointerDown={(event) => startNodeDrag(event, node)}
            onSelect={(additive) => {
              if (additive) onSelectNode(node.id, true);
              else if (!selectedSet.has(node.id)) onSelectNode(node.id);
            }}
            onPreview={() => onPreviewNode(node.id)}
            onPromptChange={(value) => onPromptChange(node.id, value)}
            onResize={(width, height) => onResizeNode(node.id, width, height)}
            onContextMenu={(event) => {
              event.preventDefault();
              event.stopPropagation();
              const keepGroup = selectedNodeIds.length > 1 && selectedSet.has(node.id);
              if (!keepGroup) onSelectNode(node.id);
              const rect = rootRef.current?.getBoundingClientRect();
              setMenu({
                x: event.clientX - (rect?.left ?? 0),
                y: event.clientY - (rect?.top ?? 0),
                nodeId: node.id,
                ids: keepGroup ? [...selectedNodeIds] : [node.id],
              });
            }}
            onConnectInput={() => {
              if (connectFrom && onConnect(connectFrom, node.id)) setConnectFrom(null);
            }}
            onToggleOutput={() => {
              setConnectFrom((current) => (current === node.id ? null : node.id));
            }}
          />
        ))}
        {marquee ? (
          <div
            className="canvas-marquee"
            style={{
              left: marquee.x,
              top: marquee.y,
              width: marquee.width,
              height: marquee.height,
            }}
          />
        ) : null}
      </div>

      <CanvasGuides guides={guides} viewport={document.viewport} />

      {menu ? (
        <CanvasContextMenu
          x={menu.x}
          y={menu.y}
          hasPath={Boolean(menuPath)} onFocus={() => onFocusNodes(menu.ids)} onGenerateQueue={() => onGenerateQueue(menu.ids)} onGenerateQueueStopOnError={() => onGenerateQueue(menu.ids, true)} onGenerateQueueRetry={() => onGenerateQueue(menu.ids, false, 1)} canCopyParams={Boolean(menuNode && menuNode.type !== "text")} canPasteParams={canPasteParams} onCopyParams={() => onCopyParams(menu.nodeId)} onPasteParams={() => onPasteParams(menu.ids)} canExport={hasExportableOutput(document.nodes, menu.ids)} onExport={() => onExportOutputs(menu.ids)}
          selectedCount={menu.ids.length}
          onDuplicate={() => onDuplicateNode(menu.ids)}
          onCopy={() => onCopyNode(menu.ids)}
          onSave={() => onSavePrimary(menu.nodeId)}
          onReveal={() => onRevealPrimary(menu.nodeId)}
          onDelete={() => onDeleteNode(menu.ids)}
          onAlign={(mode) => onAlignNodes(menu.ids, mode)}
          onAutoLayout={onAutoLayout} canAutoLayoutSelected={menu.ids.length >= 2} onAutoLayoutSelected={() => onAutoLayoutSelected(menu.ids)} canGroup={menu.ids.length >= 2} canUngroup={selectedGroupIds(document.nodes, menu.ids).length > 0} onCreateGroup={() => onCreateGroup(menu.ids)} onUngroup={() => onUngroup(menu.ids)}
          onClose={() => setMenu(null)}
        />
      ) : null}

      {edgeMenu && edgeMenuEdge ? (<CanvasEdgeMenu x={edgeMenu.x} y={edgeMenu.y} currentRole={edgeMenuEdge.role} roles={edgeMenuRoles} onSelectRole={(role) => onSetEdgeRole(edgeMenuEdge.id, role)} onDelete={() => onRemoveEdge(edgeMenuEdge.id)} onClose={() => setEdgeMenu(null)} />) : null}

      {!document.nodes.length ? (
        <div className="canvas-board-empty">
          <strong>{t("canvas.emptyBoard")}</strong>
          <span>{t("canvas.emptyBoardHint")}</span>
        </div>
      ) : null}
      {connectFrom ? <div className="canvas-connect-hint">{t("canvas.connectHint")}</div> : null}
    </div>
  );
}
