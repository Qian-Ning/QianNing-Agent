import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { register } from "node:module";
import test from "node:test";
register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));
// window-maximize imports electron only for the work-area helper; pure plans need no Electron.
const { boundsCoverWorkArea, planMaximizeToggle, windowedRestoreBounds } = await import("../electron/main/window-maximize.ts");

const workArea = { x: 0, y: 0, width: 1920, height: 1040 };
const covered = { x: 0, y: 0, width: 1920, height: 1040 };
const windowed = { x: 100, y: 100, width: 1200, height: 800 };

test("maximize toggle restores a window that reports maximized", () => {
  assert.equal(planMaximizeToggle({
    isMaximized: true, isFullScreen: false, platform: "win32", bounds: covered, workArea,
  }), "unmaximize");
});

test("Windows pseudo-maximized bounds without the native flag restore to windowed bounds", () => {
  assert.equal(boundsCoverWorkArea(covered, workArea), true);
  assert.equal(planMaximizeToggle({
    isMaximized: false, isFullScreen: false, platform: "win32", bounds: covered, workArea,
  }), "restoreWindowed");
  assert.equal(planMaximizeToggle({
    isMaximized: false, isFullScreen: false, platform: "darwin", bounds: covered, workArea,
  }), "maximize");
  assert.equal(planMaximizeToggle({
    isMaximized: false, isFullScreen: true, platform: "win32", bounds: covered, workArea,
  }), "maximize");
});

test("restore bounds trust only a real windowed rect inside the work area", () => {
  assert.deepEqual(windowedRestoreBounds({
    workArea, lastNormal: windowed, minWidth: 800, minHeight: 600,
  }), windowed);
  assert.deepEqual(windowedRestoreBounds({
    workArea, lastNormal: covered, minWidth: 800, minHeight: 600,
  }), { x: 320, y: 174, width: 1280, height: 693 });
  assert.deepEqual(windowedRestoreBounds({
    workArea, lastNormal: { x: -500, y: 0, width: 1000, height: 700 }, minWidth: 800, minHeight: 600,
  }), { x: 320, y: 174, width: 1280, height: 693 });
});

test("the maximize toggle uses the geometric fallback only on Windows", async () => {
  const source = await readFile(new URL("../electron/main/bootstrap/app-lifecycle.ts", import.meta.url), "utf8");
  assert.match(source, /toggleMaximizeWindow\(target, state, windowMinWidth, windowMinHeight\)/);
  assert.match(source, /planMaximizeToggle\(\{/);
  assert.match(source, /windowedRestoreBounds\(\{/);
  assert.match(source, /state\.workPanelLastAppliedBounds/);
});
