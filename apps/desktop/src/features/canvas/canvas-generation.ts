/**
 * Canvas generation planning.
 *
 * A canvas node carries the prompt, model and parameters; its outgoing edges
 * carry the reference images and video frames. This module turns that graph
 * into the same `MediaWorkbenchRequest` the workbench and Agent tools use, so
 * the canvas has no second generation path.
 */
import {
  detectGenerationCapability,
  type ImageGenerationInput,
  type MediaCanvasDocument,
  type MediaCanvasNode,
  type MediaWorkbenchRequest,
  type ProviderPublic,
  type VideoGenerationInput,
} from "@pi-desktop/shared";
import { DEFAULT_VIDEO_DURATION, isLocalEndpoint } from "../workbench/presets";
import type { WorkbenchModelOption } from "../workbench/WorkbenchModelPicker";

export type CanvasGenerationPlan =
  | { request: MediaWorkbenchRequest; error?: undefined }
  | { error: string; request?: undefined };

function succeededPath(node: MediaCanvasNode | undefined): string | undefined {
  if (!node) return undefined;
  const primary =
    node.outputs.find((output) => output.id === node.primaryOutputId) ??
    node.outputs.find((output) => output.status === "succeeded") ??
    node.outputs[0];
  return primary?.status === "succeeded" ? primary.path : undefined;
}

export function buildCanvasGenerationRequest(
  document: MediaCanvasDocument,
  node: MediaCanvasNode,
  sessionId: string,
): CanvasGenerationPlan {
  if (node.type === "text") return { error: "MEDIA_CANVAS_NODE_INVALID" };
  return buildGenerationRequest(document, node as MediaCanvasNode & { type: "image" | "video" }, sessionId);
}

function buildGenerationRequest(
  document: MediaCanvasDocument,
  node: MediaCanvasNode & { type: "image" | "video" },
  sessionId: string,
): CanvasGenerationPlan {
  const prompt = node.prompt.trim();
  if (!prompt) return { error: "MEDIA_CANVAS_PROMPT_REQUIRED" };
  const nodes = new Map(document.nodes.map((entry) => [entry.id, entry]));
  const incoming = document.edges.filter((edge) => edge.to === node.id);
  const pathsFor = (role: string): string[] => {
    const paths: string[] = [];
    for (const edge of incoming) {
      if (edge.role !== role) continue;
      const path = succeededPath(nodes.get(edge.from));
      if (path) paths.push(path);
    }
    return paths;
  };

  const size = node.params.size?.trim();
  const count = node.params.count ?? 1;
  const model = node.model ?? undefined;
  const frames = node.params.frameFields;
  const framesPayload =
    node.type === "video" && frames && (frames.first?.trim() || frames.last?.trim())
      ? {
          ...(frames.first?.trim() ? { first: frames.first.trim() } : {}),
          ...(frames.last?.trim() ? { last: frames.last.trim() } : {}),
        }
      : undefined;

  let input: ImageGenerationInput | VideoGenerationInput;
  if (node.type === "image") {
    const references = pathsFor("reference");
    input = {
      items: [
        {
          prompt,
          count,
          ...(size ? { size } : {}),
          ...(references.length ? { images: references } : {}),
        },
      ],
    };
  } else {
    const firstFrames = pathsFor("first-frame");
    const lastFrames = pathsFor("last-frame");
    const firstFrame = firstFrames[0];
    const lastFrame = firstFrame ? lastFrames[0] : undefined;
    input = {
      items: [
        {
          prompt,
          count,
          durationSeconds: node.params.durationSeconds ?? DEFAULT_VIDEO_DURATION,
          ...(size ? { size } : {}),
          ...(firstFrame ? { image: firstFrame } : {}),
          ...(lastFrame ? { lastFrame } : {}),
        },
      ],
    };
  }

  return {
    request: {
      capability: node.type,
      sessionId,
      ...(model ? { model } : {}),
      ...(framesPayload ? { frames: framesPayload } : {}),
      input,
    },
  };
}

/** Render the configured generation models the node's capability can use. */
export function canvasModelOptions(
  providers: readonly ProviderPublic[],
  capability: "image" | "video",
  selected: MediaCanvasNode["model"],
): WorkbenchModelOption[] {
  const options: WorkbenchModelOption[] = [];
  for (const provider of providers) {
    if (!provider.enabled || provider.authKind === "oauth") continue;
    if (provider.authKind !== "none" && !provider.hasSecret) continue;
    for (const model of provider.models) {
      const declared = detectGenerationCapability(model.id);
      const candidate = Boolean(
        selected && selected.providerId === provider.id && selected.modelId === model.id,
      );
      const renders = isLocalEndpoint(provider.baseUrl) || candidate || declared[capability];
      if (!renders) continue;
      options.push({
        providerId: provider.id,
        modelId: model.id,
        providerName: provider.name,
        label: model.alias?.trim() || model.id,
        isDefault: false,
        isCandidate: candidate,
        local: isLocalEndpoint(provider.baseUrl),
      });
    }
  }
  return options.sort((left, right) => Number(right.isCandidate) - Number(left.isCandidate));
}
export type CanvasQueueJob = { nodeId: string; request: MediaWorkbenchRequest };

/** Build one workbench request per buildable selected node, in selection order. */
export function buildCanvasQueue(
  document: MediaCanvasDocument,
  nodeIds: readonly string[],
  sessionId: string,
): CanvasQueueJob[] {
  const byId = new Map(document.nodes.map((node) => [node.id, node]));
  const jobs: CanvasQueueJob[] = [];
  for (const id of nodeIds) {
    const node = byId.get(id);
    if (!node || node.type === "text") continue;
    const plan = buildCanvasGenerationRequest(document, node, sessionId);
    if (plan.request) jobs.push({ nodeId: node.id, request: plan.request });
  }
  return jobs;
}
