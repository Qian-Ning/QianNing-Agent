import { copyFile, mkdir, stat, writeFile } from "node:fs/promises";
import { basename, dirname } from "node:path";
import { dialog, shell, type BrowserWindow, type OpenDialogOptions } from "electron";
import {
  IPC,
  MEDIA_WORKBENCH_CAPABILITIES,
  VIDEO_FRAME_FIELD_PATTERN,
  type MediaWorkbenchBatchFileResult,
  type MediaWorkbenchCapability,
  type MediaWorkbenchFileResult,
  type MediaWorkbenchModelChoice,
  type MediaLibraryResult,
  type MediaWorkbenchRequest,
  type VideoFrameFields,
} from "@pi-desktop/shared";
import type { HostProcess } from "../host-process";
import { decodeThumbnailDataUrl, libraryRelativePath, mediaAssetUrlForFile } from "../media-asset";
import { writeRenderThumbnail } from "../media-thumbnail";
import { createMediaWorkbenchService, resolveGeneratedFile } from "../services/media-workbench-service";
import { exportMediaFiles, MAX_BATCH_EXPORT } from "../services/media-export";
import {
  clearLibrary,
  mediaLibraryDir,
  migrateScratchRenders,
  readMediaLibrary,
  removeLibraryEntries,
  thumbPathFor,
  type MediaLibraryEntry,
} from "../services/media-library";
import type { IpcRegistrar } from "./types";
import { registerMediaCanvasIpc } from "./media-canvas-ipc";

function recordOf(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** The model the user picked; malformed input falls back to the configured one. */
function choiceOf(value: unknown): MediaWorkbenchModelChoice | undefined {
  const record = recordOf(value);
  const providerId = typeof record?.providerId === "string" ? record.providerId.trim() : "";
  const modelId = typeof record?.modelId === "string" ? record.modelId.trim() : "";
  if (!providerId || !modelId || providerId.length > 128 || modelId.length > 256)
    return undefined;
  return { providerId, modelId };
}

/** Multipart names for a clip's frames; only well-formed names survive. */
function frameFieldsOf(value: unknown): VideoFrameFields | undefined {
  const record = recordOf(value);
  const pick = (raw: unknown) =>
    typeof raw === "string" && VIDEO_FRAME_FIELD_PATTERN.test(raw) ? raw : undefined;
  const first = pick(record?.first);
  const last = pick(record?.last);
  if (!first && !last) return undefined;
  return { ...(first ? { first } : {}), ...(last ? { last } : {}) };
}

function capabilityOf(value: unknown): MediaWorkbenchCapability {
  return MEDIA_WORKBENCH_CAPABILITIES.includes(value as MediaWorkbenchCapability)
    ? (value as MediaWorkbenchCapability)
    : "image";
}

/** Whether a derived file is actually on disk; a stat that fails is a no. */
async function isFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

/**
 * The media workbench channels.
 *
 * Unlike the Agent tools, the caller here is the user's own click, so there is
 * no approval round-trip: the request runs the same service the tool runs.
 * Progress is pushed to the window that started it, which is what a render that
 * takes minutes needs to show.
 */
export function registerWorkbenchIpc({
  registrar,
  getMainWindow,
  getHost,
  dataDir,
  allowFakeIp,
}: {
  registrar: IpcRegistrar;
  getMainWindow: () => BrowserWindow | null;
  getHost: () => HostProcess | null;
  dataDir: string;
  /** The same network policy the generation tools run under. */
  allowFakeIp?: () => boolean;
}): void {
  const service = createMediaWorkbenchService({
    dataDir,
    getHost,
    ...(allowFakeIp ? { allowFakeIp } : {}),
    emit: (event) => getMainWindow()?.webContents.send(IPC.event.workbenchProgress, event),
  });
  const { handle } = registrar;
  registerMediaCanvasIpc({ registrar, getHost, getMainWindow });

  // Attach the renderer-facing URL to every payload that names a library file,
  // plus the URL of the derived small copy a history row leads with when one lies
  // beside the render. The mapping lives here, in the one place that owns the
  // asset scheme (ADR 0322), and only ever produces a library-relative URL — an
  // absolute path never crosses the wire. A failed or cancelled item carries no
  // `path`, so it carries no URL either, and a copy that was never written leaves
  // the row on the full-size render exactly as before.
  const libraryRoot = mediaLibraryDir(dataDir);
  const withAssetUrls = async <T extends { path?: string }>(
    items: T[],
    capability: (item: T) => MediaWorkbenchCapability,
  ): Promise<T[]> =>
    Promise.all(
      items.map(async (item) => {
        const url = mediaAssetUrlForFile(libraryRoot, item.path);
        const copy = thumbPathFor(dataDir, capability(item), item.path);
        const thumbUrl =
          copy && (await isFile(copy)) ? mediaAssetUrlForFile(libraryRoot, copy) : undefined;
        return {
          ...item,
          ...(url ? { url } : {}),
          ...(thumbUrl ? { thumbUrl } : {}),
        };
      }),
    );

  handle(IPC.invoke.workbenchGenerate, async (input: Record<string, unknown> = {}) => {
    const capability = capabilityOf(input.capability);
    // A workbench render belongs to the app's library, not to a conversation, so
    // a session is optional here: the run is accepted with or without one.
    const sessionId = typeof input.sessionId === "string" ? input.sessionId : "";
    const model = choiceOf(input.model);
    const frames = frameFieldsOf(input.frames);
    const result = await service.generate({
      capability,
      sessionId,
      ...(model ? { model } : {}),
      ...(frames ? { frames } : {}),
      input: (input.input ?? {}) as MediaWorkbenchRequest["input"],
    });
    // Write the derived copies before answering, so the row that appears right
    // after this call already leads with the small picture. Best effort per file:
    // a copy that cannot be written is a bigger thumbnail, never a failed render.
    await Promise.all(
      result.results.map((item) =>
        item.status === "succeeded"
          ? writeRenderThumbnail(dataDir, capability, item.path).catch(() => undefined)
          : Promise.resolve(),
      ),
    );
    return { ...result, results: await withAssetUrls(result.results, () => capability) };
  });

  handle(IPC.invoke.workbenchCancel, async (input: Record<string, unknown> = {}) => ({
    cancelled: service.cancel(typeof input.generationId === "string" ? input.generationId : ""),
  }));

  /**
   * The file this app actually wrote, or nothing.
   *
   * Same containment rule as the generation path's output directory: the target
   * must resolve inside the media library, or inside the scratch root and the
   * named session's directory, so a renderer cannot point these channels at an
   * arbitrary file. A library render needs no session.
   */
  const resolveRender = async (input: Record<string, unknown>): Promise<string | null> => {
    const raw = typeof input.path === "string" ? input.path : "";
    if (!raw) return null;
    const sessionId = typeof input.sessionId === "string" ? input.sessionId : "";
    let scratchPath: string | undefined;
    const host = sessionId ? getHost() : null;
    if (host) {
      const result = await host
        .call<{ path: string }>("session.getScratchPath", { sessionId })
        .catch(() => null);
      if (result && typeof result.path === "string") scratchPath = result.path;
    }
    return resolveGeneratedFile({
      dataDir,
      ...(scratchPath ? { scratchPath } : {}),
      target: raw,
    });
  };

  handle(
    IPC.invoke.workbenchSaveAs,
    async (input: Record<string, unknown> = {}): Promise<MediaWorkbenchFileResult> => {
      const source = await resolveRender(input);
      if (!source) return { ok: false };
      const window = getMainWindow();
      const options = { defaultPath: basename(source) };
      const picked = window
        ? await dialog.showSaveDialog(window, options)
        : await dialog.showSaveDialog(options);
      if (picked.canceled || !picked.filePath) return { ok: false, cancelled: true };
      try {
        await copyFile(source, picked.filePath);
      } catch {
        return { ok: false };
      }
      return { ok: true, path: picked.filePath };
    },
  );

  handle(
    IPC.invoke.workbenchExportMany,
    async (input: Record<string, unknown> = {}): Promise<MediaWorkbenchBatchFileResult> => {
      const items = Array.isArray(input.items) ? input.items : [];
      if (!items.length || items.length > MAX_BATCH_EXPORT) {
        return { ok: false, exported: [], failed: 0 };
      }
      const sources: { source: string; name?: string }[] = [];
      const seen = new Set<string>();
      let failed = 0;
      for (const item of items) {
        const record = recordOf(item);
        const source = record ? await resolveRender(record) : null;
        if (!source) {
          failed += 1;
          continue;
        }
        if (seen.has(source)) continue;
        seen.add(source);
        const name = typeof record?.fileName === "string" ? record.fileName : undefined;
        sources.push(name ? { source, name } : { source });
      }
      if (!sources.length) return { ok: false, exported: [], failed };
      const window = getMainWindow();
      const options: OpenDialogOptions = { properties: ["openDirectory", "createDirectory"] };
      const picked = window
        ? await dialog.showOpenDialog(window, options)
        : await dialog.showOpenDialog(options);
      const directory = picked.filePaths?.[0];
      if (picked.canceled || !directory) {
        return { ok: false, cancelled: true, exported: [], failed };
      }
      try {
        const result = await exportMediaFiles(sources, directory);
        return {
          ok: result.failed === 0 && failed === 0,
          directory,
          exported: result.exported,
          failed: failed + result.failed,
        };
      } catch {
        return { ok: false, directory, exported: [], failed: failed + sources.length };
      }
    },
  );

  /**
   * Keep a poster frame the renderer decoded from a finished clip.
   *
   * A `<video>` element is the only clip decoder the app has, and it lives in the
   * renderer; the bytes arrive here because the library belongs to the main
   * process. The write is confined like every other library path — the render must
   * already be inside the library, and the copy lands in that capability's own
   * thumbs directory, where `media-asset://` serves it — and a frame that cannot
   * be kept never touches the render that produced it.
   */
  handle(
    IPC.invoke.workbenchSaveThumbnail,
    async (input: Record<string, unknown> = {}): Promise<MediaWorkbenchFileResult> => {
      const raw = typeof input.path === "string" ? input.path : "";
      const dataUrl = typeof input.dataUrl === "string" ? input.dataUrl : "";
      if (!raw || !dataUrl) return { ok: false };
      if (!libraryRelativePath(libraryRoot, raw)) return { ok: false };
      const capability = capabilityOf(input.capability);
      const bytes = decodeThumbnailDataUrl(dataUrl);
      const target = thumbPathFor(dataDir, capability, raw);
      if (!bytes || !target) return { ok: false };
      try {
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, bytes);
      } catch {
        return { ok: false };
      }
      return { ok: true, path: target };
    },
  );

  /**
   * What this app has rendered before.
   *
   * The index is read once per call and never watched. The one-time import of
   * renders left behind in session scratch runs on the first read, so a user who
   * never opens the workbench pays nothing for it.
   */
  let imported = false;
  handle(IPC.invoke.workbenchLibrary, async (): Promise<MediaLibraryResult> => {
    if (!imported) {
      imported = true;
      await migrateScratchRenders(dataDir).catch(() => undefined);
    }
    return {
      entries: await withAssetUrls(await readMediaLibrary(dataDir), (entry) => entry.capability),
    };
  });

  /**
   * Reclaim the files a removed entry owned.
   *
   * Only a succeeded run has a file, and trashing is best effort by design: a
   * file that is already gone, or an OS that refuses to recycle, must never block
   * the removal the user asked for. The derived small copy goes with the render
   * when the library actually has one — it is not an asset of its own, and leaving
   * it behind would quietly fill the library directory with orphans.
   */
  const trashEntryFile = async (entry: MediaLibraryEntry): Promise<void> => {
    if (entry.status !== "succeeded" || typeof entry.path !== "string") return;
    const copy = thumbPathFor(dataDir, entry.capability, entry.path);
    const targets = copy && (await isFile(copy)) ? [entry.path, copy] : [entry.path];
    await Promise.all(targets.map((target) => shell.trashItem(target).catch(() => undefined)));
  };

  /**
   * Forget the named entries, sending each file to the OS trash rather than
   * deleting it — a render cost money, so a mistaken removal must be recoverable
   * from the recycle bin.
   */
  handle(
    IPC.invoke.workbenchLibraryRemove,
    async (input: Record<string, unknown> = {}): Promise<MediaLibraryResult> => {
      const ids = Array.isArray(input.ids)
        ? input.ids.filter((id): id is string => typeof id === "string" && id.length > 0)
        : [];
      const removed = await removeLibraryEntries(dataDir, ids);
      await Promise.all(removed.map(trashEntryFile));
      return {
        entries: await withAssetUrls(await readMediaLibrary(dataDir), (entry) => entry.capability),
      };
    },
  );

  /** Forget the whole library, sending every render to the OS trash. */
  handle(
    IPC.invoke.workbenchLibraryClear,
    async (): Promise<MediaLibraryResult> => {
      const removed = await clearLibrary(dataDir);
      await Promise.all(removed.map(trashEntryFile));
      return { entries: [] };
    },
  );

  /** Open the library directory itself, creating it first if it is not there. */
  handle(
    IPC.invoke.workbenchLibraryReveal,
    async (): Promise<MediaWorkbenchFileResult> => {
      const dir = mediaLibraryDir(dataDir);
      await mkdir(dir, { recursive: true }).catch(() => undefined);
      const error = await shell.openPath(dir);
      return error ? { ok: false } : { ok: true, path: dir };
    },
  );

  handle(
    IPC.invoke.workbenchReveal,
    async (input: Record<string, unknown> = {}): Promise<MediaWorkbenchFileResult> => {
      const source = await resolveRender(input);
      if (!source) return { ok: false };
      shell.showItemInFolder(source);
      return { ok: true, path: source };
    },
  );

  handle(
    IPC.invoke.workbenchOpen,
    async (input: Record<string, unknown> = {}): Promise<MediaWorkbenchFileResult> => {
      const source = await resolveRender(input);
      if (!source) return { ok: false };
      const error = await shell.openPath(source);
      return error ? { ok: false } : { ok: true, path: source };
    },
  );
}
