/**
 * The media canvas: a document model over generated images and videos.
 *
 * The canvas never owns media files. A node names the library entries it
 * produced, so the media library remains the one place that stores renders,
 * thumbnails and removal semantics. The document only records layout, prompts,
 * parameters and edges, which keeps it small enough to save and restore as one
 * JSON value.
 */
import { MAX_GENERATED_IMAGES } from "./image-generation.js";
import { MAX_GENERATED_VIDEOS, MAX_VIDEO_DURATION_SECONDS } from "./video-generation.js";
import type { MediaWorkbenchModelChoice } from "./media-workbench.js";

export const MEDIA_CANVAS_SCHEMA_VERSION = 1 as const;
export const MAX_MEDIA_CANVAS_NODES = 500;
export const MAX_MEDIA_CANVAS_EDGES = 1000;
export const MAX_MEDIA_CANVAS_OUTPUTS = 20;
export const MAX_MEDIA_CANVAS_REFERENCES = 4;
export const MEDIA_CANVAS_MIN_ZOOM = 0.05;
export const MEDIA_CANVAS_MAX_ZOOM = 5;

export const MEDIA_CANVAS_NODE_TYPES = ["image", "video"] as const;
export type MediaCanvasNodeType = (typeof MEDIA_CANVAS_NODE_TYPES)[number];

export const MEDIA_CANVAS_NODE_STATUSES = [
  "draft",
  "running",
  "succeeded",
  "partial",
  "failed",
  "cancelled",
] as const;
export type MediaCanvasNodeStatus = (typeof MEDIA_CANVAS_NODE_STATUSES)[number];

export const MEDIA_CANVAS_EDGE_ROLES = ["reference", "first-frame", "last-frame"] as const;
export type MediaCanvasEdgeRole = (typeof MEDIA_CANVAS_EDGE_ROLES)[number];

export type MediaCanvasViewport = { x: number; y: number; k: number };
export type MediaCanvasParams = {
  count?: number;
  size?: string;
  durationSeconds?: number;
  /** Multipart field names for video frames. The frame files come from edges. */
  frameFields?: { first?: string; last?: string };
};

export type MediaCanvasOutput = {
  id: string;
  libraryId?: string;
  status: "succeeded" | "failed" | "cancelled";
  path?: string;
  url?: string;
  thumbUrl?: string;
  mimeType?: string;
  errorCode?: string;
};

export type MediaCanvasNode = {
  id: string;
  type: MediaCanvasNodeType;
  x: number;
  y: number;
  width: number;
  height: number;
  title?: string;
  prompt: string;
  model?: MediaWorkbenchModelChoice | null;
  params: MediaCanvasParams;
  outputs: MediaCanvasOutput[];
  primaryOutputId?: string;
  status: MediaCanvasNodeStatus;
  generationId?: string;
  error?: { code: string; message?: string };
  createdAt: string;
  updatedAt: string;
};

export type MediaCanvasEdge = {
  id: string;
  from: string;
  to: string;
  role: MediaCanvasEdgeRole;
};

export type MediaCanvasDocument = {
  schemaVersion: typeof MEDIA_CANVAS_SCHEMA_VERSION;
  id: string;
  title: string;
  viewport: MediaCanvasViewport;
  nodes: MediaCanvasNode[];
  edges: MediaCanvasEdge[];
  createdAt: string;
  updatedAt: string;
  revision: number;
};

export type MediaCanvasSummary = {
  id: string;
  title: string;
  nodeCount: number;
  createdAt: string;
  updatedAt: string;
  revision: number;
};

export type MediaCanvasNodePatch = Partial<Pick<
  MediaCanvasNode,
  "title" | "prompt" | "model" | "params" | "status" | "generationId" | "error"
>>;

export type MediaCanvasOp =
  | { type: "add_node"; node: MediaCanvasNode }
  | { type: "remove_node"; id: string }
  | { type: "move_node"; id: string; x: number; y: number }
  | { type: "resize_node"; id: string; width: number; height: number }
  | { type: "update_node"; id: string; patch: MediaCanvasNodePatch }
  | { type: "set_outputs"; id: string; outputs: MediaCanvasOutput[]; primaryOutputId?: string; status: MediaCanvasNodeStatus; generationId?: string; error?: { code: string; message?: string } }
  | { type: "add_edge"; edge: MediaCanvasEdge }
  | { type: "remove_edge"; id: string }
  | { type: "set_edge_role"; id: string; role: MediaCanvasEdgeRole }
  | { type: "set_viewport"; viewport: MediaCanvasViewport }
  | { type: "set_title"; title: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isNonEmptyString(value: unknown): value is string {
  return isString(value) && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isModelChoice(value: unknown): value is MediaWorkbenchModelChoice {
  return isRecord(value) && isNonEmptyString(value.providerId) && isNonEmptyString(value.modelId);
}

function isNodeType(value: unknown): value is MediaCanvasNodeType {
  return value === "image" || value === "video";
}

function isNodeStatus(value: unknown): value is MediaCanvasNodeStatus {
  return (MEDIA_CANVAS_NODE_STATUSES as readonly unknown[]).includes(value);
}

function isEdgeRole(value: unknown): value is MediaCanvasEdgeRole {
  return (MEDIA_CANVAS_EDGE_ROLES as readonly unknown[]).includes(value);
}

function isViewport(value: unknown): value is MediaCanvasViewport {
  return (
    isRecord(value) &&
    isFiniteNumber(value.x) &&
    isFiniteNumber(value.y) &&
    isFiniteNumber(value.k) &&
    value.k >= MEDIA_CANVAS_MIN_ZOOM &&
    value.k <= MEDIA_CANVAS_MAX_ZOOM
  );
}

function isParams(value: unknown): value is MediaCanvasParams {
  if (!isRecord(value)) return false;
  if (value.count !== undefined && (!Number.isInteger(value.count) || (value.count as number) < 1)) return false;
  if (value.size !== undefined && !isString(value.size)) return false;
  if (value.durationSeconds !== undefined && (!isFiniteNumber(value.durationSeconds) || value.durationSeconds <= 0 || value.durationSeconds > MAX_VIDEO_DURATION_SECONDS)) return false;
  if (value.frameFields !== undefined) {
    if (!isRecord(value.frameFields)) return false;
    if (value.frameFields.first !== undefined && !isString(value.frameFields.first)) return false;
    if (value.frameFields.last !== undefined && !isString(value.frameFields.last)) return false;
  }
  return true;
}

function isOutput(value: unknown): value is MediaCanvasOutput {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.id)) return false;
  if (value.status !== "succeeded" && value.status !== "failed" && value.status !== "cancelled") return false;
  for (const field of ["libraryId", "path", "url", "thumbUrl", "mimeType", "errorCode"]) {
    if (value[field] !== undefined && !isString(value[field])) return false;
  }
  return value.status !== "succeeded" || isString(value.path) || isString(value.url);
}

function isNode(value: unknown): value is MediaCanvasNode {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.id) || !isNodeType(value.type)) return false;
  if (!isFiniteNumber(value.x) || !isFiniteNumber(value.y)) return false;
  if (!isFiniteNumber(value.width) || value.width <= 0 || !isFiniteNumber(value.height) || value.height <= 0) return false;
  if (value.title !== undefined && !isString(value.title)) return false;
  if (!isString(value.prompt)) return false;
  if (value.model !== undefined && value.model !== null && !isModelChoice(value.model)) return false;
  if (!isParams(value.params) || !Array.isArray(value.outputs) || value.outputs.length > MAX_MEDIA_CANVAS_OUTPUTS) return false;
  if (value.type === "video" && value.outputs.length > MAX_GENERATED_VIDEOS) return false;
  if (!value.outputs.every(isOutput) || new Set(value.outputs.map((output) => output.id)).size !== value.outputs.length) return false;
  if (value.primaryOutputId !== undefined && !value.outputs.some((output) => output.id === value.primaryOutputId)) return false;
  if (!isNodeStatus(value.status)) return false;
  if (value.generationId !== undefined && !isString(value.generationId)) return false;
  if (value.error !== undefined && (!isRecord(value.error) || !isNonEmptyString(value.error.code) || (value.error.message !== undefined && !isString(value.error.message)))) return false;
  if (!isString(value.createdAt) || !isString(value.updatedAt)) return false;
  const count = value.params.count;
  if (value.type === "image" && count !== undefined && count > MAX_GENERATED_IMAGES) return false;
  if (value.type === "video" && count !== undefined && count > MAX_GENERATED_VIDEOS) return false;
  return true;
}

function isEdge(value: unknown): value is MediaCanvasEdge {
  return isRecord(value) && isNonEmptyString(value.id) && isNonEmptyString(value.from) && isNonEmptyString(value.to) && isEdgeRole(value.role);
}

export function isMediaCanvasDocument(value: unknown): value is MediaCanvasDocument {
  if (!isRecord(value) || value.schemaVersion !== MEDIA_CANVAS_SCHEMA_VERSION) return false;
  if (!isNonEmptyString(value.id) || !isNonEmptyString(value.title) || !isViewport(value.viewport)) return false;
  if (!Array.isArray(value.nodes) || value.nodes.length > MAX_MEDIA_CANVAS_NODES) return false;
  if (!Array.isArray(value.edges) || value.edges.length > MAX_MEDIA_CANVAS_EDGES) return false;
  if (!value.nodes.every(isNode) || new Set(value.nodes.map((node) => node.id)).size !== value.nodes.length) return false;
  if (!value.edges.every(isEdge) || new Set(value.edges.map((edge) => edge.id)).size !== value.edges.length) return false;
  if (!isString(value.createdAt) || !isString(value.updatedAt)) return false;
  if (!Number.isInteger(value.revision) || (value.revision as number) < 0) return false;
  const candidate = value as unknown as MediaCanvasDocument;
  try {
    for (const edge of candidate.edges) validateEdge(candidate, edge, edge.id);
  } catch {
    return false;
  }
  return true;
}

export function assertMediaCanvasDocument(value: unknown): MediaCanvasDocument {
  if (!isMediaCanvasDocument(value)) throw new Error("MEDIA_CANVAS_INVALID");
  return value;
}

export function createMediaCanvasDocument(input: { id: string; title: string; now: string }): MediaCanvasDocument {
  if (!isNonEmptyString(input.id) || !isNonEmptyString(input.title)) throw new Error("MEDIA_CANVAS_INVALID");
  return {
    schemaVersion: MEDIA_CANVAS_SCHEMA_VERSION,
    id: input.id,
    title: input.title.trim(),
    viewport: { x: 0, y: 0, k: 1 },
    nodes: [],
    edges: [],
    createdAt: input.now,
    updatedAt: input.now,
    revision: 0,
  };
}

export function mediaCanvasSummary(document: MediaCanvasDocument): MediaCanvasSummary {
  return {
    id: document.id,
    title: document.title,
    nodeCount: document.nodes.length,
    createdAt: document.createdAt,
    updatedAt: document.updatedAt,
    revision: document.revision,
  };
}

function reaches(edges: readonly MediaCanvasEdge[], start: string, target: string, seen = new Set<string>()): boolean {
  if (start === target) return true;
  if (seen.has(start)) return false;
  seen.add(start);
  return edges.some((edge) => edge.from === start && reaches(edges, edge.to, target, seen));
}

function validateEdge(document: MediaCanvasDocument, edge: MediaCanvasEdge, ignoreId?: string): void {
  const nodes = new Map(document.nodes.map((node) => [node.id, node]));
  const from = nodes.get(edge.from);
  const to = nodes.get(edge.to);
  if (!from || !to || edge.from === edge.to) throw new Error("MEDIA_CANVAS_EDGE_INVALID");
  const edges = document.edges.filter((entry) => entry.id !== ignoreId);
  if (edges.some((entry) => entry.id === edge.id && entry.id !== ignoreId)) throw new Error("MEDIA_CANVAS_EDGE_EXISTS");
  if (edges.some((entry) => entry.from === edge.from && entry.to === edge.to && entry.role === edge.role)) throw new Error("MEDIA_CANVAS_EDGE_EXISTS");
  if (edge.role === "reference") {
    if (from.type !== "image" || to.type !== "image") throw new Error("MEDIA_CANVAS_EDGE_INVALID");
    const incoming = edges.filter((entry) => entry.to === edge.to && entry.role === "reference").length;
    if (incoming >= MAX_MEDIA_CANVAS_REFERENCES) throw new Error("MEDIA_CANVAS_REFERENCE_LIMIT");
  } else {
    if (from.type !== "image" || to.type !== "video") throw new Error("MEDIA_CANVAS_EDGE_INVALID");
    if (edges.some((entry) => entry.to === edge.to && entry.role === edge.role)) throw new Error("MEDIA_CANVAS_EDGE_EXISTS");
    if (edge.role === "last-frame" && !edges.some((entry) => entry.to === edge.to && entry.role === "first-frame")) throw new Error("MEDIA_CANVAS_FIRST_FRAME_REQUIRED");
  }
  if (reaches(edges, edge.to, edge.from)) throw new Error("MEDIA_CANVAS_CYCLE");
}

function validateOutputs(node: MediaCanvasNode, outputs: readonly MediaCanvasOutput[], primaryOutputId?: string): void {
  if (outputs.length > MAX_MEDIA_CANVAS_OUTPUTS || !outputs.every(isOutput)) throw new Error("MEDIA_CANVAS_OUTPUT_INVALID");
  if (new Set(outputs.map((output) => output.id)).size !== outputs.length) throw new Error("MEDIA_CANVAS_OUTPUT_INVALID");
  if (primaryOutputId !== undefined && !outputs.some((output) => output.id === primaryOutputId)) throw new Error("MEDIA_CANVAS_OUTPUT_INVALID");
  if (node.type === "image" && outputs.length > MAX_GENERATED_IMAGES) throw new Error("MEDIA_CANVAS_OUTPUT_INVALID");
  if (node.type === "video" && outputs.length > MAX_GENERATED_VIDEOS) throw new Error("MEDIA_CANVAS_OUTPUT_INVALID");
}

function applyOp(document: MediaCanvasDocument, op: MediaCanvasOp): void {
  const node = (id: string) => document.nodes.find((entry) => entry.id === id);
  switch (op.type) {
    case "add_node": {
      if (document.nodes.length >= MAX_MEDIA_CANVAS_NODES) throw new Error("MEDIA_CANVAS_NODE_LIMIT");
      if (!isNode(op.node) || node(op.node.id)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      document.nodes.push(op.node);
      break;
    }
    case "remove_node": {
      if (!node(op.id)) throw new Error("MEDIA_CANVAS_NODE_NOT_FOUND");
      document.nodes = document.nodes.filter((entry) => entry.id !== op.id);
      document.edges = document.edges.filter((edge) => edge.from !== op.id && edge.to !== op.id);
      break;
    }
    case "move_node": {
      const entry = node(op.id);
      if (!entry || !isFiniteNumber(op.x) || !isFiniteNumber(op.y)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      entry.x = op.x;
      entry.y = op.y;
      break;
    }
    case "resize_node": {
      const entry = node(op.id);
      if (!entry || !isFiniteNumber(op.width) || op.width <= 0 || !isFiniteNumber(op.height) || op.height <= 0) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      entry.width = op.width;
      entry.height = op.height;
      break;
    }
    case "update_node": {
      const entry = node(op.id);
      if (!entry) throw new Error("MEDIA_CANVAS_NODE_NOT_FOUND");
      const patch = op.patch;
      if (!isRecord(patch)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      if (patch.title !== undefined && !isString(patch.title)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      if (patch.prompt !== undefined && !isString(patch.prompt)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      if (patch.model !== undefined && patch.model !== null && !isModelChoice(patch.model)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      if (patch.params !== undefined && !isParams(patch.params)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      if (patch.status !== undefined && !isNodeStatus(patch.status)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      if (patch.generationId !== undefined && !isString(patch.generationId)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      if (patch.error !== undefined && (!isRecord(patch.error) || !isNonEmptyString(patch.error.code) || (patch.error.message !== undefined && !isString(patch.error.message)))) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      Object.assign(entry, patch);
      break;
    }
    case "set_outputs": {
      const entry = node(op.id);
      if (!entry || !isNodeStatus(op.status)) throw new Error("MEDIA_CANVAS_NODE_INVALID");
      validateOutputs(entry, op.outputs, op.primaryOutputId);
      entry.outputs = op.outputs;
      entry.status = op.status;
      if (op.primaryOutputId === undefined) delete entry.primaryOutputId;
      else entry.primaryOutputId = op.primaryOutputId;
      if (op.generationId === undefined) delete entry.generationId;
      else entry.generationId = op.generationId;
      if (op.error === undefined) delete entry.error;
      else entry.error = op.error;
      break;
    }
    case "add_edge": {
      if (document.edges.length >= MAX_MEDIA_CANVAS_EDGES) throw new Error("MEDIA_CANVAS_EDGE_LIMIT");
      if (!isEdge(op.edge)) throw new Error("MEDIA_CANVAS_EDGE_INVALID");
      validateEdge(document, op.edge);
      document.edges.push(op.edge);
      break;
    }
    case "remove_edge": {
      if (!document.edges.some((edge) => edge.id === op.id)) throw new Error("MEDIA_CANVAS_EDGE_NOT_FOUND");
      document.edges = document.edges.filter((edge) => edge.id !== op.id);
      break;
    }
    case "set_edge_role": {
      const edge = document.edges.find((entry) => entry.id === op.id);
      if (!edge || !isEdgeRole(op.role)) throw new Error("MEDIA_CANVAS_EDGE_INVALID");
      validateEdge(document, { ...edge, role: op.role }, op.id);
      edge.role = op.role;
      break;
    }
    case "set_viewport": {
      if (!isViewport(op.viewport)) throw new Error("MEDIA_CANVAS_VIEWPORT_INVALID");
      document.viewport = { ...op.viewport };
      break;
    }
    case "set_title": {
      if (!isNonEmptyString(op.title)) throw new Error("MEDIA_CANVAS_INVALID");
      document.title = op.title.trim();
      break;
    }
  }
}

export function applyMediaCanvasOps(document: MediaCanvasDocument, ops: readonly MediaCanvasOp[]): MediaCanvasDocument {
  assertMediaCanvasDocument(document);
  const next = structuredClone(document);
  for (const op of ops) applyOp(next, op);
  return assertMediaCanvasDocument(next);
}
