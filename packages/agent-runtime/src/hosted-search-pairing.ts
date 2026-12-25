import type { Message } from "@earendil-works/pi-ai";
import type { HostedSearchContent } from "./pi-ai-hosted-search/content.js";

type PairedPhase = "server_tool_use" | "web_search_tool_result";
type PairedSearchBlock = Extract<HostedSearchContent, { phase: PairedPhase }>;

/**
 * Anthropic rejects a request whose history holds a `server_tool_use` block
 * without the matching `web_search_tool_result`, or the reverse. A stream can
 * end after the model opened a hosted search but before the server sent its
 * result, and that half is kept with the turn. Without this guard every later
 * request fails with a non-retriable 400, in the live turn and after a
 * restore, so the session can never continue.
 *
 * Only the unpaired half is dropped: the model never received a result, so
 * the remaining context still matches what it saw. Paired searches and other
 * providers' single-block phases are left untouched.
 */
export function omitUnpairedHostedSearch(messages: Message[]): Message[] {
  let changed = false;
  const next = messages.map((message) => {
    if (message.role !== "assistant" || !Array.isArray(message.content)) return message;
    const content = message.content as unknown[];
    const uses = new Set<string>();
    const results = new Set<string>();
    for (const block of content) {
      if (!isPairedSearch(block)) continue;
      (block.phase === "server_tool_use" ? uses : results).add(block.blockId);
    }
    const unpaired = (block: unknown): boolean =>
      isPairedSearch(block)
      && !(block.phase === "server_tool_use" ? results : uses).has(block.blockId);
    const dropped = content.filter(unpaired);
    if (dropped.length === 0) return message;
    changed = true;
    reportUnpairedHostedSearch(dropped);
    return { ...message, content: content.filter((block) => !unpaired(block)) } as Message;
  });
  return changed ? next : messages;
}

function isPairedSearch(block: unknown): block is PairedSearchBlock {
  if (!block || typeof block !== "object") return false;
  const candidate = block as Record<string, unknown>;
  return candidate.type === "hostedSearch"
    && (candidate.phase === "server_tool_use" || candidate.phase === "web_search_tool_result")
    && typeof candidate.blockId === "string";
}

/** Count and phases only: no query, result content, or credentials. */
function reportUnpairedHostedSearch(dropped: readonly unknown[]): void {
  const phases = [...new Set(dropped.map((block) => (block as PairedSearchBlock).phase))];
  console.warn(
    `[hosted-search] dropping ${dropped.length} unpaired hosted-search block(s) ` +
      `from the provider request (phases: ${phases.join(", ")})`,
  );
}
