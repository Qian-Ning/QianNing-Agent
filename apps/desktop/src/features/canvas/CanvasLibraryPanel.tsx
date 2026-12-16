import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MediaLibraryEntry } from "@pi-desktop/shared";
import { IconImage, IconVideo } from "../../components/icons";

export function CanvasLibraryPanel({
  library,
  onAdd,
}: {
  library: MediaLibraryEntry[];
  onAdd: (entryId: string) => void;
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const entries = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return library;
    return library.filter((entry) =>
      `${entry.prompt ?? ""} ${entry.modelId ?? ""}`.toLowerCase().includes(needle),
    );
  }, [library, query]);
  return (
    <aside className="canvas-library" aria-label={t("canvas.library")}>
      <div className="canvas-library-head">
        <h2>{t("canvas.library")}</h2>
        <span>{t("canvas.libraryCount", { count: library.length })}</span>
      </div>
      <input
        className="canvas-search"
        value={query}
        placeholder={t("canvas.searchLibrary")}
        onChange={(event) => setQuery(event.target.value)}
      />
      {entries.length ? (
        <div className="canvas-library-list">
          {entries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className="canvas-library-item"
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData("application/x-pi-media-library", entry.id);
                event.dataTransfer.effectAllowed = "copy";
              }}
              onClick={() => onAdd(entry.id)}
              title={t("canvas.addToCanvas")}
            >
              <span className="canvas-library-thumb">
                {entry.thumbUrl || entry.url ? (
                  <img src={entry.thumbUrl ?? entry.url} alt="" draggable={false} />
                ) : entry.capability === "video" ? (
                  <IconVideo size={20} aria-hidden />
                ) : (
                  <IconImage size={20} aria-hidden />
                )}
              </span>
              <span className="canvas-library-meta">
                <span>
                  {entry.capability === "image" ? t("canvas.kindImage") : t("canvas.kindVideo")}
                  {entry.modelId ? ` · ${entry.modelId}` : ""}
                </span>
                <small>{entry.prompt?.trim() || t("canvas.noPrompt")}</small>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="canvas-library-empty">{t("canvas.libraryEmpty")}</p>
      )}
      <p className="canvas-library-hint">{t("canvas.libraryHint")}</p>
    </aside>
  );
}
