import { app, BrowserWindow, crashReporter, Menu, safeStorage } from "electron";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createScheduledRunner } from "../runtime/scheduled-runner";
import { registerScheduledRunnerQuit } from "./confirmed-quit";
import {
  APP_NAME,
  APP_VERSION,
  ErrorCodes,
  IPC,
  type AppMenuCommand,
  type CloseBehavior,
  type KeybindingOverrides,
  type NativeMenuAction,
} from "@pi-desktop/shared";
import { installApplicationMenu } from "../application-menu";
import {
  installPluginAssetProtocol,
  registerPluginAssetScheme,
} from "../plugin-asset-protocol";
import {
  installSkinAssetProtocol,
  registerSkinAssetScheme,
} from "../skin-asset-protocol";
import { flushPrivilegedSchemes } from "../protocol-schemes";
import {
  installWallpaperProtocol,
  registerWallpaperScheme,
  wallpaperRoots,
} from "../wallpaper-protocol";
import { registerStoredWallpapers } from "../wallpaper-store";
import {
  installMediaAssetProtocol,
  registerMediaAssetScheme,
} from "../media-asset-protocol";
import {
  installInlineVizProtocol,
  registerInlineVizScheme,
} from "../inline-viz-protocol";
import { applyNetworkProxyFromAppSettings } from "../network-proxy";
import {
  createHostSettingsSurface,
  createMessagingOutboundRelay,
  type MessagingOutboundRelay,
} from "@pi-desktop/host-runtime";
import {
  createMessagingInboundSupervisor,
  setMessagingInboundSupervisor,
} from "../messaging-inbound-lifecycle";
import { readCloseBehavior } from "../window-preferences";
import { createAgentHostBridge, type AgentHostBridge } from "../agent-host-bridge";
import { createRemoteListener, type RemoteListener } from "@pi-desktop/host-runtime";

import { serveClientShell } from "../remote/app-shell";
import { messagingGateway } from "../messaging-gateway";
import { createBackendRouter, type BackendRouter } from "../remote/backend-router";
import { createRemoteHostsBoot, setActiveRemoteHostsBoot } from "./remote-hosts";
import {
  createMcpControlController,
  McpControlServer,
  mcpControlRendererEvent,
  type McpControlController,
  type McpControlInvokeInput,
} from "../mcp-control";
import type { ModelsDevCatalog } from "../models-dev-catalog";
import type { AppUpdaterController } from "../updater";
import type { HostProcess } from "../host-process";
import type { Logger } from "../logger";
import type { PluginRuntime } from "../plugin-runtime";
import { runSessionListProbe } from "../session-list-probe";
import {
  ensureCrashDumpsDirectory,
  reportPreviousCrashDumps,
} from "../crash-report";

type IpcInvoker = (
  channel: string,
  args?: readonly unknown[],
) => Promise<unknown>;

/**
 * The remote-host modules pass their log `data` as a structured object (e.g.
 * `{hostKey, error}`); a bare `String(data)` prints `[object Object]` and
 * loses the context. Errors keep their `String(error)` shape ("Error: ..."),
 * plain strings pass through, everything else JSON-stringifies.
 */
function formatRemoteLogData(data: unknown): string | undefined {
  if (data === undefined) return undefined;
  if (typeof data === "string") return data;
  if (data instanceof Error) return String(data);
  try {
    return JSON.stringify(data);
  } catch {
    return String(data);
  }
}

export type StartupState = {
  applicationBooted: boolean;
  closeBehavior: CloseBehavior;
  agentHostBridge: AgentHostBridge | null;
  /** Constructed at boot, listening only after the user enables remote access. */
  remoteListener: RemoteListener | null;
  backendRouter: BackendRouter | null;
  desktopControl: McpControlController | null;
  mcpControl: McpControlServer | null;
  /**
   * The outbound messaging relay this boot subscribed, with the release that
   * stops it. Shutdown releases it, bounded, before host-core is disposed. It is
   * config-gated on each channel's own settings record: with none configured
   * nothing is subscribed, so no behaviour changes.
   *
   * The inbound loops are not held here. They are owned by
   * `MessagingInboundSupervisor` (`../messaging-inbound-lifecycle`), which is
   * also the thing a settings write reaches — one owner, so shutdown and a
   * channel being turned off cannot disagree about which loops exist.
   */
  messagingOutbound: MessagingOutboundRelay | null;
};

export type StartupDependencies = {
  hasSingleInstanceLock: boolean;
  state: StartupState;
  dataDir: string;
  logger: Logger;
  updater: AppUpdaterController;
  modelsDevCatalog: ModelsDevCatalog;
  plugins: PluginRuntime;
  /**
   * Shared busy check from `runtime/session-coordination.ts`. The queue must
   * stay held while a turn's announcement is still running, so this cannot be
   * be derived from the startup state alone.
   */
  isSessionBusy: (sessionId: string) => boolean;
  getHost: () => HostProcess | null;
  getMainWindow: () => BrowserWindow | null;
  sendToRenderer: (channel: string, payload: unknown) => void;
  applyDevelopmentBranding: () => void;
  createTray: () => void;
  dispatchApplicationMenuCommand: (command: AppMenuCommand) => void;
  dispatchNativeMenuAction: (action: NativeMenuAction) => void;
  prewarmPluginLauncher: () => void;
  registerIpc: () => IpcInvoker;
  bootBackends: () => Promise<void>;
  planUiProbe: { install: () => void };
  applyApplicationMenuSettings: (settings?: {
    language?: unknown;
    theme?: unknown;
    keybindings?: unknown;
    developerMode?: unknown;
  } | null) => void;
  applyDeveloperMode: (settings?: { developerMode?: unknown } | null) => void;
  applyPreventScreenSleep: (settings?: { preventScreenSleep?: unknown } | null) => void;
  applyKeepAwakeWhileRunning: (settings?: { keepAwakeWhileRunning?: unknown } | null) => void;
  applyPluginLauncherShortcut: (keybindings?: KeybindingOverrides) => void;
  applyToggleWindowShortcut: (keybindings?: KeybindingOverrides) => void;
  ensureWindow: () => Promise<boolean>;
  bootHostStatus: (bootError: unknown) => unknown;
  flushPendingApplicationMenuCommands: () => void;
  getSidecar?: () => unknown;
  invokeSessionCollaboration?: (input: McpControlInvokeInput) => Promise<unknown>;
  onSessionQueueChange?: () => void;
};

/**
 * Register the Electron-ready boot sequence. The sequence remains deliberately
 * ordered here, while its mutable process resources are supplied by the main
 * composition root through `StartupState` and dependency callbacks.
 */
export function registerApplicationStartup(deps: StartupDependencies): void {
  // Electron only accepts scheme privileges before the app is ready, and this
  // runs from the composition root, before the `whenReady` promise can settle.
  registerPluginAssetScheme();
  // Reserve the skin-center background scheme in the same pre-ready window.
  registerSkinAssetScheme();
  // Reserve the wallpaper-project scheme before app-ready for the same reason:
  // a live wallpaper is a directory tree, not a single confined asset.
  registerWallpaperScheme();
  // Reserve the media-library scheme in the same pre-ready window (ADR 0322): it
  // maps the library root into the renderer so a finished clip can play in place.
  registerMediaAssetScheme();
  // Reserve the session-visualization scheme in the same pre-ready window
  // (ADR 0328): it streams inline-visualization artifacts into the preview
  // iframe under the network-closed CSP.
  registerInlineVizScheme();
  // One declaration, not five: `registerSchemesAsPrivileged` replaces the whole
  // list on every call, so the five `register*Scheme()` calls above only queue
  // their entries. Flushing here is what actually privileges all of them.
  flushPrivilegedSchemes();
  // Crashpad ships with Electron, so the reporter needs no native dependency.
  // Dumps stay local (`uploadToServer: false`) under the installation data
  // directory so a `PI_DESKTOP_DATA_DIR` profile does not share them. Started
  // before `ready`, so no crash can happen ahead of the handler. A failure
  // here is a warning: it never blocks boot.
  try {
    app.setPath("crashDumps", ensureCrashDumpsDirectory(deps.dataDir));
    crashReporter.start({ uploadToServer: false, productName: APP_NAME });
  } catch (error) {
    deps.logger.app("diagnostics", "warn", "crash reporter failed to start", {
      event: "crashReporterStartFailed",
      data: String(error),
    });
  }


  void app.whenReady().then(async () => {
    const {
      hasSingleInstanceLock,
      state,
      dataDir,
      logger,
      updater,
      modelsDevCatalog,
      plugins,
      isSessionBusy,
      getHost,
      getMainWindow,
      sendToRenderer,
      applyDevelopmentBranding,
      createTray,
      dispatchApplicationMenuCommand,
      dispatchNativeMenuAction,
      prewarmPluginLauncher,
      registerIpc,
      bootBackends,
      planUiProbe,
      applyApplicationMenuSettings,
      applyDeveloperMode,
      applyPreventScreenSleep,
      applyKeepAwakeWhileRunning,
      applyPluginLauncherShortcut,
      applyToggleWindowShortcut,
      ensureWindow,
      bootHostStatus,
      flushPendingApplicationMenuCommands,
    } = deps;

    // A launch that lost the single-instance lock is already quitting. Never
    // create a window, a tray, or a child process on top of the running app.
    if (!hasSingleInstanceLock) return;
    applyDevelopmentBranding();

    // A Chromium-process crash from a previous run left a minidump, and nothing
    // else would ever mention it. Report one durable line per new dump set,
    // classified by process type, then advance the marker. Reporting is
    // diagnostics: a failure warns and is dropped rather than holding up the
    // first window.
    reportPreviousCrashDumps({
      dataDir,
      crashDumpsDirectory: app.getPath("crashDumps"),
      logger,
    });

    // Serve declared theme assets before the renderer can ask for one; the
    // scheme itself was reserved in `registerApplicationStartup`.
    installPluginAssetProtocol((pluginId, assetPath) =>
      plugins.resolveThemeAsset(pluginId, assetPath),
    );
    // Serve skin-center background media over its own confined scheme, reserved
    // alongside the plugin asset scheme in `registerApplicationStartup`.
    installSkinAssetProtocol(dataDir);
    // Serve wallpaper projects. Roots are registered by main-process code only;
    // the renderer can name a root id, never a filesystem path.
    // Every wallpaper project copied into this profile becomes a servable root,
    // so a skin saved last session still resolves after a restart.
    registerStoredWallpapers(dataDir, wallpaperRoots);
    installWallpaperProtocol(wallpaperRoots);
    // Serve the media library over its confined scheme so the workbench can play
    // a finished clip; reserved in `registerApplicationStartup` (ADR 0322).
    installMediaAssetProtocol(dataDir);
    // Serve session visualizations over their confined scheme so the preview
    // iframe streams an artifact without the srcDoc round trip; reserved in
    // `registerApplicationStartup` (ADR 0328).
    installInlineVizProtocol(dataDir);
    // Load the close-behavior preference before the first window exists: the
    // close handler reads `closeBehavior` synchronously, and a window created
    // while it still held the "ask" default would prompt a user who already
    // chose.
    const storedBehavior = readCloseBehavior(dataDir);
    if (storedBehavior) state.closeBehavior = storedBehavior;
    createTray();
    app.setAboutPanelOptions({
      applicationName: APP_NAME,
      applicationVersion: APP_VERSION,
      version: APP_VERSION,
    });
    installApplicationMenu({
      locale: app.getLocale(),
      dispatch: dispatchApplicationMenuCommand,
      dispatchNative: dispatchNativeMenuAction,
    });
    // Start the retained launcher as soon as Electron is ready. It can load in
    // parallel with host/plugin boot, so the first post-boot Option+Space does
    // not race the renderer allocation just because backend startup was slow.
    prewarmPluginLauncher();
    const invokeIpc = registerIpc();
    // The backend router is the single seam that forwards a renderer IPC call
    // to a paired remote host; with no remote session registered it returns
    // ROUTE_LOCAL and the local handler runs unchanged. Assigned before the
    // first window can issue IPC. Remote host connections register their
    // sessions here once paired (later stages).
    state.backendRouter = createBackendRouter({
      log: (level, message, data) =>
        logger.app("runtime", level, message, { data: formatRemoteLogData(data) }),
    });
    // Every paired remote `pi-host` opens against the router this boot just
    // created. An empty registry (default install with no user pairing) makes
    // this a full no-op — nothing connects, no backend registers, every
    // renderer call keeps hitting the local handler byte-for-byte.
    const remoteHostsBoot = createRemoteHostsBoot({
      dataDir,
      encryption: {
        // Electron's safeStorage exposes `isEncryptionAvailable`; the port
        // keeps the shorter `isAvailable` name so a Node-side test can drop
        // in a fake without pulling in the Electron type.
        isAvailable: () => safeStorage.isEncryptionAvailable(),
        encryptString: (plain) => safeStorage.encryptString(plain),
        decryptString: (buffer) => safeStorage.decryptString(buffer),
      },
      router: state.backendRouter,
      emit: sendToRenderer,
      clientInfo: { name: APP_NAME, version: APP_VERSION },
      log: (level, message, data) =>
        logger.app("runtime", level, message, { data: formatRemoteLogData(data) }),
    });
    setActiveRemoteHostsBoot(remoteHostsBoot);
    // Boot in the background: a slow or unreachable host must not delay the
    // first window. Failures for individual hosts are logged inside `open()`.
    void remoteHostsBoot.open().then((opened) => {
      if (opened > 0) {
        logger.app("runtime", "info", "remote hosts connected", { data: String(opened) });
      }
    });
    state.agentHostBridge = createAgentHostBridge({
      invoke: invokeIpc,
      channels: IPC.invoke,
      getHost,
      isSessionBusy,
      onQueueChange: (event) => {
        sendToRenderer(IPC.event.agentQueueChanged, event);
        deps.onSessionQueueChange?.();
      },
      log: (level, message, data) => logger.app("runtime", level, message, { data }),
    });
    // ADR 0333: the listener exists from boot so Settings can show the device
    // list, and it binds only when the user turns remote access on.
    const bridge = state.agentHostBridge;
    const certPath = join(deps.dataDir, "remote", "tls", "cert.pem");
    state.remoteListener = createRemoteListener({
      dataDir: deps.dataDir,
      // The desktop Host is the Agent Host that already exists here (ADR 0333
      // §2): RACP drives the same bridge the renderer uses, so sessions keep one
      // owner and the renderer keeps using IPC.
      agentHost: bridge.agentHost,
      serverVersion: app.getVersion(),
      getHost,
      // Remote compaction is not offered yet: the desktop compacts through the
      // renderer's IPC path, which a RACP client does not share, and returning
      // `accepted: false` is the truth rather than a no-op that looks like work.
      compact: async () => ({ accepted: false }),
      isBusy: isSessionBusy,
      // The shell is what a phone opens first; it carries no credential and no
      // session data, so the binding serves it before authentication.
      //
      // The certificate rides the same unauthenticated path because it is needed
      // before any credential can exist: a phone cannot reach this listener until
      // it trusts the certificate this listener presents.
      serveStatic: (pathname) => {
        if (pathname === "/cert" || pathname === "/cert.crt") {
          try {
            return {
              body: readFileSync(certPath, "utf8"),
              contentType: "application/x-x509-ca-cert",
              headers: {
                "content-disposition": 'attachment; filename="qianning-agent-ca.crt"',
              },
            };
          } catch {
            // No certificate yet: the listener has not minted one, and the page
            // simply has nothing to offer.
            return null;
          }
        }
        return serveClientShell(pathname);
      },
      log: (level, message, data) => logger.app("runtime", level, message, { data }),
    });
    // A socket is process state, so a restart closes it even though the phone
    // kept its pairing. Restore what the user had switched on, without blocking
    // the first window: the LAN bind may have to wait for Wi-Fi to associate.
    void state.remoteListener.resume();
    const control = createMcpControlController({
      invoke: invokeIpc,
      channels: IPC.invoke,
      invokeSessionCollaboration: deps.invokeSessionCollaboration,
      onOperationComplete: async (operation, result, args, source) => {
        const event = mcpControlRendererEvent(operation, result, args, source);
        if (event) sendToRenderer(IPC.event.sessionsChanged, event);
      },
    });
    state.desktopControl = control;
    plugins.setServices({ desktopControl: control });
    // Load the bundled model snapshot at startup without blocking the first
    // window. Startup neither fetches nor rewrites the catalog; the snapshot
    // is refreshed on demand from Settings (see models-dev-catalog / the
    // 13-model-catalog-and-selection spec).
    void modelsDevCatalog.ensureLoaded();
    let bootError: unknown = null;
    try {
      await bootBackends();
    } catch (error) {
      bootError = error;
      logger.app("runtime", "error", "backend boot failed", {
        code: ErrorCodes.HOST_UNAVAILABLE,
        data: String(error),
      });
    }
    if (!bootError) planUiProbe.install();
    const scheduledRunner = createScheduledRunner({
      getHost,
      execute: (id) => invokeIpc(IPC.invoke.scheduledExecute, [id, true]),
      report: (error) => logger.app("runtime", "warn", "scheduled task dispatch failed", { data: String(error) }),
    });
    scheduledRunner.start();
    registerScheduledRunnerQuit(scheduledRunner, logger);
    if (!bootError && state.agentHostBridge) {
      // Restore the persisted turn queue now that host-core answers. Restored
      // entries stay held until a controller attaches (D375).
      state.agentHostBridge.agentHost.start().catch((error) => {
        logger.app("runtime", "warn", "agent host queue restore failed", {
          data: String(error),
        });
      });
    }
    const host = getHost();
    if (host) {
      try {
        const stored = (await host.call("settings.get")) as {
          language?: unknown;
          theme?: unknown;
          keybindings?: unknown;
          developerMode?: unknown;
          preventScreenSleep?: unknown;
          keepAwakeWhileRunning?: unknown;
        } | null;
        applyApplicationMenuSettings(stored);
        applyDeveloperMode(stored);
        applyPreventScreenSleep(stored);
        applyKeepAwakeWhileRunning(stored);
        await applyNetworkProxyFromAppSettings(stored);
      } catch {
        // Keep the OS-locale menu until settings can be read again, while
        // retaining the historical default launcher fallback for this failure.
        applyPluginLauncherShortcut();
        applyPluginLauncherShortcut();
        applyToggleWindowShortcut();
      }
    } else {
      // If the backend never started, retain the default focused/global path.
      applyPluginLauncherShortcut();
      applyToggleWindowShortcut();
    }
    // The inbound messaging command loops: a linked chat's commands act on the
    // session bound to it, through the same Agent Host the RACP handlers call.
    // One supervisor owns every channel's loop and starts only the channels
    // whose record can start now — a channel with no record has no loop, which
    // is what keeps the panel's `启用` and `网关` answers from contradicting each
    // other. The same supervisor is what a settings write reconciles
    // (`ipc/settings-ipc.ts`), and shutdown stops every loop through it before
    // host-core is disposed.
    if (!bootError && host && state.agentHostBridge) {
      messagingGateway.markBooted();
      const supervisor = createMessagingInboundSupervisor({
        getHost,
        agentHost: state.agentHostBridge.agentHost,
        apiServerTurns: state.agentHostBridge.agentHost,
        webhookTurns: state.agentHostBridge.agentHost,
        log: (level, message, data) => logger.app("runtime", level, message, { data }),
      });
      setMessagingInboundSupervisor(supervisor);
      // Start only what the saved records say can start. A loop that a record
      // cannot justify is not started at all, rather than started and then
      // blamed on the panel.
      await supervisor.reconcileAll();
      // Yuanbao's loop runs in host-core rather than in this supervisor: its
      // protocol is protobuf over a socket and is implemented once, next to the
      // sending side (ADR yuanbao-inbound-in-host-core). Its messages therefore
      // arrive as a notification, and this is the consumer half of that seam —
      // one turn per message, in the session the record names.
      const agentHost = state.agentHostBridge.agentHost;
      const seenYuanbao = new Set<string>();
      host.onNotification((method, params) => {
        if (method !== "messaging.inbound") return;
        const message = params as { sessionId?: unknown; text?: unknown; id?: unknown };
        if (typeof message.sessionId !== "string" || message.sessionId === "") return;
        if (typeof message.text !== "string" || message.text.trim() === "") return;
        const id = typeof message.id === "string" ? message.id : "";
        if (id !== "") {
          // The relay redelivers after a reconnect. One turn per message id.
          if (seenYuanbao.has(id)) return;
          seenYuanbao.add(id);
          if (seenYuanbao.size > 500) {
            const oldest = seenYuanbao.values().next().value;
            if (oldest !== undefined) seenYuanbao.delete(oldest);
          }
        }
        void agentHost
          .startTurn(
            { subject: "yuanbao", roles: ["owner"] },
            {
              sessionId: message.sessionId,
              admission: "queue",
              input: { text: message.text },
              context: { requestId: id === "" ? `yuanbao:${Date.now()}` : `yuanbao:${id}` },
            },
          )
          .catch((error: unknown) => {
            logger.app("runtime", "warn", "yuanbao inbound turn failed", {
              data: { error: String(error) },
            });
          });
      });
    }
    // The outbound messaging relay (ADR 0205 D375 item 9, rollout R3), beside
    // the inbound loops: the Host-side redactor subscribed on the
    // host-scope surface, so redacted summaries of terminal turn outcomes and
    // host-owned requests reach the durable delivery ledger. Config-gated on
    // each channel's own settings record — with none configured nothing is
    // subscribed and no delivery is issued, so the default behaviour with
    // nothing configured is unchanged. Shutdown owns its release.
    if (!bootError && host && state.agentHostBridge) {
      state.messagingOutbound = createMessagingOutboundRelay({
        agentHost: state.agentHostBridge.agentHost,
        settings: createHostSettingsSurface(getHost),
        getHost,
        log: (level, message, data) => logger.app("runtime", level, message, { data }),
      });
    }
    await ensureWindow();
    if (process.env.PI_DESKTOP_MCP_CONTROL === "1") {
      try {
        state.mcpControl = new McpControlServer({
          dataDir,
          invoke: invokeIpc,
          channels: IPC.invoke,
          version: APP_VERSION,
          port: process.env.PI_DESKTOP_MCP_PORT
            ? Number(process.env.PI_DESKTOP_MCP_PORT)
            : undefined,
          controller: state.desktopControl ?? undefined,
          log: (level, message, data) => logger.app("runtime", level, message, { data }),
        });
        await state.mcpControl.start();
      } catch (error) {
        logger.app("runtime", "warn", "MCP control server failed to start", {
          data: String(error),
        });
        state.mcpControl = null;
      }
    }
    // GitHub discovery is delayed and time-bounded. Never start it before the
    // first window exists: a hung feed used to sit in "checking" for ~60s and
    // compete with boot for the net stack.
    // Adopt legacy NSIS baselines before the delayed feed check can start. The
    // filesystem work runs after the first window exists and never blocks boot.
    void updater
      .reclaimRelocatedUpdateCache()
      .finally(() => updater.startAutoCheck());
    // createWindow awaits the initial load (loadFile resolves on
    // did-finish-load), so the page is up; give React a beat to mount its
    // event subscriptions before pushing the boot outcome.
    setTimeout(() => {
      sendToRenderer(IPC.event.hostStatus, bootHostStatus(bootError));
      state.applicationBooted = true;
      flushPendingApplicationMenuCommands();
    }, 300);

    // Headless boot probe for automated e2e (scripts/e2e-electron-boot.mjs):
    // verifies the preload bridge, IPC round-trips, and Ctrl+R guard, then quits.
    if (process.env.PI_DESKTOP_BOOT_PROBE === "1") {
      setTimeout(() => {
        void (async () => {
          try {
            const window = getMainWindow();
            const probe = await window!.webContents.executeJavaScript(
              `(async () => {
               const api = window.piDesktop;
               if (!api || typeof api.invoke !== "function") {
                 return { ok: false, reason: "preload api missing" };
               }
               const version = await api.invoke(api.channels.invoke.appGetVersion);
               const windowState =
                 api.platform === "darwin"
                   ? null
                   : await api.invoke(api.channels.invoke.windowControl, {
                       action: "getState",
                     });
               // Project removal channel: a path that cannot have a durable row
               // still has to survive preload -> main -> host-core and come back
               // as the documented idempotent no-op.
               const projectRemove = await api.invoke(
                 api.channels.invoke.projectRemove,
                 { path: "pi-desktop-boot-probe-unknown-project" },
               );
               return {
                 ok: version?.ok === true,
                 version: version?.data?.version,
                 hostProtocol: version?.data?.hostProtocolVersion,
                 platform: api.platform,
                 maximized: windowState?.data?.maximized ?? null,
                 projectRemove: {
                   ok: projectRemove?.ok === true,
                   removed: projectRemove?.data?.removed ?? null,
                   sessionsRemoved: projectRemove?.data?.sessionsRemoved ?? null,
                 },
               };
             })()`,
            );
            let ctrlRPrevented = false;
            const observeCtrlR = (
              event: Electron.Event,
              input: Electron.Input,
            ) => {
              if (
                input.type === "keyDown" &&
                input.code === "KeyR" &&
                input.control &&
                !input.meta &&
                !input.alt &&
                !input.shift
              ) {
                ctrlRPrevented = event.defaultPrevented;
              }
            };
            window!.webContents.on("before-input-event", observeCtrlR);
            try {
              window!.webContents.sendInputEvent({
                type: "keyDown",
                keyCode: "R",
                modifiers: ["control"],
              });
              window!.webContents.sendInputEvent({
                type: "keyUp",
                keyCode: "R",
                modifiers: ["control"],
              });
              await new Promise((resolve) => setTimeout(resolve, 100));
            } finally {
              window!.webContents.removeListener(
                "before-input-event",
                observeCtrlR,
              );
            }
            probe.ctrlRBlocked = ctrlRPrevented;
            probe.appName = app.getName();
            probe.menuCount = Menu.getApplicationMenu()?.items.length ?? 0;
            if (!host || !window) throw new Error("session-list probe requires a healthy desktop");
            probe.sessionList = await runSessionListProbe({
              dataDir,
              host,
              window,
              catalog: modelsDevCatalog,
            });
            console.log("BOOT_PROBE", JSON.stringify(probe));
          } catch (error) {
            console.log(
              "BOOT_PROBE",
              JSON.stringify({ ok: false, reason: String(error) }),
            );
          } finally {
            app.quit();
          }
        })();
      }, 800);
    }
    // Supervision probe (scripts/e2e-supervision.mjs): SIGKILL our own
    // host-core child, then assert the supervisor brings a fresh one back
    // that answers RPCs. Deterministic crash-recovery e2e without pid hunts.
    if (process.env.PI_DESKTOP_SUPERVISION_PROBE === "1") {
      const initialHost = getHost();
      setTimeout(() => {
        logger.app("runtime", "info", "supervision probe: killing host-core");
        (initialHost as any)?.child?.kill("SIGKILL");
      }, 1500);
      const startedAt = Date.now();
      const poll = setInterval(() => {
        void (async () => {
          if (Date.now() - startedAt > 30_000) {
            clearInterval(poll);
            console.log(
              "SUPERVISION_PROBE",
              JSON.stringify({ ok: false, reason: "timeout" }),
            );
            app.quit();
            return;
          }
          const currentHost = getHost();
          if (!currentHost || currentHost === initialHost) return;
          try {
            const health = await currentHost.call<{ ok: boolean }>("app.health");
            clearInterval(poll);
            console.log(
              "SUPERVISION_PROBE",
              JSON.stringify({ ok: health.ok === true, restarted: true }),
            );
            app.quit();
          } catch {
            // restart still settling; keep polling
          }
        })();
      }, 500);
    }
  });
}
