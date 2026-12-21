import { constants } from "node:fs";
import { copyFile, mkdir } from "node:fs/promises";
import { basename, extname, join } from "node:path";

/** Upper bound on renders copied by one batch export. */
export const MAX_BATCH_EXPORT = 200;

const MAX_NAME_ATTEMPTS = 1000;

function isExistingFile(error: unknown): boolean {
  return (error as { code?: string }).code === "EEXIST";
}

/**
 * Copy one render into `directory` without replacing anything already there.
 *
 * The first free name wins: `name.ext`, then `name (1).ext`, and so on. A
 * user-chosen directory is not ours to overwrite, so every attempt uses
 * `COPYFILE_EXCL` rather than checking existence and racing with the copy.
 */
async function copyWithUniqueName(source: string, directory: string): Promise<string> {
  const name = basename(source);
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
  sources: readonly string[],
  directory: string,
): Promise<{ exported: string[]; failed: number }> {
  await mkdir(directory, { recursive: true });
  const exported: string[] = [];
  let failed = 0;
  for (const source of sources) {
    try {
      exported.push(await copyWithUniqueName(source, directory));
    } catch {
      failed += 1;
    }
  }
  return { exported, failed };
}
