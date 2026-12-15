import { createInstance } from "i18next";
import { createRoot } from "react-dom/client";
import { I18nextProvider, initReactI18next } from "react-i18next";

import { en } from "@pi-desktop/i18n";
import { HostMetricsLine } from "../../apps/desktop/src/components/connections/MachineHostPanel";

const i18n = createInstance();
void i18n.use(initReactI18next).init({
  lng: "en",
  resources: { en: { translation: en } },
  interpolation: { escapeValue: false },
});

let calls = 0;
(window as unknown as { piDesktop: unknown }).piDesktop = {
  invoke: async (channel: string) => {
    if (channel !== "pi-desktop/remoteHost/metrics") {
      return { ok: false, error: { code: "METHOD_NOT_FOUND", message: channel } };
    }
    calls += 1;
    return {
      ok: true,
      data: {
        uptimeSeconds: 42,
        connectedClients: 1,
        subscriptions: 1,
        terminals: 0,
        sessions: calls,
        runningTurns: 0,
        queuedTurns: 0,
        pendingApprovals: 0,
        memoryRssBytes: 188 * 1024 * 1024,
      },
    };
  },
};

function Fixture() {
  return (
    <I18nextProvider i18n={i18n}>
      <HostMetricsLine hostKey="host_fixture" connected={true} />
    </I18nextProvider>
  );
}

createRoot(document.getElementById("root")!).render(<Fixture />);
