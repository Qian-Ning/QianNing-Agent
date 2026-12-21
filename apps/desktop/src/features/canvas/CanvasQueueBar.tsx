import { useTranslation } from "react-i18next";
import { Checkbox, Select } from "../../components/ui";

/** Banner for pausing or stopping a running generation queue. */
export function CanvasQueueBar({
  active,
  paused,
  waiting,
  stopOnError,
  onToggleStopOnError,
  retryCount,
  onRetryCountChange,
  onPause,
  onResume,
  onCancel,
}: {
  active: boolean;
  paused: boolean;
  waiting: number;
  stopOnError: boolean;
  onToggleStopOnError: (value: boolean) => void;
  retryCount: number;
  onRetryCountChange: (value: number) => void;
  onPause: () => void;
  onResume: () => void;
  onCancel: () => void;
}) {
  const { t } = useTranslation();
  if (!active || waiting <= 0) return null;
  return (
    <div className="canvas-queue-bar" role="status">
      <span>{t("canvas.queueWaiting", { count: waiting })}</span>
      <div className="canvas-queue-actions">
        <Checkbox
          className="canvas-queue-toggle"
          label={t("canvas.queueStopOnError")}
          checked={stopOnError}
          onChange={(event) => onToggleStopOnError(event.target.checked)}
        />
        <label className="canvas-queue-retries">
          <span>{t("canvas.queueRetries")}</span>
          <Select
            value={String(retryCount)}
            aria-label={t("canvas.queueRetries")}
            onChange={(event) => onRetryCountChange(Number(event.target.value))}
          >
            {[0, 1, 2, 3].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </Select>
        </label>
        <button type="button" className="canvas-ghost-button" onClick={paused ? onResume : onPause}>
          {paused ? t("canvas.queueResume") : t("canvas.queuePause")}
        </button>
        <button type="button" className="canvas-ghost-button" onClick={onCancel}>
          {t("canvas.queueStop")}
        </button>
      </div>
    </div>
  );
}
