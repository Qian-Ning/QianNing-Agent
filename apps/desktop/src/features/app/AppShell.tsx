import { type CSSProperties, lazy, type ReactNode, Suspense, useEffect } from "react";
import type { TFunction } from "i18next";
import { ChatSurface } from "../../components/ChatSurface";
import { ConversationTopbar } from "../../components/ConversationTopbar";
import { ExtensionPromptHost } from "../../components/ExtensionPromptDialog";
import { ClosePromptHost } from "../../components/ClosePromptDialog";
import {
  IconNewSession,
  IconPanel,
  IconPanelOpen,
} from "../../components/icons";
import { ProjectCreateDialog } from "../../components/ProjectCreateDialog";
import { SearchDialog } from "../../components/SearchDialog";
import { Sidebar } from "../../components/Sidebar";
import { DesktopPet } from "../../components/DesktopPet";
import { StartupRecovery } from "../../components/StartupRecovery";
import { ToastHost } from "../../components/Toast";
import { UpdateBanner } from "../../components/UpdateBanner";
import { cx, TooltipButton } from "../../components/ui";
import { WindowControls } from "../../components/WindowControls";
import { WorkPanel } from "../../components/workpanel/WorkPanel";
import { useCopyTex } from "../../hooks/use-copy-tex";
import { useAppStore } from "../../stores/app-store";
import type { AppState } from "../../stores/app-state";
import { api } from "../../lib/api";
import { PortalVisibilityProvider } from "../../lib/portal-visibility";
import { CollapsedTitlebarActions, RoutePending } from "./chrome";
import { useAppShellRuntime } from "./useAppShellRuntime";
import { useSkinRotation } from "../skins/useSkinRotation";

const SettingsPage = lazy(() =>
  import("../../pages/SettingsPage").then((module) => ({
    default: module.SettingsPage,
  })),
);
const WorkbenchPage = lazy(() =>
  import("../../pages/WorkbenchPage").then((module) => ({
    default: module.WorkbenchPage,
  })),
);
const CanvasPage = lazy(() =>
  import("../../pages/CanvasPage").then((module) => ({
    default: module.CanvasPage,
  })),
);
const ScheduledPage = lazy(() =>
  import("../../pages/ScheduledPage").then((module) => ({
    default: module.ScheduledPage,
  })),
);
const PluginsPage = lazy(() =>
  import("../../pages/PluginsPage").then((module) => ({
    default: module.PluginsPage,
  })),
);
const SkinCenterPage = lazy(() =>
  import("../../pages/SkinCenterPage").then((module) => ({
    default: module.SkinCenterPage,
  })),
);
const ConnectionsPage = lazy(() =>
  import("../../pages/ConnectionsPage").then((module) => ({
    default: module.ConnectionsPage,
  })),
);


type BackendDownBanner = {
  fatal: boolean;
  message?: string;
  schema?: { found: number; supported: number };
};

function backendBannerText(down: BackendDownBanner, t: TFunction): string {
  if (!down.fatal) return t("status.restarting");
  if (down.message === "GLIBC_UNSUPPORTED") return t("status.unsupportedGlibc");
  if (down.message === "WINDOWS_EXECUTABLE_BLOCKED") return t("status.windowsExecutableBlocked");
  if (down.message === "DB_SCHEMA_TOO_NEW") {
    return t("status.dbSchemaTooNew", {
      found: down.schema?.found ?? "?",
      supported: down.schema?.supported ?? "?",
    });
  }
  return t("status.fatal");
}

export function AppShell() {
  const {
    t,
    ready,
    page,
    activeSessionId,
    workPanelOpen,
    searchOpen,
    setSearchOpen,
    sidebarCollapsed,
    sidebarEntering,
    sidebarExiting,
    sidebarWidth,
    sidebarWidthMax,
    handleSidebarWidthChange,
    handleSidebarWidthCommit,
    handleSidebarResizeCollapse,
    toggleSidebar,
    reopenSidebar,
    autoCollapseSidebar,
    appShellRef,
    shellWidth,
    runMenuCommand,
    handleSidebarAnimationEnd,
    presentedWorkPanelOpen,
    workPanelExiting,
    workPanelExitGeneration,
    finishWorkPanelExit,
    togglePresentedWorkPanel,
    workPanelMaximized,
    toggleWorkPanelMaximize,
    backendDown,
    archMismatch,
    setArchMismatch,
    showSplash,
    splash,
    startupPhase,
    startupWaitedMs,
    retryStartup,
    startupRetrying,
    sidebarToggleShortcut,
    workPanelToggleTooltip,
  } = useAppShellRuntime();

  /**
   * Android's back gesture is the phone's "go back". Without a handler the
   * system reads it as "leave the app", which closed the window from inside a
   * conversation. Each level unwinds exactly one step, and only the empty home
   * screen lets the system take over.
   */
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.documentElement.dataset.surface !== "mobile") return;
    const back = () => {
      const store = useAppStore.getState();
      if (store.page === "settings") {
        // Settings is two screens on a phone: the directory, then a section.
        // Back unwinds one of them, never both.
        const settingsBack = (
          window as unknown as { __qianningSettingsBack?: () => boolean }
        ).__qianningSettingsBack;
        if (settingsBack && settingsBack()) return true;
        if (store.canNavBack()) {
          store.navBack();
          return true;
        }
        store.setPage("chat");
        return true;
      }
      /*
        Every other full-page surface (skins, connections, scheduled tasks, the
        workbench, the notification ledger) is a step away from the conversation.
        Unwinding through the navigation stack returns to the page the user came
        from; a page that was entered directly falls back to the conversation
        instead of letting the system close the app.
      */
      if (store.page !== "chat") {
        if (store.canNavBack()) store.navBack();
        else store.setPage("chat");
        return true;
      }
      if (!sidebarCollapsed) {
        toggleSidebar();
        return true;
      }
      if (store.activeSessionId) {
        useAppStore.setState({ activeSessionId: undefined });
        return true;
      }
      return false;
    };
    /*
      Two shells can install a back handler: this renderer and, on the phone, the
      host shell around it. Whichever mounts last used to win outright, so a page
      this renderer could unwind was dropped on the floor and the system closed
      the app. Keep a chain instead — each handler gets a turn, and the outermost
      responder wins only if nobody closer consumed the gesture.
    */
    const host = window as unknown as {
      __qianningBack?: () => boolean;
      __qianningSurfaceBack?: () => boolean;
      __qianningSurfaceBackPrev?: () => boolean;
    };
    host.__qianningSurfaceBack = back;
    const previous = host.__qianningBack;
    host.__qianningBack =
      previous && previous !== back
        ? () => back() || previous()
        : back;
    return () => {
      if (host.__qianningSurfaceBack === back) delete host.__qianningSurfaceBack;
      if (host.__qianningBack === previous) delete host.__qianningBack;
    };
  }, [sidebarCollapsed, toggleSidebar]);

  /**
   * Desktop-only routes have no phone backend, so their drawer entries are
   * hidden. The image workbench, the usage page and the notification ledger do
   * run on the phone and stay reachable. A page restored from a previous session could still be one of them;
   * land on the conversation instead of an empty shell.
   */
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.documentElement.dataset.surface !== "mobile") return;
    const desktopOnly = new Set(["plugins"]);
    if (desktopOnly.has(useAppStore.getState().page)) useAppStore.getState().setPage("chat");
  }, []);

  useCopyTex();
  useSkinRotation();
  const petEnabled = useAppStore((state) => state.settings?.petEnabled === true);

  // A boot that never reaches the shell gets a surface it can act on instead of
  // a window that only knows how to wait (issue #831). Rendered as a direct child
  // of the shell so it can layer above the splash and below the window controls.
  const startupRecovery =
    startupPhase === "starting" ? null : (
      <StartupRecovery
        phase={startupPhase}
        waitedMs={startupWaitedMs}
        onRetry={retryStartup}
        retrying={startupRetrying}
        down={backendDown}
      />
    );

  let shell: ReactNode = null;
  if (ready) {
    shell = (
      <>
        <PortalVisibilityProvider visible={page !== "settings"}>
          <div
            className="app-chat-shell"
            hidden={page === "settings"}
            inert={page === "settings" ? true : undefined}
          >
            {!sidebarCollapsed && !sidebarExiting ? (
              <button
                type="button"
                className="mobile-drawer-scrim"
                aria-label={t("nav.toggleSidebar")}
                onClick={toggleSidebar}
              />
            ) : null}
            {!sidebarCollapsed || sidebarExiting ? (
              <Sidebar
                className={cx(sidebarEntering && "is-entering", sidebarExiting && "is-exiting")}
                onAnimationEnd={handleSidebarAnimationEnd}
                onToggleSidebar={toggleSidebar}
                sidebarToggleShortcut={sidebarToggleShortcut}
                sidebarWidth={sidebarWidth}
                widthMax={sidebarWidthMax}
                onWidthChange={handleSidebarWidthChange}
                onWidthCommit={handleSidebarWidthCommit}
                onResizeCollapse={handleSidebarResizeCollapse}
              />
            ) : null}

            {workPanelMaximized && (
              /* MainChat is absent; the panel header owns dragging while this
                 pass-through row keeps the shell controls available. */
              <div
                className={cx(
                  "window-chrome-row",
                  !sidebarCollapsed && "sidebar-expanded",
                )}
              >
                {sidebarCollapsed && (
                  <CollapsedTitlebarActions
                    onToggleSidebar={toggleSidebar}
                    onNewTask={() => void runMenuCommand("newTask")}
                    sidebarToggleShortcut={sidebarToggleShortcut}
                  />
                )}
                {!sidebarCollapsed && (
                  <TooltipButton
                    type="button"
                    className="title-nav-btn"
                    tooltip={t("nav.newTask")}
                    ariaLabel={t("nav.newTask")}
                    data-nav="new-task"
                    onClick={() => void runMenuCommand("newTask")}
                  >
                    <IconNewSession size={15} />
                  </TooltipButton>
                )}
                <div className="window-chrome-drag" aria-hidden />
              </div>
            )}

            {!workPanelMaximized && (
              <section className="main-pane">
                {page === "chat" ? (
                  <ConversationTopbar
                    sidebarCollapsed={sidebarCollapsed}
                    workPanelOpen={presentedWorkPanelOpen}
                    onToggleSidebar={toggleSidebar}
                    onNewTask={() => void runMenuCommand("newTask")}
                    onOpenSearch={() => setSearchOpen(true)}
                  />
                ) : document.documentElement.dataset.surface === "mobile" ? null : (
                  /*
                   * The titlebar exists to drag the window and to reach the sidebar
                   * when it is collapsed. A phone has neither: every non-chat page
                   * brings its own header, and a floating strip of window controls
                   * over them only covers the content.
                   */
                  <div
                    className={cx(
                      "main-titlebar",
                      presentedWorkPanelOpen && "work-panel-open",
                    )}
                  >
                    {sidebarCollapsed && (
                      <div className="main-titlebar-left no-drag">
                        <CollapsedTitlebarActions
                          onToggleSidebar={reopenSidebar}
                          onNewTask={() => void runMenuCommand("newTask")}
                          sidebarToggleShortcut={sidebarToggleShortcut}
                        />
                      </div>
                    )}
                  </div>
                )}
                {page !== "settings" ? <UpdateBanner /> : null}

                {backendDown && (
                  <div
                    className={`backend-banner no-drag ${backendDown.fatal ? "fatal" : "warn"}`}
                    role="status"
                  >
                    <span className="backend-dot" aria-hidden />
                    <span>
                      {backendBannerText(backendDown, t)}
                    </span>
                    {backendDown.fatal && (
                      <button
                        type="button"
                        className="backend-action"
                        onClick={() => void api.openLogs()}
                      >
                        {t("status.openLogs")}
                      </button>
                    )}
                  </div>
                )}

                {archMismatch && (
                  <div className="backend-banner no-drag warn" role="status">
                    <span className="backend-dot" aria-hidden />
                    <span>
                      {t("status.archMismatch", {
                        buildArch: t(
                          `status.archNames.${archMismatch.platform}.${archMismatch.processArch}`,
                          { defaultValue: archMismatch.processArch },
                        ),
                        machineArch: t(
                          `status.archNames.${archMismatch.platform}.${archMismatch.machineArch}`,
                          { defaultValue: archMismatch.machineArch },
                        ),
                      })}
                    </span>
                    <button
                      type="button"
                      className="backend-action"
                      onClick={() => setArchMismatch(null)}
                    >
                      {t("status.dismissArchMismatch")}
                    </button>
                  </div>
                )}

                <AppRoute page={page} />
              </section>
            )}

            {(presentedWorkPanelOpen || workPanelExiting) && (
              <WorkPanel
                panelBlocked={searchOpen}
                exiting={workPanelExiting}
                onExitAnimationEnd={() =>
                  finishWorkPanelExit(workPanelExitGeneration.current)
                }
                containerWidth={shellWidth}
                sidebarWidth={sidebarWidth}
                sidebarCollapsed={sidebarCollapsed}
                sidebarExiting={sidebarExiting}
                onAutoCollapseSidebar={autoCollapseSidebar}
                maximized={workPanelMaximized}
                onToggleMaximize={toggleWorkPanelMaximize}
              />
            )}

            {/*
              The work panel belongs to a conversation. On a full-page surface
              (settings, skins, connections, scheduled tasks) there is no panel to
              open, and the button only competes with the page's own header
              action — most visibly on a phone, where it sits right above it.
            */}
            {page === "chat" ? (
              <TooltipButton
                type="button"
                className="app-work-panel-toggle no-drag"
                tooltip={workPanelToggleTooltip}
                ariaLabel={workPanelToggleTooltip}
                aria-pressed={workPanelOpen || presentedWorkPanelOpen}
                disabled={!activeSessionId && !presentedWorkPanelOpen && !workPanelExiting}
                onClick={togglePresentedWorkPanel}
              >
                <span className="app-work-panel-toggle-icon" aria-hidden>
                  <IconPanel size={15} />
                  <IconPanelOpen size={15} />
                </span>
              </TooltipButton>
            ) : null}

            {petEnabled && page === "chat" && !workPanelMaximized ? <DesktopPet /> : null}
          </div>
        </PortalVisibilityProvider>
        {page === "settings" ? (
          <Suspense fallback={<RoutePending />}>
            <SettingsPage />
          </Suspense>
        ) : null}
        <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
        <ToastHost />
        <ExtensionPromptHost />
        <ClosePromptHost />
        {page === "settings" ? <UpdateBanner /> : null}
      </>
    );
  }

  return (
    <div
      ref={appShellRef}
      className={cx(
        "app-shell",
        !ready && "app-shell-boot",
        page === "settings" && ready && "settings-mode",
        sidebarCollapsed && "sidebar-collapsed",
        workPanelMaximized && "work-panel-maximized",
        showSplash && "is-booting",
      )}
      style={{ "--ds-sidebar-width": `${sidebarWidth}px` } as CSSProperties}
    >
      <div className="app-scenic-backdrop" aria-hidden />

      {shell}
      {/* Outside pane stacking; skip splash so the band cannot cover boot chrome. */}
      {/* `showSplash` stays true for as long as the shell is not ready, so a
          bare `!showSplash` test would leave the recovery surface without any
          window controls — the only ones a frameless Windows/Linux window has.
          The controls therefore follow the boot surface that is actually up. */}
      {(ready && !showSplash) || startupPhase !== "starting" ? (
        <WindowControls />
      ) : null}
      <ProjectCreateDialog />
      {splash}
      {startupRecovery}
    </div>
  );
}

function AppRoute({ page }: { page: AppState["page"] }) {
  return (
    <Suspense fallback={<RoutePending />}>
      {page === "canvas" ? (
        <div className="route-surface route-page">
          <CanvasPage />
        </div>
      ) : page === "workbench" ? (
        <div className="route-surface route-page">
          <WorkbenchPage />
        </div>
      ) : page === "scheduled" ? (
        <div className="route-surface route-page">
          <ScheduledPage />
        </div>
      ) : page === "plugins" ? (
        <div className="route-surface route-page">
          <PluginsPage />
        </div>
      ) : page === "skins" ? (
        <div className="route-surface route-page">
          <SkinCenterPage />
        </div>
      ) : page === "connections" ? (
        <div className="route-surface route-page">
          <ConnectionsPage />
        </div>
      ) : (
        <ChatSurface visible={page === "chat"} />
      )}
    </Suspense>
  );
}
