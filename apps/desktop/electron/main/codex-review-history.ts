import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import type { CodexReviewHistory, CodexReviewTurn } from "@pi-desktop/shared";

const MAX_TURNS = 80;
const MAX_TEXT_CHARS = 16_000;

function historyFile(dataDir: string, sessionId: string): string {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(sessionId)) {
    throw new Error("invalid Codex review session id");
  }
  return resolve(dataDir, "codex-review", `${sessionId}.json`);
}

function cleanTurn(value: unknown): CodexReviewTurn | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (record.role !== "user" && record.role !== "codex") return null;
  if (typeof record.text !== "string" || !record.text.trim()) return null;
  return {
    role: record.role,
    text: record.text.trim().slice(0, MAX_TEXT_CHARS),
    createdAt:
      typeof record.createdAt === "number" && Number.isFinite(record.createdAt)
        ? record.createdAt
        : Date.now(),
  };
}

/** Read a worktree's dialog-local Codex history; a missing/corrupt file is empty. */
export async function readCodexReviewHistory(
  dataDir: string,
  sessionId: string,
): Promise<CodexReviewHistory> {
  try {
    const raw = await readFile(historyFile(dataDir, sessionId), "utf8");
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const turns = Array.isArray(parsed.turns)
      ? parsed.turns.map(cleanTurn).filter((turn): turn is CodexReviewTurn => turn !== null)
      : [];
    return {
      threadId:
        typeof parsed.threadId === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(parsed.threadId)
          ? parsed.threadId
          : undefined,
      turns: turns.slice(-MAX_TURNS),
    };
  } catch {
    return { turns: [] };
  }
}

/** Persist a worktree's Codex history under the data directory, atomically. */
export async function writeCodexReviewHistory(
  dataDir: string,
  sessionId: string,
  history: CodexReviewHistory,
): Promise<void> {
  const path = historyFile(dataDir, sessionId);
  const turns = history.turns
    .map(cleanTurn)
    .filter((turn): turn is CodexReviewTurn => turn !== null)
    .slice(-MAX_TURNS);
  const body = JSON.stringify({ threadId: history.threadId, turns }, null, 2);
  await mkdir(dirname(path), { recursive: true });
  const temp = `${path}.${process.pid}.tmp`;
  await writeFile(temp, body, "utf8");
  try {
    await rename(temp, path);
  } catch (error) {
    await rm(temp, { force: true }).catch(() => undefined);
    throw error;
  }
}

export async function clearCodexReviewHistory(dataDir: string, sessionId: string): Promise<void> {
  await rm(historyFile(dataDir, sessionId), { force: true });
}

export function appendCodexReviewTurn(
  history: CodexReviewHistory,
  role: CodexReviewTurn["role"],
  text: string,
): CodexReviewHistory {
  const trimmed = text.trim().slice(0, MAX_TEXT_CHARS);
  if (!trimmed) return history;
  return {
    ...history,
    turns: [...history.turns, { role, text: trimmed, createdAt: Date.now() }].slice(-MAX_TURNS),
  };
}
