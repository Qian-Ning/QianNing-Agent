import React from "react";
import ReactDOM from "react-dom/client";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { catalogs, flattenCatalog, resolveLocale } from "@pi-desktop/i18n";
import { MAC_TRAFFIC_LIGHT_EDGE_DIP } from "@pi-desktop/shared";
import App from "./App";
import { PluginLauncher } from "./components/PluginLauncher";
import { initLanguageSync, resolveOsLocale } from "./lib/app-language";
import { installDevReactMeasureGuard } from "./lib/dev-react-measure-guard";
import { installScrollbarReveal } from "./lib/scrollbar-reveal";
import "./styles/globals.css";

if (import.meta.env.DEV) {
  installDevReactMeasureGuard();
}

/*
  Which surface this build is drawing.

  The desktop app never passes a parameter. The phone bundle is served by
  Capacitor at its own origin, also with no parameter, so the query string
  alone left the attribute unset on a real device and every
  `:root[data-surface="mobile"]` rule inert — the desktop layout rendered into
  a phone screen. Ask the native bridge when there is one; the phone's boot
  script sets the same attribute even earlier, and this keeps the answer
  correct if that script ever fails to load.
*/
const nativeShell = (window as unknown as {
  Capacitor?: { isNativePlatform?: () => boolean };
}).Capacitor;
const rendererSurface =
  new URLSearchParams(window.location.search).get("surface") ??
  (nativeShell?.isNativePlatform?.() ? "mobile" : null);
if (rendererSurface) document.documentElement.dataset.surface = rendererSurface;
// First paint follows the OS: a fresh install on a light desktop must not
// flash the dark palette before the shell resolves the stored preference.
// The shell overwrites this attribute once settings load; this only decides
// what the very first frame looks like.
document.documentElement.dataset.theme = window.matchMedia(
  "(prefers-color-scheme: light)",
).matches
  ? "light"
  : "dark";
// Window-chrome layout differs per OS (traffic lights left on macOS,
// controls overlay right on Windows/Linux); set before first paint.
document.documentElement.dataset.platform =
  window.piDesktop?.platform ?? "darwin";
// The macOS traffic lights are native views with a fixed footprint; the space
// the shell leaves clear for them derives from the same shared constant the
// main process positions them with (styles/tokens.css). Only macOS has them —
// the 0px default keeps Windows/Linux on the renderer-drawn controls.
if (document.documentElement.dataset.platform === "darwin") {
  document.documentElement.style.setProperty(
    "--ds-traffic-light-edge",
    `${MAC_TRAFFIC_LIGHT_EDGE_DIP}px`,
  );
}
// Scrollbars are transparent at rest (base.css); this marks the scrolling
// element so the thumb shows while it moves, not only under the pointer.
installScrollbarReveal(document);

const locale = resolveLocale(resolveOsLocale());
const resources = Object.fromEntries(
  Object.entries(catalogs).map(([lng, catalog]) => [
    lng,
    { translation: flattenCatalog(catalog as unknown as Record<string, unknown>) },
  ]),
);

void i18n.use(initReactI18next).init({
  lng: locale,
  fallbackLng: "en",
  resources,
  interpolation: { escapeValue: false },
});

// Settings load async after mount; switch i18n when the stored language lands.
initLanguageSync();

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("root element missing");
}

try {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      {rendererSurface === "plugin-launcher" ? <PluginLauncher /> : <App />}
    </React.StrictMode>,
  );
} catch (error) {
  const crashCatalog =
    catalogs[resolveLocale(i18n.resolvedLanguage ?? i18n.language ?? locale)];
  // Built with DOM nodes, not markup: the error text is untrusted and must not
  // be interpreted as HTML.
  const panel = document.createElement("div");
  panel.style.cssText =
    "padding:24px;font:14px/1.4 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;background:#181818;color:#fff;height:100%";
  const heading = document.createElement("h1");
  heading.style.cssText = "margin:0 0 8px;font-size:16px";
  heading.textContent = crashCatalog.app.uiCrashed;
  const detail = document.createElement("pre");
  detail.style.cssText = "white-space:pre-wrap;color:#fca5a5";
  detail.textContent = String(error);
  panel.append(heading, detail);
  rootEl.replaceChildren(panel);
}
