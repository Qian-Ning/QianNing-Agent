import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { register } from "node:module";
import test from "node:test";
register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));
const {
  PluginDesktopConsentGrants,
  canRememberDesktopConsent,
  normalizeDesktopConsentAnswer,
} = await import("../electron/main/plugin-desktop-consent-grants.ts");

test("only answering an Agent question may be remembered until quit", () => {
  assert.equal(canRememberDesktopConsent("agent/askTool/resolve"), true);
  for (const operation of ["session/delete", "permission/set", "plan/approve", "tool/approve"]) {
    assert.equal(canRememberDesktopConsent(operation), false, operation);
  }
  assert.equal(normalizeDesktopConsentAnswer(true, "session/delete"), "once");
  assert.equal(normalizeDesktopConsentAnswer("once", "agent/askTool/resolve"), "once");
  assert.equal(normalizeDesktopConsentAnswer("session", "agent/askTool/resolve"), "session");
  assert.equal(normalizeDesktopConsentAnswer("session", "session/delete"), "deny");
  assert.equal(normalizeDesktopConsentAnswer(false, "agent/askTool/resolve"), "deny");
});

test("session grants are in memory and scoped per plugin", () => {
  const grants = new PluginDesktopConsentGrants();
  assert.equal(grants.has("p1", "agent/askTool/resolve"), false);
  grants.grant("p1", "agent/askTool/resolve");
  grants.grant("p1", "session/delete");
  assert.equal(grants.has("p1", "agent/askTool/resolve"), true);
  assert.equal(grants.has("p1", "session/delete"), false);
  assert.equal(grants.has("p2", "agent/askTool/resolve"), false);
  grants.revoke("p1");
  assert.equal(grants.has("p1", "agent/askTool/resolve"), false);
});

test("consent dialog offers the session button only for rememberable operations", async () => {
  const dialog = await readFile(new URL("../electron/main/plugin-desktop-consent.ts", import.meta.url), "utf8");
  const runtime = await readFile(new URL("../electron/main/plugin-runtime.ts", import.meta.url), "utf8");
  assert.match(dialog, /request\.offerSession\s*\? \[strings\.deny, strings\.allowOnce, strings\.allowSession\]/);
  assert.match(dialog, /if \(response === 2 && offerSession\) return "session";/);
  assert.match(runtime, /resolveDesktopConsent\(\{/);
  assert.match(runtime, /if \(answer === "session"\) this\.desktopConsent\.grant\(pluginId, operation\);/);
  assert.match(runtime, /this\.desktopConsent\.revoke\(pluginId\);/);
});

test("desktop consent locales carry the allowSession label", async () => {
  for (const locale of ["de", "en", "es", "fr", "ko", "pt-BR", "tr", "zh-CN", "zh-TW"]) {
    const source = await readFile(new URL(`../../../packages/i18n/src/locales/${locale}/index.ts`, import.meta.url), "utf8");
    const block = source.slice(source.indexOf("pluginDesktopConsent"), source.indexOf("pluginFsConsent", source.indexOf("pluginDesktopConsent")));
    assert.match(block, /allowSession/, locale);
  }
});
