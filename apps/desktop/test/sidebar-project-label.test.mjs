import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("sidebar project labels yield to actions without changing row width", async () => {
  const sidebar = await readFile(new URL("../src/components/Sidebar.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../src/styles/sidebar-threads.css", import.meta.url), "utf8");
  assert.match(sidebar, /data-project-label=\{!temporary && options\?\.global \? true : undefined\}/);
  assert.match(css, /\.thread-item\[data-project-label\]:is\(:hover, :focus-within\) \.thread-item-project\s*\{\s*opacity: 0;/);
  assert.match(css, /@media \(hover: none\)[^{]*\{[^@]*\.thread-item\[data-project-label\] \.thread-item-project\s*\{\s*opacity: 0;/);
  assert.match(css, /\.sidebar\[data-window-blur="true"\] \.thread-item\[data-project-label\]:hover \.thread-item-project\s*\{\s*opacity: 1;/);
});
