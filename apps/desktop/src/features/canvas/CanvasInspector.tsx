import { useTranslation } from "react-i18next";
import {
  MAX_GENERATED_IMAGES,
  MAX_GENERATED_VIDEOS,
  MAX_VIDEO_DURATION_SECONDS,
  type MediaCanvasNode,
  type MediaCanvasNodePatch,
  type MediaWorkbenchModelChoice,
} from "@pi-desktop/shared";
import { DEFAULT_VIDEO_DURATION } from "../workbench/presets";
import { WorkbenchModelPicker, type WorkbenchModelOption } from "../workbench/WorkbenchModelPicker";
import { CanvasOutputStrip } from "./CanvasOutputStrip";
import { CanvasFrameFields } from "./CanvasFrameFields";
import { CanvasSizeControls } from "./CanvasSizeControls";
import { CanvasFileActions } from "./CanvasFileActions";
import { CanvasOutputInfo } from "./CanvasOutputInfo";
import { CanvasSizeFields } from "./CanvasSizeFields";
import { CanvasTitleField } from "./CanvasTitleField";
import { withCanvasSize } from "./canvas-size";
import { CanvasMediaPreview } from "./CanvasMediaPreview";
import { missingLibraryOutputs } from "./canvas-helpers";

type Props = {
  node: MediaCanvasNode;
  libraryIds: ReadonlySet<string>;
  modelOptions: WorkbenchModelOption[];
  generating: boolean;
  busy: boolean;
  cancelReady: boolean;
  onModelChange: (choice: MediaWorkbenchModelChoice | null) => void;
  onPatch: (patch: MediaCanvasNodePatch) => void;
  onResize: (width: number, height: number) => void;
  onGenerate: () => void;
  onCancel: () => void;
  onOpenPrimary: () => void;
  onSavePrimary: () => void;
  onRevealPrimary: () => void;
  onSelectPrimary: (outputId: string) => void;
  onDerive: (type: "image" | "video") => void;
  onDelete: () => void;
  onClose: () => void;
};

function kindKey(type: MediaCanvasNode["type"]): string {
  if (type === "image") return "canvas.kindImage";
  if (type === "video") return "canvas.kindVideo";
  return "canvas.kindText";
}

function DeriveVideoAction({
  node,
  onDerive,
}: {
  node: MediaCanvasNode;
  onDerive: (type: "image" | "video") => void;
}) {
  const { t } = useTranslation();
  if (node.type !== "image" || !node.outputs.length) return null;
  return (
    <div className="canvas-action-row">
      <button type="button" className="canvas-ghost-button" onClick={() => onDerive("video")}>
        {t("canvas.deriveVideo")}
      </button>
    </div>
  );
}

function clampInt(value: string, min: number, max: number, fallback: number): number {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, parsed));
}

export function CanvasInspector({
  node,
  libraryIds,
  modelOptions,
  generating,
  busy,
  cancelReady,
  onModelChange,
  onPatch,
  onResize,
  onGenerate,
  onCancel,
  onOpenPrimary,
  onSavePrimary,
  onRevealPrimary,
  onSelectPrimary,
  onDerive,
  onDelete,
  onClose,
}: Props) {
  const { t } = useTranslation();
  const missingLibrary = missingLibraryOutputs(node, libraryIds);
  const count = node.params.count ?? 1;
  const maxCount = node.type === "image" ? MAX_GENERATED_IMAGES : MAX_GENERATED_VIDEOS;
  const duration = node.params.durationSeconds ?? DEFAULT_VIDEO_DURATION;
  if (node.type === "text") {
    return (
      <aside className="canvas-inspector" aria-label={t("canvas.inspector")}>
        <div className="canvas-inspector-head">
          <div>
            <span className="canvas-node-kind">{t("canvas.kindText")}</span>
            <strong className="canvas-inspector-id">{node.id.slice(0, 8)}</strong>
          </div>
          <button type="button" className="canvas-icon-button" onClick={onClose} aria-label={t("canvas.close")}>
            ×
          </button>
        </div>
        <CanvasTitleField title={node.title} onChange={(title) => onPatch({ title })} />
        <CanvasSizeFields width={node.width} height={node.height} onResize={onResize} />
        <label className="canvas-field">
          <span>{t("canvas.prompt")}</span>
          <textarea
            value={node.prompt}
            rows={12}
            placeholder={t("canvas.textPlaceholder")}
            onChange={(event) => onPatch({ prompt: event.target.value })}
          />
        </label>
        <p className="canvas-hint">{t("canvas.textDropHint")}</p>
        <button type="button" className="canvas-danger-button" onClick={onDelete}>
          {t("canvas.removeNode")}
        </button>
      </aside>
    );
  }
  return (
    <aside className="canvas-inspector" aria-label={t("canvas.inspector")}>
      <div className="canvas-inspector-head">
        <div>
          <span className="canvas-node-kind">
            {t(kindKey(node.type))}
          </span>
          <strong className="canvas-inspector-id">{node.id.slice(0, 8)}</strong>
        </div>
        <button type="button" className="canvas-icon-button" onClick={onClose} aria-label={t("canvas.close")}>
          ×
        </button>
      </div>

      {node.outputs.length ? (
        <div className="canvas-inspector-preview">
          <CanvasMediaPreview node={node} controls />
        </div>
      ) : null}

      <CanvasOutputStrip node={node} onSelectPrimary={onSelectPrimary} />

      {missingLibrary.length ? (
        <p className="canvas-warning">
          {t("canvas.notInLibrary", { count: missingLibrary.length })}
        </p>
      ) : null}

      <CanvasTitleField title={node.title} onChange={(title) => onPatch({ title })} />
        <CanvasSizeFields width={node.width} height={node.height} onResize={onResize} />

      <div className="canvas-field">
        <span>{t("canvas.model")}</span>
        <WorkbenchModelPicker value={node.model ?? null} options={modelOptions} onChange={onModelChange} />
      </div>

      <label className="canvas-field">
        <span>{t("canvas.prompt")}</span>
        <textarea
          value={node.prompt}
          rows={5}
          placeholder={t("canvas.promptPlaceholder")}
          onChange={(event) => onPatch({ prompt: event.target.value })}
        />
      </label>

      <div className="canvas-params">
        <label className="canvas-field">
          <span>{t("canvas.count")}</span>
          <input
            type="number"
            min={1}
            max={maxCount}
            value={count}
            onChange={(event) =>
              onPatch({
                params: {
                  ...node.params,
                  count: clampInt(event.target.value, 1, maxCount, count),
                },
              })
            }
          />
        </label>
        {node.type === "video" ? (
          <label className="canvas-field">
            <span>{t("canvas.duration")}</span>
            <input
              type="number"
              min={1}
              max={MAX_VIDEO_DURATION_SECONDS}
              value={duration}
              onChange={(event) =>
                onPatch({
                  params: {
                    ...node.params,
                    durationSeconds: clampInt(
                      event.target.value,
                      1,
                      MAX_VIDEO_DURATION_SECONDS,
                      duration,
                    ),
                  },
                })
              }
            />
          </label>
        ) : null}
      </div>

      <CanvasSizeControls
        capability={node.type}
        size={node.params.size ?? ""}
        onChange={(size) => onPatch({ params: withCanvasSize(node.params, size) })}
      />

      {node.type === "video" ? (
        <CanvasFrameFields
          fields={node.params.frameFields}
          onChange={(frameFields) => {
            const { frameFields: _previous, ...rest } = node.params;
            onPatch({
              params: frameFields ? { ...rest, frameFields } : rest,
            });
          }}
        />
      ) : null}

      <div className="canvas-generate-row">
        <button
          type="button"
          className="canvas-primary-button"
          disabled={generating || busy || !node.prompt.trim()}
          title={!node.prompt.trim() ? t("canvas.promptRequired") : undefined}
          onClick={onGenerate}
        >
          {generating ? t("canvas.generating") : t("canvas.generate")}
        </button>
        {generating ? (
          <button type="button" className="canvas-ghost-button" disabled={!cancelReady} onClick={onCancel}>
            {t("canvas.cancelGeneration")}
          </button>
        ) : null}
      </div>

      <dl className="canvas-facts">
        <div>
          <dt>{t("canvas.model")}</dt>
          <dd>{node.model ? node.model.modelId : t("canvas.noModel")}</dd>
        </div>
        <div>
          <dt>{t("canvas.outputs")}</dt>
          <dd>{node.outputs.length}</dd>
        </div>
        <div>
          <dt>{t("canvas.status")}</dt>
          <dd>{node.status}</dd>
        </div>
      </dl>

      {node.error ? (
        <p className="canvas-error">
          <strong>{node.error.code}</strong>
          {node.error.message ? <span>{node.error.message}</span> : null}
        </p>
      ) : null}

      <CanvasFileActions node={node} onOpen={onOpenPrimary} onSave={onSavePrimary} onReveal={onRevealPrimary} />
      <DeriveVideoAction node={node} onDerive={onDerive} />
      <CanvasOutputInfo node={node} />

      <button type="button" className="canvas-danger-button" onClick={onDelete}>
        {t("canvas.removeNode")}
      </button>
    </aside>
  );
}
