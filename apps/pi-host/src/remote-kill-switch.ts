import { existsSync, unwatchFile, watchFile } from "node:fs";
import { join } from "node:path";

import type { AgentHost } from "@pi-desktop/agent-host";
import type { RacpServer } from "@pi-desktop/racp";

/** Presence of this file in the Host data directory disables remote control. */
export const REMOTE_CONTROL_DISABLED_FILE = "remote-control.disabled";

export function remoteControlDisabledPath(dataDir: string): string {
  return join(dataDir, REMOTE_CONTROL_DISABLED_FILE);
}

const OPERATOR = { subject: "host-operator", roles: ["owner" as const] };

export type RemoteKillSwitchOptions = {
  dataDir: string;
  agentHost: Pick<AgentHost, "cancelQueuedTurns">;
  server: Pick<RacpServer, "closeAllConnections">;
  log: (level: "info" | "warn" | "error", message: string, data?: Record<string, unknown>) => void;
  pollMs?: number;
};

export type RemoteKillSwitch = {
  /** True while the switch refuses new connections and queues stay canceled. */
  disabled(): boolean;
  stop(): void;
};

/**
 * Watch `remote-control.disabled` without restarting the Host. Creating the
 * file cancels queued turns and drops live remote connections; removing it
 * admits new connections again. Running turns are left alone.
 */
export function createRemoteKillSwitch(options: RemoteKillSwitchOptions): RemoteKillSwitch {
  const path = remoteControlDisabledPath(options.dataDir);
  let disabled = existsSync(path);

  const apply = async (initial = false) => {
    const next = existsSync(path);
    if (!initial && next === disabled) return;
    disabled = next;
    if (!disabled) {
      options.log("info", "remote control re-enabled");
      return;
    }
    options.log("warn", "remote control kill switch enabled");
    try {
      const canceledQueuedTurns = await options.agentHost.cancelQueuedTurns(OPERATOR);
      options.server.closeAllConnections(1013, "REMOTE_DISABLED");
      options.log("warn", "remote control disabled", { canceledQueuedTurns });
    } catch (error) {
      options.log("error", "remote control kill switch failed", { error: String(error) });
    }
  };

  if (disabled) void apply(true);
  watchFile(path, { interval: options.pollMs ?? 1_000 }, () => {
    void apply();
  });
  return {
    disabled: () => disabled,
    stop: () => unwatchFile(path),
  };
}
