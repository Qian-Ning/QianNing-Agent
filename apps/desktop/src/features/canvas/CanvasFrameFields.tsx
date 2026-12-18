import { useTranslation } from "react-i18next";
import type { MediaCanvasParams } from "@pi-desktop/shared";
import { Input } from "../../components/ui";

export function CanvasFrameFields({
  fields,
  onChange,
}: {
  fields: MediaCanvasParams["frameFields"];
  onChange: (fields: MediaCanvasParams["frameFields"] | undefined) => void;
}) {
  const { t } = useTranslation();
  const update = (patch: { first?: string; last?: string }) => {
    const next = { ...fields, ...patch };
    if (!next.first?.trim() && !next.last?.trim()) onChange(undefined);
    else onChange(next);
  };
  return (
    <div className="canvas-size-grid">
      <label className="canvas-field">
        <span>{t("canvas.frameFieldFirst")}</span>
        <Input
          value={fields?.first ?? ""}
          placeholder="image"
          onChange={(event) => update({ first: event.target.value })}
        />
      </label>
      <label className="canvas-field">
        <span>{t("canvas.frameFieldLast")}</span>
        <Input
          value={fields?.last ?? ""}
          placeholder="last_frame_image"
          onChange={(event) => update({ last: event.target.value })}
        />
      </label>
    </div>
  );
}
