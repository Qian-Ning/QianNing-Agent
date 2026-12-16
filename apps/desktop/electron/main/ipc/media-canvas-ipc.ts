import { IPC } from "@pi-desktop/shared";
import type { HostProcess } from "../host-process";
import type { IpcRegistrar } from "./types";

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
}: {
  registrar: IpcRegistrar;
  getHost: () => HostProcess | null;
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
}
