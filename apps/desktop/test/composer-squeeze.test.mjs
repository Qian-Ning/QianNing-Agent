import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (name) => readFile(new URL(`../src/styles/${name}`, import.meta.url), "utf8");

test("permission chip can shrink inside the squeezed composer toolbar", async () => {
  const css = await read("composer-menus.css");
  assert.match(css, /\.composer-permission\s*\{[^}]*min-width:\s*0;/);
  assert.match(css, /\.composer-permission \.mode-chip\s*\{[^}]*min-width:\s*0;[^}]*max-width:\s*100%;/);
});

test("the model chip keeps its own cap and the drop action never wraps", async () => {
  const [menus, composer, overrides] = await Promise.all([
    read("composer-menus.css"), read("composer.css"), read("theme-overrides.css"),
  ]);
  assert.match(menus, /\.composer-model-thinking-chip\s*\{[^}]*max-width:\s*min\(280px/);
  assert.match(overrides, /\.composer-right \.icon-btn:not\(\.composer-model-thinking-chip\)\s*\{/);
  assert.match(composer, /\.composer-directory-drop-action\s*\{[^}]*white-space:\s*nowrap;/);
});
