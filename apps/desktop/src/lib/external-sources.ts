export type ExternalSessionSource = "codex" | "claude-code" | "opencode";

const EXTERNAL_SOURCES: readonly string[] = ["codex", "claude-code", "opencode"];

export function isExternalSessionSource(
  source: string | null | undefined,
): source is ExternalSessionSource {
  return Boolean(source && EXTERNAL_SOURCES.includes(source));
}
