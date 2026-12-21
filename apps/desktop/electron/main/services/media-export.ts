import { constants } from "node:fs";
import { copyFile, mkdir } from "node:fs/promises";
import { basename, extname, join } from "node:path";

/** Upper bound on renders copied by one batch export. */
export const MAX_BATCH_EXPORT = 200;

const MAX_NAME_ATTEMPTS = 1000;

function isExistingFile(error: unknown): boolean {
  return (error as { code?: string }).code === "EEXIST";
}

export type MediaExportSource = {
  source: string;
  /** Optional preferred copy name, such as a canvas node title. */
  name?: string;
};

function preferredName(source: string, requested?: string): string {
  const fallback = basename(source);
  const cleaned = (requested ?? "")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_")
    .trim()
    .slice(0, 80);
  if (!cleaned) return fallback;
  const extension = extname(fallback);
  if (!extension) return cleaned;
  return cleaned.toLowerCase().endsWith(extension.toLowerCase())
    ? cleaned
    : `${cleaned}${extension}`;
}

/**
 * Copy one render into `directory` without replacing anything already there.
 *
 * The first free name wins: `name.ext`, then `name (1).ext`, and so on. A
 * user-chosen directory is not ours to overwrite, so every attempt uses
 * `COPYFILE_EXCL` rather than checking existence and racing with the copy.
 */
async function copyWithUniqueName(source: string, directory: string, requested?: string): Promise<string> {
  const name = preferredName(source, requested);
  const extension = extname(name);
  const stem = extension ? name.slice(0, -extension.length) : name;
  for (let attempt = 0; attempt < MAX_NAME_ATTEMPTS; attempt += 1) {
    const target = join(directory, attempt === 0 ? name : `${stem} (${attempt})${extension}`);
    try {
      await copyFile(source, target, constants.COPYFILE_EXCL);
      return target;
    } catch (error) {
      if (isExistingFile(error)) continue;
      throw error;
    }
  }
  throw new Error("export target names exhausted");
}

/**
 * Copy resolved render files into a directory the user picked.
 *
 * The caller has already confined every source to the media library or a
 * session scratch directory. A copy that fails is counted and does not stop
 * the rest of the batch.
 */
export async function exportMediaFiles(
  sources: readonly (MediaExportSource | string)[],
  directory: string,
): Promise<{ exported: string[]; failed: number }> {
  await mkdir(directory, { recursive: true });
  const exported: string[] = [];
  let failed = 0;
  for (const entry of sources) {
    const source = typeof entry === "string" ? entry : entry.source;
    const name = typeof entry === "string" ? undefined : entry.name;
    try {
      exported.push(await copyWithUniqueName(source, directory, name));
    } catch {
      failed += 1;
    }
  }
  return { exported, failed };
}
