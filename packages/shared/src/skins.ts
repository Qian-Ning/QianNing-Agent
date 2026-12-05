import type { ThemeColorScheme } from "./theme.js";

/**
 * A skin is a whole-look swap layered on a base theme — distinct from the
 * `theme` preference (light/dark/fox). It carries an allowlisted palette
 * override plus an optional local background image or video. It is NOT arbitrary
 * CSS: only the keys in {@link SKIN_TOKEN_KEYS} are honoured, values are
 * validated, and everything else is dropped fail-closed, so a hand-edited or
 * imported skin can never inject selectors, scripts, or remote URLs (the one
 * safe idea borrowed from dsh-skins).
 *
 * The base is one of the shipped appearances. `fox` reuses the 千凝 dark
 * appearance as the starting palette; a skin's own token overrides then layer on
 * top of whichever base it names.
 */
export type SkinBase = ThemeColorScheme | "fox";

/**
 * The palette keys a skin may override. Each maps to one or more real `--ds-*`
 * variables in {@link SKIN_TOKEN_CSS_VARS}. Keep this list small and audited: a
 * skin is a colour swap, not a stylesheet, so exposing the whole token layer
 * would let an imported skin repaint chrome into an unusable or deceptive state.
 */
export const SKIN_TOKEN_KEYS = [
  "accent",
  "accentHover",
  "bg",
  "bgElevated",
  "panel",
  "fg",
  "border",
  "focus",
] as const;

export type SkinTokenKey = (typeof SKIN_TOKEN_KEYS)[number];

/**
 * The concrete `--ds-*` variables each allowlisted key drives. One key can fan
 * out to several variables so a single user choice keeps related surfaces
 * coherent (e.g. `panel` paints every elevated surface tier at once).
 */
export const SKIN_TOKEN_CSS_VARS: Record<SkinTokenKey, readonly string[]> = {
  accent: ["--ds-accent"],
  accentHover: ["--ds-accent-hover", "--ds-accent-soft"],
  bg: ["--ds-bg-primary", "--ds-bg-under", "--ds-bg-inset"],
  bgElevated: ["--ds-bg-elevated-opaque", "--ds-bg-composer", "--ds-bg-dock"],
  panel: [
    "--ds-bg-secondary",
    "--ds-bg-tertiary",
    "--ds-raised",
    "--ds-bg-dock-raised",
    // The left navigation rail and the settings rail read from these; without
    // them a skin would recolour the chat pane but leave the sidebar on the
    // base theme (and the light theme hard-codes the rail bg, breaking the
    // var() chain), so the sidebar must be driven explicitly.
    "--ds-bg-sidebar",
    "--ds-settings-rail-bg",
  ],
  fg: ["--ds-text-primary"],
  border: ["--ds-border-default", "--ds-border-subtle", "--ds-border-strong"],
  focus: ["--ds-focus"],
};

export type SkinBackgroundKind = "none" | "image" | "video" | "scene" | "web";

/**
 * What the host reports after copying a wallpaper project into the profile.
 * The renderer turns this into a skin; the directory behind it never crosses
 * the IPC boundary.
 */
/** One entry of the bundled gallery. Metadata only — never a path. */
export type SkinWallpaperPreset = {
  id: string;
  title: string;
  /** A colour sampled from the artwork, used under the card while it loads. */
  accent: string;
  /** The preset's still as a data URL, so the card shows the real artwork. */
  preview?: string | null;
  bytes: number;
};

export type SkinWallpaperProject = {
  projectId: string;
  title: string;
  kind: "scene" | "web";
  bytes: number;
  /** True when the project ships a still preview the skin card can paint. */
  hasPreview: boolean;
  /** That file's name, so the card can request it over `wallpaper://`. */
  preview: string | null;
};

/** Bounds for the background media controls, shared by editor UI and validator. */
export const SKIN_BG_LIMITS = {
  opacity: { min: 0.2, max: 1, default: 1 },
  blur: { min: 0, max: 20, default: 2 },
  scrim: { min: 0, max: 0.85, default: 0.42 },
  // How opaque the sidebar stays over a wallpaper. 0 = fully transparent (the
  // wallpaper flows through at the same strength as the main area, no veil, no
  // seam — the default, answering "左边搞成透明"); raise it only if a busy
  // wallpaper needs a veil behind the navigation. Legibility at 0 comes from a
  // text halo, not a dimming layer.
  sidebarTint: { min: 0, max: 0.85, default: 0 },
} as const;

/**
 * An optional background layer painted behind the shell. `assetId` names a file
 * the host stored in the skins directory (never a raw path or URL that reaches
 * the renderer); the host serves it back over the `skin-asset://` scheme.
 * `opacity`/`blur`/`scrim` keep foreground text legible over busy media.
 */
export type SkinBackground = {
  kind: SkinBackgroundKind;
  /** Host-stored asset id; required for image/video, ignored for none. */
  assetId?: string;
  /** Original file name, for display and export. */
  assetName?: string;
  /** Media file extension, used to build the `skin-asset://` URL. */
  ext?: string;
  /**
   * File name of the project's still preview (`preview.jpg` …), when it ships
   * one. Only the name is stored; the bytes are served by `wallpaper://`.
   */
  preview?: string;
  opacity?: number;
  blur?: number;
  scrim?: number;
  /**
   * How opaque the shell surfaces (the sidebar chiefly) stay over the wallpaper,
   * 0.15–0.9. A low value lets the wallpaper flow continuously under the sidebar
   * instead of stopping at a hard seam; a backdrop blur behind the tint keeps
   * the navigation text legible. Ignored when `kind === "none"`.
   */
  sidebarTint?: number;
  /**
   * A live wallpaper project (Wallpaper Engine scene/web) stored by the host
   * under `dataDir/wallpapers/<projectId>`. The renderer only ever names this
   * opaque id; the host maps it to a directory and serves it over
   * `wallpaper://project/<projectId>/…`. Required for `scene`/`web`.
   */
  projectId?: string;
  /** Display title read from the project's `project.json`. */
  projectTitle?: string;
};

export type Skin = {
  id: string;
  name: string;
  base: SkinBase;
  /** Allowlisted palette overrides. Missing keys fall through to the base theme. */
  tokens: Partial<Record<SkinTokenKey, string>>;
  background: SkinBackground;
  /** True for the shipped presets; user/imported skins omit it. */
  builtin?: boolean;
};

/** The reserved id that means "no skin — follow the plain theme". */
export const NO_SKIN_ID = "none";

/**
 * The id shape a live wallpaper project may have. The host mints hex ids and
 * also exposes the fixed `demo` root, so the grammar is lowercase + dashes; the
 * sanitizer and the store both enforce it so a hand-edited skin cannot name a
 * path or a traversal.
 */
export const LIVE_WALLPAPER_ID = /^[a-z0-9][a-z0-9-]{3,63}$/;

/**
 * The URL scheme (with trailing colon) the host serves skin background media
 * over. Shared so the renderer builds `skin-asset://asset/<id>.<ext>` without
 * hard-coding the string. The scheme itself is registered in the main process.
 */
export const SKIN_ASSET_URL_SCHEME = "skin-asset:";

const HEX_COLOR = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

/** True when a value is a plain `#rgb`/`#rrggbb`/`#rrggbbaa` colour. */
export function isSkinColor(value: unknown): value is string {
  return typeof value === "string" && HEX_COLOR.test(value.trim());
}

function clamp(value: unknown, min: number, max: number, fallback: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

/** The base scheme a skin's chrome resolves to (fox → dark). */
export function skinBaseScheme(base: SkinBase): ThemeColorScheme {
  return base === "light" ? "light" : "dark";
}

/**
 * Relative luminance (0–1) of a `#rgb`/`#rrggbb` colour, ignoring any alpha.
 * Used to decide whether a skin sits on the light or dark token foundation.
 */
function hexLuminance(hex: string): number {
  const v = hex.trim().replace(/^#/, "");
  const full = v.length === 3 ? v.replace(/(.)/g, "$1$1") : v.slice(0, 6);
  if (full.length < 6) return 0;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return 0;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

/**
 * Derive a DIY skin's base scheme from its background colour instead of asking
 * the user to pick a theme. A skin is NOT a theme (the app theme lives in
 * Settings and must not be duplicated inside the skin editor); its base only
 * decides which token foundation the un-overridden tokens read from, so a light
 * background gets the light foundation and a dark one the dark foundation. This
 * keeps 米纸-style light skins legible without a theme picker in the editor.
 */
export function deriveSkinBase(bg: string | undefined): ThemeColorScheme {
  if (!bg || !isSkinColor(bg)) return "dark";
  return hexLuminance(bg) >= 0.5 ? "light" : "dark";
}

/**
 * Coerce any candidate into a safe {@link Skin}, dropping everything that is not
 * allowlisted. Returns null when the shape cannot be a skin at all (no id/name),
 * so callers fail closed instead of applying a half-parsed object. This is the
 * single choke point every entry path (settings load, import, editor save) runs
 * through.
 */
export function sanitizeSkin(input: unknown): Skin | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const id = typeof raw.id === "string" ? raw.id.trim() : "";
  const name = typeof raw.name === "string" ? raw.name.trim().slice(0, 40) : "";
  if (!id || !name) return null;

  const base: SkinBase =
    raw.base === "light" || raw.base === "fox" ? (raw.base as SkinBase) : "dark";

  const tokens: Partial<Record<SkinTokenKey, string>> = {};
  const rawTokens =
    raw.tokens && typeof raw.tokens === "object" ? (raw.tokens as Record<string, unknown>) : {};
  for (const key of SKIN_TOKEN_KEYS) {
    const value = rawTokens[key];
    if (isSkinColor(value)) tokens[key] = (value as string).trim();
  }

  const rawBg =
    raw.background && typeof raw.background === "object"
      ? (raw.background as Record<string, unknown>)
      : {};
  const kind: SkinBackgroundKind =
    rawBg.kind === "image" ||
    rawBg.kind === "video" ||
    rawBg.kind === "scene" ||
    rawBg.kind === "web"
      ? rawBg.kind
      : "none";
  const background: SkinBackground = { kind };
  if (kind === "scene" || kind === "web") {
    // A live wallpaper is a stored project directory, not a single asset. An
    // unknown id is dropped to `none` for the same reason a dangling assetId is:
    // a partially copied skin keeps its colours instead of painting nothing.
    const projectId = typeof rawBg.projectId === "string" ? rawBg.projectId.trim() : "";
    if (!LIVE_WALLPAPER_ID.test(projectId)) {
      background.kind = "none";
    } else {
      background.projectId = projectId;
      if (typeof rawBg.projectTitle === "string") {
        background.projectTitle = rawBg.projectTitle.trim().slice(0, 80);
      }
      // A bare file name, never a path: the protocol joins it onto the project
      // root and rejects traversal, so this only has to stay a plain name.
      if (typeof rawBg.preview === "string" && /^[\w.-]{1,64}$/.test(rawBg.preview)) {
        background.preview = rawBg.preview;
      }
      background.opacity = clamp(rawBg.opacity, SKIN_BG_LIMITS.opacity.min, SKIN_BG_LIMITS.opacity.max, SKIN_BG_LIMITS.opacity.default);
      background.blur = clamp(rawBg.blur, SKIN_BG_LIMITS.blur.min, SKIN_BG_LIMITS.blur.max, SKIN_BG_LIMITS.blur.default);
      background.scrim = clamp(rawBg.scrim, SKIN_BG_LIMITS.scrim.min, SKIN_BG_LIMITS.scrim.max, SKIN_BG_LIMITS.scrim.default);
      background.sidebarTint = clamp(rawBg.sidebarTint, SKIN_BG_LIMITS.sidebarTint.min, SKIN_BG_LIMITS.sidebarTint.max, SKIN_BG_LIMITS.sidebarTint.default);
    }
  }
  if (kind !== "none" && background.kind !== "none" && kind !== "scene" && kind !== "web") {
    const assetId = typeof rawBg.assetId === "string" ? rawBg.assetId.trim() : "";
    // A media skin with no stored asset is downgraded to none rather than
    // rejected, so a partially-copied skin still applies its colours.
    if (!assetId) {
      background.kind = "none";
    } else {
      background.assetId = assetId;
      if (typeof rawBg.assetName === "string") background.assetName = rawBg.assetName.slice(0, 120);
      if (typeof rawBg.ext === "string") {
        const ext = rawBg.ext.replace(/^\./, "").toLowerCase();
        if (skinMediaKindForExtension(ext) === kind) background.ext = ext;
      }
      background.opacity = clamp(rawBg.opacity, SKIN_BG_LIMITS.opacity.min, SKIN_BG_LIMITS.opacity.max, SKIN_BG_LIMITS.opacity.default);
      background.blur = clamp(rawBg.blur, SKIN_BG_LIMITS.blur.min, SKIN_BG_LIMITS.blur.max, SKIN_BG_LIMITS.blur.default);
      background.scrim = clamp(rawBg.scrim, SKIN_BG_LIMITS.scrim.min, SKIN_BG_LIMITS.scrim.max, SKIN_BG_LIMITS.scrim.default);
      background.sidebarTint = clamp(rawBg.sidebarTint, SKIN_BG_LIMITS.sidebarTint.min, SKIN_BG_LIMITS.sidebarTint.max, SKIN_BG_LIMITS.sidebarTint.default);
    }
  }

  const skin: Skin = { id, name, base, tokens, background };
  if (raw.builtin === true) skin.builtin = true;
  return skin;
}

/**
 * The `--ds-*` variable/value pairs a skin contributes, expanded from its
 * allowlisted tokens. The renderer sets these as inline custom properties on the
 * document root; nothing else from a skin ever reaches the DOM.
 */
export function skinCssVariables(skin: Skin): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const key of SKIN_TOKEN_KEYS) {
    const value = skin.tokens[key];
    if (!value) continue;
    for (const cssVar of SKIN_TOKEN_CSS_VARS[key]) vars[cssVar] = value;
  }
  return vars;
}

/** File extension → whether it is an allowed skin background media type. */
export const SKIN_IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "webp", "gif", "avif"] as const;
export const SKIN_VIDEO_EXTENSIONS = ["mp4", "webm"] as const;

/**
 * What the host returns after copying a picked/dropped file into the confined
 * assets directory. Shared so the renderer can type the IPC result without
 * importing a main-process module.
 */
export type SkinImportAssetResult = {
  assetId: string;
  assetName: string;
  ext: string;
  kind: "image" | "video";
  bytes: number;
};

export function skinMediaKindForExtension(
  ext: string,
): "image" | "video" | "none" {
  const clean = ext.replace(/^\./, "").toLowerCase();
  if ((SKIN_IMAGE_EXTENSIONS as readonly string[]).includes(clean)) return "image";
  if ((SKIN_VIDEO_EXTENSIONS as readonly string[]).includes(clean)) return "video";
  return "none";
}

/**
 * The shipped preset skins. Colours are literal so the presets are self-contained;
 * `none` is the reserved "follow the theme" identity and carries no overrides.
 * The ids are stable API: `paper` is the phone shell's default and the others are
 * referenced by name in tests, so a palette may be re-tuned but an id may not be
 * renamed without a migration.
 */
export const BUILTIN_SKINS: readonly Skin[] = [
  { id: NO_SKIN_ID, name: "跟随主题", base: "dark", tokens: {}, background: { kind: "none" }, builtin: true },
  {
    id: "midnight",
    name: "极夜",
    base: "dark",
    tokens: {
      accent: "#7c6cf5",
      accentHover: "#8f81ff",
      bg: "#0a0b10",
      panel: "#14161f",
      fg: "#edeef6",
      focus: "#a396ff",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "abyss",
    name: "深渊",
    base: "dark",
    tokens: {
      accent: "#1fc8e3",
      accentHover: "#3ad7ef",
      bg: "#05131a",
      panel: "#0b1e29",
      fg: "#e4f3f8",
      focus: "#58e2f7",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "amber",
    name: "琥珀",
    base: "dark",
    tokens: {
      accent: "#f0913f",
      accentHover: "#ffa85c",
      bg: "#17110b",
      panel: "#22190f",
      fg: "#f6ece0",
      focus: "#ffbd7d",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "forest",
    name: "松林",
    base: "dark",
    tokens: {
      accent: "#3ecf8e",
      accentHover: "#55e0a0",
      bg: "#07130e",
      panel: "#0d1f16",
      fg: "#e6f4ec",
      focus: "#74ecb4",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "blossom",
    name: "绯樱",
    base: "dark",
    tokens: {
      accent: "#f472b6",
      accentHover: "#ff8cc6",
      bg: "#160f14",
      panel: "#241721",
      fg: "#fbeaf2",
      focus: "#ffa8d5",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "paper",
    name: "米纸",
    base: "light",
    tokens: {
      accent: "#b4532a",
      accentHover: "#c96442",
      bg: "#f6f1e7",
      panel: "#fffdf8",
      fg: "#221d18",
      focus: "#b4532a",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "sea-salt",
    name: "海盐",
    base: "light",
    tokens: {
      accent: "#2a7482",
      accentHover: "#35808f",
      bg: "#eef3f4",
      panel: "#fbfdfd",
      fg: "#1e2c31",
      border: "#c9d8dc",
      focus: "#2a7482",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "celadon",
    name: "青瓷",
    base: "light",
    tokens: {
      accent: "#457857",
      accentHover: "#4f8561",
      bg: "#eef3ec",
      panel: "#fbfdf9",
      fg: "#22302a",
      border: "#cbd8cd",
      focus: "#457857",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "graphite",
    name: "石墨",
    base: "dark",
    tokens: {
      accent: "#9aa7b4",
      accentHover: "#b7c2cc",
      bg: "#111417",
      panel: "#1c2025",
      fg: "#e7eaee",
      border: "#30363d",
      focus: "#c3ccd6",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "dusk",
    name: "暮霞",
    base: "dark",
    tokens: {
      accent: "#e4775d",
      accentHover: "#f28a70",
      bg: "#1a1013",
      panel: "#28191f",
      fg: "#f8e9e6",
      border: "#3b252c",
      focus: "#ffab95",
    },
    background: { kind: "none" },
    builtin: true,
  },
  {
    id: "indigo",
    name: "靛青",
    base: "dark",
    tokens: {
      accent: "#5f8cff",
      accentHover: "#7aa1ff",
      bg: "#0a1020",
      panel: "#121a2f",
      fg: "#e5eaf8",
      border: "#26324f",
      focus: "#91b0ff",
    },
    background: { kind: "none" },
    builtin: true,
  },
];

/** Look up a built-in skin by id. */
export function builtinSkinById(id: string): Skin | undefined {
  return BUILTIN_SKINS.find((skin) => skin.id === id);
}

/**
 * The on-disk shape of an exported `.qnskin` bundle: the skin definition plus
 * its background media inlined as base64 so a single file is shareable. The
 * host writes and reads this; both sides re-validate through {@link sanitizeSkin}
 * so a hand-edited or hostile bundle cannot smuggle anything past the allowlist.
 */
/** Rotation bounds: fast enough to feel alive, slow enough to be a wallpaper. */
export const SKIN_ROTATION_MIN_MINUTES = 5;
export const SKIN_ROTATION_MAX_MINUTES = 24 * 60;

/** Automatic skin rotation (see `AppSettings.skinRotation`). */
export type SkinRotationSettings = {
  enabled: boolean;
  minutes: number;
};

/**
 * Validate a persisted rotation. A value outside the bounds is clamped rather
 * than dropped: the user asked for rotation and a stale interval is not a
 * reason to switch the feature off silently.
 */
export function sanitizeSkinRotation(input: unknown): SkinRotationSettings | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const minutes = Number(raw.minutes);
  if (!Number.isFinite(minutes)) return null;
  return {
    enabled: raw.enabled === true,
    minutes: Math.min(
      SKIN_ROTATION_MAX_MINUTES,
      Math.max(SKIN_ROTATION_MIN_MINUTES, Math.round(minutes)),
    ),
  };
}


export const QNSKIN_MAGIC = "qnskin";
export const QNSKIN_VERSION = 2;

export type QnskinBundle = {
  magic: typeof QNSKIN_MAGIC;
  version: number;
  skin: Skin;
  /** Present only when the skin carries an image/video background. */
  asset?: {
    ext: string;
    /** base64-encoded media bytes. */
    data: string;
  };
  /**
   * Present only when the skin carries a live wallpaper. The project's own files
   * travel with the bundle, base64-encoded, so a shared skin still has a scene
   * to mount on a machine that never saw the original folder.
   */
  wallpaper?: {
    /** The exporting installation's id; the importer assigns its own. */
    projectId: string;
    files: { path: string; data: string }[];
  };
};

/** Validate a parsed bundle's envelope, returning the safe skin or null. */
export function sanitizeQnskinBundle(input: unknown): QnskinBundle | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  if (raw.magic !== QNSKIN_MAGIC) return null;
  if (typeof raw.version !== "number" || raw.version > QNSKIN_VERSION) return null;
  const skin = sanitizeSkin(raw.skin);
  if (!skin) return null;
  const bundle: QnskinBundle = { magic: QNSKIN_MAGIC, version: QNSKIN_VERSION, skin };
  const rawAsset =
    raw.asset && typeof raw.asset === "object" ? (raw.asset as Record<string, unknown>) : null;
  const live = skin.background.kind === "scene" || skin.background.kind === "web";
  const rawWallpaper =
    raw.wallpaper && typeof raw.wallpaper === "object"
      ? (raw.wallpaper as Record<string, unknown>)
      : null;
  if (live) {
    const files = sanitizeWallpaperFiles(rawWallpaper?.files);
    if (files) {
      bundle.wallpaper = { projectId: skin.background.projectId ?? "", files };
    } else {
      // A live skin whose project did not travel degrades to its colours, the
      // same way a missing image asset does — it never renders an empty frame.
      bundle.skin = { ...skin, background: { kind: "none" } };
    }
  } else if (skin.background.kind !== "none" && rawAsset) {
    const ext = typeof rawAsset.ext === "string" ? rawAsset.ext.replace(/^\./, "").toLowerCase() : "";
    const data = typeof rawAsset.data === "string" ? rawAsset.data : "";
    if (ext && data && skinMediaKindForExtension(ext) === skin.background.kind) {
      bundle.asset = { ext, data };
    } else {
      // Media declared but unusable — drop to a colours-only skin rather than reject.
      bundle.skin = { ...skin, background: { kind: "none" } };
    }
  } else if (skin.background.kind !== "none") {
    bundle.skin = { ...skin, background: { kind: "none" } };
  }
  return bundle;
}

/** Bundle caps: a skin should travel as a skin, not as somebody's library. */
const QNSKIN_MAX_FILES = 4096;
const QNSKIN_MAX_BYTES = 256 * 1024 * 1024;

/**
 * Validate the file list a live-wallpaper bundle carries. Every path must stay
 * relative and inside the project root; the byte cap keeps a malicious bundle
 * from expanding into memory before the host ever writes a file.
 */
export function sanitizeWallpaperFiles(
  input: unknown,
): { path: string; data: string }[] | null {
  if (!Array.isArray(input) || input.length === 0) return null;
  if (input.length > QNSKIN_MAX_FILES) return null;
  const files: { path: string; data: string }[] = [];
  let bytes = 0;
  for (const entry of input) {
    if (!entry || typeof entry !== "object") return null;
    const raw = entry as Record<string, unknown>;
    const path = typeof raw.path === "string" ? raw.path : "";
    const data = typeof raw.data === "string" ? raw.data : "";
    if (!path || !data || path.length > 240) return null;
    if (path.includes("\\") || path.startsWith("/") || /^[a-zA-Z]:/.test(path)) return null;
    const parts = path.split("/");
    if (parts.some((part) => !part || part === "." || part === "..")) return null;
    bytes += Math.floor((data.length * 3) / 4);
    if (bytes > QNSKIN_MAX_BYTES) return null;
    files.push({ path, data });
  }
  return files;
}
