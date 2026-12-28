import {
  KEYBOARD_SHORTCUTS,
  keybindingDisplayParts,
  resolveKeybinding,
  type KeybindingOverrides,
  type ShortcutPlatform,
} from "@pi-desktop/shared";

const OPEN_PLUGIN_LAUNCHER_SHORTCUT = KEYBOARD_SHORTCUTS.find(
  (shortcut) => shortcut.id === "openPluginLauncher",
);

export function resolveLauncherShortcutPlatform(platform: string | undefined): ShortcutPlatform {
  if (platform === "darwin") return "darwin";
  if (platform === "linux") return "linux";
  return "win32";
}

/** Format the configured openPluginLauncher shortcut; null when unbound. */
export function formatLauncherShortcut(
  keybindings: KeybindingOverrides | undefined,
  platform: ShortcutPlatform,
): string | null {
  if (!OPEN_PLUGIN_LAUNCHER_SHORTCUT) return null;
  const binding = resolveKeybinding(OPEN_PLUGIN_LAUNCHER_SHORTCUT, keybindings, platform);
  if (!binding) return null;
  const parts = keybindingDisplayParts(binding, platform);
  if (!parts.length) return null;
  return platform === "darwin" ? parts.join(" ") : parts.join(" + ");
}
