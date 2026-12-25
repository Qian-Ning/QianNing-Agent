import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { register } from "node:module";
import test from "node:test";
register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));
const {
  onConfirmedQuit,
  runConfirmedQuitTeardown,
  resetConfirmedQuitForTests,
} = await import("../electron/main/bootstrap/confirmed-quit.ts");

const logger = { app: () => {} };

test("registered teardown runs once on a committed quit, not before", () => {
  resetConfirmedQuitForTests();
  let stops = 0;
  onConfirmedQuit(() => { stops += 1; });
  assert.equal(stops, 0);
  runConfirmedQuitTeardown(logger);
  runConfirmedQuitTeardown(logger);
  assert.equal(stops, 1);
  resetConfirmedQuitForTests();
});

test("late registration after a committed quit runs immediately and unregister works", () => {
  resetConfirmedQuitForTests();
  let first = 0;
  const unregister = onConfirmedQuit(() => { first += 1; });
  unregister();
  runConfirmedQuitTeardown(logger);
  assert.equal(first, 0);
  let late = 0;
  onConfirmedQuit(() => { late += 1; });
  assert.equal(late, 1, "a service constructed after the committed quit tears down immediately");
  resetConfirmedQuitForTests();
});

test("a failing teardown is reported and does not keep other services alive", () => {
  resetConfirmedQuitForTests();
  const warnings = [];
  let second = 0;
  onConfirmedQuit(() => { throw new Error("boom"); });
  onConfirmedQuit(() => { second += 1; });
  runConfirmedQuitTeardown({ app: (_area, level, event) => { if (level === "warn") warnings.push(event); } });
  assert.equal(second, 1);
  assert.deepEqual(warnings, ["quit teardown failed"]);
  resetConfirmedQuitForTests();
});

test("scheduled runner and voice service register teardown for a committed quit only", async () => {
  const startup = await readFile(new URL("../electron/main/bootstrap/startup.ts", import.meta.url), "utf8");
  const voice = await readFile(new URL("../electron/main/voice-service.ts", import.meta.url), "utf8");
  const shutdown = await readFile(new URL("../electron/main/bootstrap/shutdown.ts", import.meta.url), "utf8");
  assert.match(startup, /scheduledRunner\.start\(\);\s*registerScheduledRunnerQuit\(scheduledRunner, logger\);/);
  assert.doesNotMatch(startup, /app\.once\("before-quit", \(\) => scheduledRunner\.stop\(\)\)/);
  assert.match(voice, /onConfirmedQuit\(\(\) => service\.dispose\(\)\)/);
  assert.doesNotMatch(voice, /app\.once\("before-quit"/);
  assert.match(shutdown, /state\.quitting = true;\s*\/\/[^\n]*\n\s*\/\/[^\n]*\n\s*runConfirmedQuitTeardown\(logger\);/);
});
