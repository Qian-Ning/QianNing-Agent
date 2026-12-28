import assert from "node:assert/strict";
import test from "node:test";
import { formatLauncherShortcut, resolveLauncherShortcutPlatform } from "../src/lib/launcher-shortcut.ts";

test("launcher shortcut follows the configured openPluginLauncher binding", () => {
  assert.equal(formatLauncherShortcut(undefined, "win32"), "Alt + Space");
  assert.equal(formatLauncherShortcut(undefined, "darwin"), "⌥ Space");
  assert.equal(formatLauncherShortcut({ openPluginLauncher: "Mod+Shift+P" }, "win32"), "Ctrl + Shift + P");
  assert.equal(formatLauncherShortcut({ openPluginLauncher: "Mod+Shift+P" }, "darwin"), "⌘ ⇧ P");
  assert.equal(formatLauncherShortcut({ openPluginLauncher: null }, "win32"), null);
});

test("launcher shortcut platform falls back to win32 for unknown shells", () => {
  assert.equal(resolveLauncherShortcutPlatform("darwin"), "darwin");
  assert.equal(resolveLauncherShortcutPlatform("linux"), "linux");
  assert.equal(resolveLauncherShortcutPlatform(undefined), "win32");
  assert.equal(resolveLauncherShortcutPlatform("freebsd"), "win32");
});
