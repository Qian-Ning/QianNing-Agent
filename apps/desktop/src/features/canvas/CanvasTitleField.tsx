import { useTranslation } from "react-i18next";

/** Optional node title input shared by the media and text inspectors. */
export function CanvasTitleField({
  title,
  onChange,
}: {
  title: string | undefined;
  onChange: (title: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <label className="canvas-field">
      <span>{t("canvas.nodeTitle")}</span>
      <input
        value={title ?? ""}
        maxLength={80}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
