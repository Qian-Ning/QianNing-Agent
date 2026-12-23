import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { catalogs } from "@pi-desktop/i18n";
import { applyMediaCanvasOps, createMediaCanvasDocument } from "@pi-desktop/shared";
import { CanvasPage } from "../../apps/desktop/src/pages/CanvasPage";
import { api } from "../../apps/desktop/src/lib/api";
import { useAppStore } from "../../apps/desktop/src/stores/app-store";
import "../../apps/desktop/src/styles/tokens.css";
import "../../apps/desktop/src/styles/base.css";
import "../../apps/desktop/src/styles/ui-kit.css";
import "../../apps/desktop/src/styles/canvas.css";

declare global {
  var canvasUiProbe: () => Promise<unknown>;
}

const assert = (condition: unknown, message: string) => {
  if (!condition) throw new Error(message);
};
const painted = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
async function until(condition: () => boolean, message: string) {
  const deadline = performance.now() + 6000;
  while (!condition() && performance.now() < deadline) await painted();
  assert(condition(), message);
}
function setInputValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  assert(setter, "input value setter missing");
  flushSync(() => {
    setter!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}
function click(element: Element | null | undefined, message: string) {
  assert(element, message);
  flushSync(() => (element as HTMLElement).click());
}
function key(target: EventTarget, keyValue: string, init: KeyboardEventInit = {}) {
  flushSync(() => {
    target.dispatchEvent(new KeyboardEvent("keydown", { key: keyValue, bubbles: true, cancelable: true, ...init }));
  });
}

globalThis.canvasUiProbe = async () => {
  const i18n = createInstance();
  await i18n.init({ lng: "en", resources: { en: { translation: catalogs.en } } });
  const now = "2026-12-22T00:00:00.000Z";
  const base = createMediaCanvasDocument({ id: "canvas-1", title: "Probe Board", now });
  let currentDoc = applyMediaCanvasOps(base, [
    { type: "add_node", node: { id: "node-a", type: "image", x: 80, y: 80, width: 240, height: 160, title: "Hero shot", prompt: "a red bicycle", params: {}, outputs: [{ id: "out-a", status: "succeeded", path: "C:/tmp/hero.png", mimeType: "image/png" }], primaryOutputId: "out-a", status: "succeeded", createdAt: now, updatedAt: now } },
    { type: "add_node", node: { id: "node-b", type: "image", x: 420, y: 80, width: 240, height: 160, title: "Second shot", prompt: "a blue bicycle", params: {}, outputs: [], status: "draft", createdAt: now, updatedAt: now } },
    { type: "add_node", node: { id: "node-t", type: "text", x: 80, y: 300, width: 240, height: 140, prompt: "notes", params: {}, outputs: [], status: "draft", createdAt: now, updatedAt: now } },
  ]);
  let revision = 0;
  api.listMediaCanvases = async () => ({
    canvases: [{ id: "canvas-1", title: "Probe Board", nodeCount: 3, createdAt: now, updatedAt: now, revision: 0 }],
  });
  api.workbenchLibrary = async () => ({ entries: [] });
  api.getMediaCanvas = async () => ({ canvas: structuredClone(currentDoc) });
  api.saveMediaCanvas = async (input) => {
    revision += 1;
    currentDoc = { ...structuredClone(input.document), revision, updatedAt: new Date().toISOString() };
    return { canvas: structuredClone(currentDoc) };
  };
  api.onWorkbenchProgress = () => () => {};
  useAppStore.setState({ providers: [], activeSessionId: "session-1", setPage: () => {} });

  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <I18nextProvider i18n={i18n}>
        <CanvasPage />
      </I18nextProvider>
    ),
  );
  const nodes = () => [...container.querySelectorAll<HTMLElement>(".canvas-node")];
  const nodeByTitle = (title: string) =>
    nodes().find((node) => node.getAttribute("aria-label")?.includes(title));
  try {
    await until(() => !!container.querySelector(".canvas-project-open"), "project list missing");
    const toolbarHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ds-toolbar-height")) || 0;
    const projectsPage = container.querySelector<HTMLElement>(".canvas-projects-page");
    assert(projectsPage, "projects page missing");
    const projectsTitle = projectsPage!.querySelector<HTMLElement>(".canvas-projects-head h1");
    assert(projectsTitle, "projects title missing");
    assert(
      projectsTitle!.getBoundingClientRect().top >= toolbarHeight,
      "projects header sits under the window titlebar band",
    );
    const projectActions = [...projectsPage!.querySelectorAll<HTMLElement>(".canvas-projects-actions button")];
    assert(projectActions.length === 2, "projects actions missing");
    for (const action of projectActions) {
      const rect = action.getBoundingClientRect();
      assert(rect.width > 0 && rect.height > 0, "projects action hidden");
      assert(rect.left >= 0 && rect.right <= window.innerWidth + 1, "projects action clipped horizontally");
      assert(rect.top >= toolbarHeight, "projects action sits under the window titlebar band");
    }
    click(container.querySelector(".canvas-project-open"), "project open button missing");
    await until(() => nodes().length === 3, "canvas did not open with three nodes");
    await until(
      () => container.querySelector<HTMLInputElement>(".canvas-title-input")?.value === "Probe Board",
      "title draft did not sync",
    );
    await painted();
    await painted();

    const topbar = container.querySelector<HTMLElement>(".canvas-topbar");
    assert(topbar, "canvas topbar missing");
    const bar = topbar!.getBoundingClientRect();
    assert(bar.top >= toolbarHeight - 1, "editor topbar sits under the window titlebar band");
    const controls = [...topbar!.querySelectorAll<HTMLElement>("button, input, select")];
    for (const control of controls) {
      const rect = control.getBoundingClientRect();
      const label = control.textContent?.trim() || control.getAttribute("aria-label") || control.tagName;
      assert(rect.width > 0 && rect.height > 0, `topbar control hidden: ${label}`);
      assert(rect.left >= bar.left - 1 && rect.right <= bar.right + 1, `topbar control overflows: ${label}`);
      assert(rect.top >= bar.top - 1 && rect.bottom <= bar.bottom + 1, `topbar control outside bar: ${label}`);
      assert(control.scrollHeight <= control.clientHeight + 2, `topbar control wraps text: ${label}`);
    }
    const newVideo = controls.find(
      (control) => control.tagName === "BUTTON" && control.textContent?.trim() === i18n.t("canvas.newVideoNode"),
    );
    assert(newVideo, "new video button missing from the topbar");

    const search = container.querySelector<HTMLInputElement>(".canvas-search-input");
    assert(search, "canvas search missing");
    setInputValue(search!, "bicycle");
    await until(
      () => container.querySelector(".canvas-search-count")?.textContent === "1 / 2",
      "search did not select the first match",
    );
    await until(() => nodeByTitle("Hero shot")?.classList.contains("is-selected") ?? false, "first search match not selected");
    key(search!, "Enter");
    await until(
      () => nodeByTitle("Second shot")?.classList.contains("is-selected") ?? false,
      "Enter did not cycle to the second match",
    );
    assert(container.querySelector(".canvas-search-count")?.textContent === "2 / 2", "search count did not advance");
    key(search!, "Escape");
    await until(() => search!.value === "", "Escape did not clear the search");

    const second = nodeByTitle("Second shot");
    assert(second, "second node missing");
    const beforeLeft = Number.parseFloat(second!.style.left);
    key(window, "ArrowRight");
    await until(() => Number.parseFloat(nodeByTitle("Second shot")!.style.left) === beforeLeft + 1, "arrow nudge did not move node");

    click(nodeByTitle("Hero shot"), "first node missing");
    await until(() => nodeByTitle("Hero shot")?.classList.contains("is-selected") ?? false, "first node not selected");
    const secondCard = nodeByTitle("Second shot");
    assert(secondCard, "second node missing before shift click");
    flushSync(() =>
      secondCard!.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, shiftKey: true })),
    );
    await until(
      () => (nodeByTitle("Hero shot")?.classList.contains("is-selected") ?? false) &&
        (nodeByTitle("Second shot")?.classList.contains("is-selected") ?? false),
      "shift click did not add the second node",
    );
    const target = nodeByTitle("Second shot");
    assert(target, "context menu target missing");
    flushSync(() =>
      target!.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 200, clientY: 200 })),
    );
    await until(() => !!container.querySelector(".canvas-context-menu"), "node context menu missing");
    const createGroup = [...container.querySelectorAll<HTMLButtonElement>(".canvas-context-menu button")].find(
      (button) => button.textContent?.trim() === i18n.t("canvas.createGroup"),
    );
    click(createGroup, "create group action missing");
    await until(() => !!container.querySelector(".canvas-group"), "group frame missing");
    assert(container.querySelector(".canvas-group-title")?.textContent === "Group 1", "group title missing");
    const toggle = container.querySelector<HTMLButtonElement>(".canvas-group-toggle");
    assert(toggle, "group toggle missing");
    click(toggle!, "group collapse failed");
    await until(() => nodes().length === 1, "collapsed group did not hide member nodes");
    click(container.querySelector(".canvas-group-toggle"), "group expand failed");
    await until(() => nodes().length === 3, "expanded group did not restore member nodes");

    click(nodeByTitle("Hero shot"), "hero node missing");
    await until(() => nodeByTitle("Hero shot")?.classList.contains("is-selected") ?? false, "hero node not selected");
    const deriveVideo = [...container.querySelectorAll<HTMLButtonElement>(".canvas-inspector button")].find(
      (button) => button.textContent?.trim() === i18n.t("canvas.deriveVideo"),
    );
    assert(deriveVideo, "inspector image-to-video action missing");
    click(deriveVideo, "derive video action failed");
    await until(() => nodes().length === 4, "derive video did not add a video node");
    await until(
      () => container.querySelector(".canvas-node.is-selected")?.classList.contains("canvas-node-video") ?? false,
      "derived video node was not selected",
    );

    const shortcuts = [...container.querySelectorAll<HTMLButtonElement>("button")].find(
      (button) => button.textContent?.trim() === i18n.t("canvas.shortcutsOpen"),
    );
    assert(shortcuts, "shortcuts button missing");
    flushSync(() => shortcuts!.focus());
    click(shortcuts, "shortcuts button missing");
    await until(() => !!container.querySelector(".canvas-shortcuts-dialog"), "shortcuts dialog missing");
    const dialog = container.querySelector<HTMLElement>(".canvas-shortcuts-dialog");
    assert(document.activeElement === dialog, "dialog did not receive initial focus");
    key(window, "Tab");
    assert(dialog!.contains(document.activeElement), "Tab escaped the dialog");
    key(window, "Tab", { shiftKey: true });
    assert(dialog!.contains(document.activeElement), "Shift+Tab escaped the dialog");
    key(window, "Escape");
    await until(() => !container.querySelector(".canvas-shortcuts-dialog"), "Escape did not close the shortcuts dialog");
    assert(document.activeElement === shortcuts, "focus was not restored to the shortcuts button");

    return { ok: true, nodes: nodes().length, groupTitle: "Group 1", topbarHeight: Math.round(bar.height) };
  } finally {
    root.unmount();
    container.remove();
  }
};
