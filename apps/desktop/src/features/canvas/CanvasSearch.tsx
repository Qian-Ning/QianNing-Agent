import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaCanvasNode } from "@pi-desktop/shared";
import { searchCanvasNodes } from "./canvas-helpers";

/** Find visible nodes by title, prompt, or id and step through the matches. */
export function CanvasSearch({
  nodes,
  onSelect,
}: {
  nodes: MediaCanvasNode[];
  onSelect: (id: string) => void;
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const matches = useMemo(() => searchCanvasNodes(nodes, query), [nodes, query]);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "f") {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const position = matches.length ? Math.min(index, matches.length - 1) : 0;
  const choose = (nextIndex: number) => {
    const match = matches[nextIndex];
    if (!match) return;
    setIndex(nextIndex);
    onSelect(match.id);
  };
  const updateQuery = (value: string) => {
    setQuery(value);
    setIndex(0);
    const first = searchCanvasNodes(nodes, value)[0];
    if (first) onSelect(first.id);
  };
  return (
    <div className="canvas-search-box">
      <input
        ref={inputRef}
        className="canvas-search-input"
        type="search"
        value={query}
        placeholder={t("canvas.searchNodes")}
        aria-label={t("canvas.searchNodes")}
        onChange={(event) => updateQuery(event.target.value)}
        onKeyDown={(event) => {
          event.stopPropagation();
          if (event.key === "Enter" && matches.length) {
            choose((position + 1) % matches.length);
          }
          if (event.key === "Escape") {
            setQuery("");
            setIndex(0);
            event.currentTarget.blur();
          }
        }}
      />
      {query.trim() ? (
        <span className="canvas-search-count" role="status">
          {matches.length ? `${position + 1} / ${matches.length}` : t("canvas.searchNoMatches")}
        </span>
      ) : null}
    </div>
  );
}
