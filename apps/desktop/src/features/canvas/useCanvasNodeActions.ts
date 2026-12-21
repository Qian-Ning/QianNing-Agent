import { type Dispatch, type SetStateAction, useCallback, useRef, useState } from "react";
import type { MediaCanvasDocument, MediaCanvasEdge, MediaCanvasEdgeRole, MediaCanvasNode, MediaCanvasOp, MediaCanvasParams } from "@pi-desktop/shared";
import { api } from "../../lib/api";
import { type CanvasAlignMode, alignNodeOps, cloneCanvasEdges, cloneCanvasNode, cloneCanvasParams, deriveDraftFromImage, primaryOutputOf, succeededOutputPaths } from "./canvas-helpers";

/** Copy/duplicate/delete and the output file actions for a canvas node. */
export function useCanvasNodeActions({
  document,
  activeSessionId,
  applyOps,
  setError,
  setSelectedIds,
}: {
  document: MediaCanvasDocument | null;
  activeSessionId: string;
  applyOps: (ops: readonly MediaCanvasOp[], record?: boolean) => MediaCanvasDocument | null;
  setError: (message: string | null) => void;
  setSelectedIds: Dispatch<SetStateAction<string[]>>;
}) {
  const clipboard = useRef<{ nodes: MediaCanvasNode[]; edges: MediaCanvasEdge[] }>({
    nodes: [],
    edges: [],
  });
  const pasteCount = useRef(0);
  const paramsClipboard = useRef<{ model?: MediaCanvasNode["model"]; params: MediaCanvasParams } | null>(null);
  const [hasParams, setHasParams] = useState(false);

  const duplicate = useCallback(
    (nodeIds: string | string[]) => {
      const ids = Array.isArray(nodeIds) ? nodeIds : [nodeIds];
      const now = new Date().toISOString();
      const sources = (document?.nodes ?? []).filter((entry) => ids.includes(entry.id));
      if (!sources.length) return;
      const idMap = new Map(sources.map((entry) => [entry.id, crypto.randomUUID()]));
      const copies = sources.map((entry) =>
        cloneCanvasNode(entry, idMap.get(entry.id) as string, now),
      );
      const edges = cloneCanvasEdges(document?.edges ?? [], idMap);
      const applied = applyOps([
        ...copies.map((node) => ({ type: "add_node" as const, node })),
        ...edges.map((edge) => ({ type: "add_edge" as const, edge })),
      ]);
      if (applied) setSelectedIds(copies.map((node) => node.id));
    },
    [applyOps, document, setSelectedIds],
  );

  const copy = useCallback(
    (nodeIds: string | string[]) => {
      const ids = Array.isArray(nodeIds) ? nodeIds : [nodeIds];
      const nodes = (document?.nodes ?? []).filter((entry) => ids.includes(entry.id));
      if (!nodes.length) return;
      const edges = (document?.edges ?? []).filter(
        (edge) => ids.includes(edge.from) && ids.includes(edge.to),
      );
      clipboard.current = { nodes, edges };
      pasteCount.current = 0;
    },
    [document],
  );

  const paste = useCallback(() => {
    if (!document || !clipboard.current.nodes.length) return;
    pasteCount.current += 1;
    const now = new Date().toISOString();
    const offset = 40 * pasteCount.current;
    const idMap = new Map(
      clipboard.current.nodes.map((node) => [node.id, crypto.randomUUID()]),
    );
    const copies = clipboard.current.nodes.map((node) =>
      cloneCanvasNode(node, idMap.get(node.id) as string, now, offset),
    );
    const edges = cloneCanvasEdges(clipboard.current.edges, idMap);
    const applied = applyOps([
      ...copies.map((node) => ({ type: "add_node" as const, node })),
      ...edges.map((edge) => ({ type: "add_edge" as const, edge })),
    ]);
    if (applied) setSelectedIds(copies.map((node) => node.id));
  }, [applyOps, document, setSelectedIds]);

  const remove = useCallback(
    (nodeIds: string | string[]) => {
      const ids = Array.isArray(nodeIds) ? nodeIds : [nodeIds];
      if (!ids.length) return;
      applyOps(ids.map((id) => ({ type: "remove_node", id })));
      setSelectedIds((current) => current.filter((id) => !ids.includes(id)));
    },
    [applyOps, setSelectedIds],
  );

  const derive = useCallback(
    (sourceId: string, type: "image" | "video") => {
      const source = document?.nodes.find((entry) => entry.id === sourceId);
      const derived = source
        ? deriveDraftFromImage(source, type, new Date().toISOString())
        : null;
      if (!derived) return;
      const applied = applyOps([
        { type: "add_node", node: derived.node },
        { type: "add_edge", edge: derived.edge },
      ]);
      if (applied) setSelectedIds([derived.node.id]);
    },
    [applyOps, document, setSelectedIds],
  );

  const applyTextPrompt = useCallback(
    (textId: string, targetId: string) => {
      const nodes = document?.nodes ?? [];
      const text = nodes.find((entry) => entry.id === textId);
      const target = nodes.find((entry) => entry.id === targetId);
      if (!text || text.type !== "text" || !text.prompt.trim()) return;
      if (!target || target.type === "text") return;
      applyOps([
        { type: "update_node", id: target.id, patch: { prompt: text.prompt } },
        {
          type: "move_node",
          id: text.id,
          x: target.x - text.width - 24,
          y: target.y,
        },
      ]);
    },
    [applyOps, document],
  );

  const align = useCallback(
    (ids: string[], mode: CanvasAlignMode) => {
      const ops = alignNodeOps(document?.nodes ?? [], ids, mode);
      if (ops.length) applyOps(ops);
    },
    [applyOps, document],
  );

  const setPrimary = useCallback(
    (nodeId: string, outputId: string) => {
      const node = document?.nodes.find((entry) => entry.id === nodeId);
      if (!node || !node.outputs.some((output) => output.id === outputId)) return;
      applyOps(
        [
          {
            type: "set_outputs",
            id: nodeId,
            outputs: node.outputs,
            status: node.status,
            primaryOutputId: outputId,
            ...(node.generationId ? { generationId: node.generationId } : {}),
            ...(node.error ? { error: node.error } : {}),
          },
        ],
        false,
      );
    },
    [applyOps, document],
  );

  const setEdgeRole = useCallback(
    (edgeId: string, role: MediaCanvasEdgeRole) => {
      applyOps([{ type: "set_edge_role", id: edgeId, role }]);
    },
    [applyOps],
  );

  const removeEdge = useCallback(
    (edgeId: string) => {
      applyOps([{ type: "remove_edge", id: edgeId }]);
    },
    [applyOps],
  );

  const copyParams = useCallback(
    (nodeId: string) => {
      const node = document?.nodes.find((entry) => entry.id === nodeId);
      if (!node || node.type === "text") return;
      paramsClipboard.current = { model: node.model ?? null, params: cloneCanvasParams(node.params) };
      setHasParams(true);
    },
    [document],
  );

  const pasteParams = useCallback(
    (nodeIds: string | string[]) => {
      const clip = paramsClipboard.current;
      if (!clip) return;
      const ids = Array.isArray(nodeIds) ? nodeIds : [nodeIds];
      const targets = (document?.nodes ?? []).filter(
        (node) => ids.includes(node.id) && node.type !== "text",
      );
      if (!targets.length) return;
      applyOps(
        targets.map((node) => ({
          type: "update_node" as const,
          id: node.id,
          patch: { model: clip.model ?? null, params: cloneCanvasParams(clip.params) },
        })),
      );
    },
    [applyOps, document],
  );

  const pathFor = (nodeId: string): string | undefined => {
    const node = document?.nodes.find((entry) => entry.id === nodeId);
    return node ? primaryOutputOf(node)?.path : undefined;
  };

  const savePrimary = useCallback(
    async (nodeId: string) => {
      const path = pathFor(nodeId);
      if (!path) return;
      try {
        const result = await api.workbenchSaveAs({ sessionId: activeSessionId, path });
        if (!result.ok && !result.cancelled) setError("MEDIA_SAVE_FAILED");
      } catch {
        setError("MEDIA_SAVE_FAILED");
      }
    },
    [activeSessionId, document, setError],
  );

  const exportOutputs = useCallback(
    async (nodeIds: string | string[]) => {
      const ids = Array.isArray(nodeIds) ? nodeIds : [nodeIds];
      const seen = new Set<string>();
      const items: { sessionId: string; path: string }[] = [];
      for (const node of document?.nodes ?? []) {
        if (!ids.includes(node.id)) continue;
        const fileName = node.title?.trim();
        for (const path of succeededOutputPaths(node)) {
          if (seen.has(path)) continue;
          seen.add(path);
          items.push({ sessionId: activeSessionId, path, ...(fileName ? { fileName } : {}) });
        }
      }
      if (!items.length) return;
      try {
        const result = await api.workbenchExportMany({ items });
        if (!result.ok && !result.cancelled) setError("MEDIA_SAVE_FAILED");
      } catch {
        setError("MEDIA_SAVE_FAILED");
      }
    },
    [activeSessionId, document, setError],
  );

  const openPrimary = useCallback(
    async (nodeId: string) => {
      const path = pathFor(nodeId);
      if (!path) return;
      try {
        const result = await api.workbenchOpen({ sessionId: activeSessionId, path });
        if (!result.ok) setError("MEDIA_OPEN_FAILED");
      } catch {
        setError("MEDIA_OPEN_FAILED");
      }
    },
    [activeSessionId, document, setError],
  );

  const revealPrimary = useCallback(
    async (nodeId: string) => {
      const path = pathFor(nodeId);
      if (!path) return;
      try {
        const result = await api.workbenchReveal({ sessionId: activeSessionId, path });
        if (!result.ok) setError("MEDIA_REVEAL_FAILED");
      } catch {
        setError("MEDIA_REVEAL_FAILED");
      }
    },
    [activeSessionId, document, setError],
  );

  return { duplicate, copy, paste, remove, derive, applyTextPrompt, align, setPrimary, setEdgeRole, removeEdge, hasParams, copyParams, pasteParams, savePrimary, exportOutputs, openPrimary, revealPrimary };
}
