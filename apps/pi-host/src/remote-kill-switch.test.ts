import { mkdtempSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it, vi } from "vitest";

import {
  createRemoteKillSwitch,
  remoteControlDisabledPath,
} from "./remote-kill-switch.js";

describe("remote kill switch", () => {
  it("cancels queued turns and drops connections when the sentinel appears", async () => {
    const dataDir = mkdtempSync(join(tmpdir(), "pi-host-kill-switch-"));
    const path = remoteControlDisabledPath(dataDir);
    const cancelQueuedTurns = vi.fn(async () => 2);
    const closeAllConnections = vi.fn();
    const log = vi.fn();
    const killSwitch = createRemoteKillSwitch({
      dataDir,
      agentHost: { cancelQueuedTurns },
      server: { closeAllConnections },
      log,
      pollMs: 10,
    });

    try {
      expect(killSwitch.disabled()).toBe(false);
      writeFileSync(path, "disabled\n");
      await vi.waitFor(() => expect(closeAllConnections).toHaveBeenCalledWith(1013, "REMOTE_DISABLED"));
      expect(cancelQueuedTurns).toHaveBeenCalledWith({
        subject: "host-operator",
        roles: ["owner"],
      });
      expect(killSwitch.disabled()).toBe(true);

      unlinkSync(path);
      await vi.waitFor(() => expect(killSwitch.disabled()).toBe(false));
    } finally {
      killSwitch.stop();
      rmSync(dataDir, { recursive: true, force: true });
    }
  });
});
