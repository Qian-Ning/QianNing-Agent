import {
  isMediaCanvasDocument,
  mediaCanvasSummary,
  type MediaCanvasDocument,
  type MediaCanvasSummary,
} from "@pi-desktop/shared";
import { api } from "../../lib/api";
import { duplicateCanvasDocument, recoverInterruptedNodes } from "./canvas-helpers";

/** Copy one saved canvas into a new project, cleaning up the empty target on failure. */
export async function duplicateCanvasProject(
  id: string,
  title: string,
): Promise<MediaCanvasSummary> {
  const source = await api.getMediaCanvas(id);
  if (!source.canvas || !isMediaCanvasDocument(source.canvas)) {
    throw new Error("MEDIA_CANVAS_INVALID");
  }
  const created = await api.createMediaCanvas(title);
  try {
    const copy = duplicateCanvasDocument(source.canvas, created.canvas);
    const saved = await api.saveMediaCanvas({
      id: created.canvas.id,
      baseRevision: created.canvas.revision,
      document: copy,
    });
    return mediaCanvasSummary(saved.canvas);
  } catch (caught) {
    try {
      await api.deleteMediaCanvas(created.canvas.id);
    } catch {
      /* keep the original error */
    }
    throw caught;
  }
}

/** Import a validated external canvas document as a new project. */
export async function importCanvasProject(
  source: unknown,
): Promise<{ summary: MediaCanvasSummary; canvas: MediaCanvasDocument }> {
  if (!isMediaCanvasDocument(source)) throw new Error("MEDIA_CANVAS_INVALID");
  const created = await api.createMediaCanvas(source.title);
  try {
    const rehomed = duplicateCanvasDocument(source, created.canvas);
    const recovered = recoverInterruptedNodes(rehomed) ?? rehomed;
    const saved = await api.saveMediaCanvas({
      id: created.canvas.id,
      baseRevision: created.canvas.revision,
      document: recovered,
    });
    return { summary: mediaCanvasSummary(saved.canvas), canvas: saved.canvas };
  } catch (caught) {
    try {
      await api.deleteMediaCanvas(created.canvas.id);
    } catch {
      /* keep the original error */
    }
    throw caught;
  }
}
