/**
 * Detection-only external runtime inventory (ADR 0354).
 *
 * Opening Settings asks the sidecar for the fixed adapter list. Each probe is
 * a version handshake; nothing here starts a conversation or executes a tool.
 */
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { RuntimeAdapterInfo } from "@pi-desktop/shared";
import { api } from "../../lib/api";
import { Badge, Button } from "../../components/ui";
import { SettingsCard, SettingsRow } from "../../features/settings/primitives";

export function ExternalRuntimesCard() {
  const { t } = useTranslation();
  const [adapters, setAdapters] = useState<RuntimeAdapterInfo[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setAdapters(await api.listRuntimeAdapters());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : String(caught));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <SettingsCard
      title={t("settings.externalRuntimesTitle", { defaultValue: "External runtimes" })}
      description={t("settings.externalRuntimesHint", {
        defaultValue:
          "Detection only. The desktop asks each CLI for its version; no prompt is executed and no tool is connected.",
      })}
    >
      {adapters?.map((adapter) => (
        <SettingsRow
          key={adapter.id}
          title={adapter.name}
          detail={
            adapter.available
              ? adapter.version ?? t("settings.externalRuntimeUnknownVersion", { defaultValue: "Version unavailable" })
              : t("settings.externalRuntimeMissing", { defaultValue: "Not found on PATH" })
          }
        >
          <Badge tone={adapter.available ? "success" : "neutral"}>
            {adapter.available
              ? t("settings.externalRuntimeDetected", { defaultValue: "Detected" })
              : t("settings.externalRuntimeNotInstalled", { defaultValue: "Not installed" })}
          </Badge>
        </SettingsRow>
      ))}
      <SettingsRow
        title={t("settings.externalRuntimesRefresh", { defaultValue: "Rescan PATH" })}
        detail={
          error ??
          t("settings.externalRuntimesRefreshHint", {
            defaultValue: "Install a CLI, then rescan without restarting the app.",
          })
        }
      >
        <Button type="button" variant="ghost" disabled={loading} onClick={() => void load()}>
          {loading
            ? t("settings.externalRuntimesScanning", { defaultValue: "Scanning…" })
            : t("settings.externalRuntimesScan", { defaultValue: "Scan" })}
        </Button>
      </SettingsRow>
    </SettingsCard>
  );
}
