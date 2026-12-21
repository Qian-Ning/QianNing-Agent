import { readFile, stat, writeFile } from "node:fs/promises";
import { dialog, type BrowserWindow, type OpenDialogOptions, type SaveDialogOptions } from "electron";
import {
  IPC,
  isMediaCanvasDocument,
  MAX_MEDIA_CANVAS_FILE_BYTES,
  type MediaCanvasFileResult,
  type MediaCanvasImportResult,
} from "@pi-desktop/shared";
import type { HostProcess } from "../host-process";
import type { IpcRegistrar } from "./types";

function exportFileName(value: unknown): string {
  const raw = typeof value === "string" ? value : "";
  const safe = raw
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")
    .trim()
    .slice(0, 80);
  const base = safe || "canvas";
  return base.toLowerCase().endsWith(".json") ? base : `${base}.json`;
}

/**
 * The media canvas channels.
 *
 * Canvas documents live in host-core; the renderer never opens SQLite. The
 * handlers are thin pass-throughs so revision checks and validation stay in
 * one place on the host.
 */
export function registerMediaCanvasIpc({
  registrar,
  getHost,
  getMainWindow,
}: {
  registrar: IpcRegistrar;
  getHost: () => HostProcess | null;
  getMainWindow: () => BrowserWindow | null;
}): void {
  const { handle } = registrar;
  const call = async (method: string, input: Record<string, unknown> = {}) => {
    const host = getHost();
    if (!host) throw new Error("host unavailable");
    return host.call(method, input);
  };

  handle(IPC.invoke.mediaCanvasList, () => call("mediaCanvas.list"));

  handle(IPC.invoke.mediaCanvasCreate, async (input: { title?: string } = {}) =>
    call("mediaCanvas.create", { title: input.title }),
  );

  handle(IPC.invoke.mediaCanvasGet, async (input: { id?: string } = {}) =>
    call("mediaCanvas.get", { id: input.id }),
  );

  handle(
    IPC.invoke.mediaCanvasSave,
    async (input: { id?: string; baseRevision?: number; document?: unknown } = {}) =>
      call("mediaCanvas.save", {
        id: input.id,
        baseRevision: input.baseRevision,
        document: input.document,
      }),
  );

  handle(IPC.invoke.mediaCanvasRename, async (input: { id?: string; title?: string } = {}) =>
    call("mediaCanvas.rename", { id: input.id, title: input.title }),
  );

  handle(IPC.invoke.mediaCanvasDelete, async (input: { id?: string } = {}) =>
    call("mediaCanvas.delete", { id: input.id }),
  );

  handle(
    IPC.invoke.mediaCanvasExport,
    async (input: Record<string, unknown> = {}): Promise<MediaCanvasFileResult> => {
      const json = typeof input.json === "string" ? input.json : "";
      if (!json || Buffer.byteLength(json, "utf8") > MAX_MEDIA_CANVAS_FILE_BYTES) {
        return { ok: false };
      }
      const window = getMainWindow();
      const options: SaveDialogOptions = {
        defaultPath: exportFileName(input.fileName),
        filters: [{ name: "Canvas JSON", extensions: ["json"] }],
      };
      const picked = window
        ? await dialog.showSaveDialog(window, options)
        : await dialog.showSaveDialog(options);
      if (picked.canceled || !picked.filePath) return { ok: false, cancelled: true };
      try {
        await writeFile(picked.filePath, json, "utf8");
      } catch {
        return { ok: false };
      }
      return { ok: true, path: picked.filePath };
    },
  );

  handle(IPC.invoke.mediaCanvasImport, async (): Promise<MediaCanvasImportResult> => {
    const window = getMainWindow();
    const options: OpenDialogOptions = {
      properties: ["openFile"],
      filters: [{ name: "Canvas JSON", extensions: ["json"] }],
    };
    const picked = window
      ? await dialog.showOpenDialog(window, options)
      : await dialog.showOpenDialog(options);
    const file = picked.filePaths[0];
    if (picked.canceled || !file) return { ok: false, cancelled: true };
    try {
      const info = await stat(file);
      if (!info.isFile() || info.size > MAX_MEDIA_CANVAS_FILE_BYTES) return { ok: false };
      const document: unknown = JSON.parse(await readFile(file, "utf8"));
      if (!isMediaCanvasDocument(document)) return { ok: false };
      return { ok: true, path: file, document };
    } catch {
      return { ok: false };
    }
  });
}
