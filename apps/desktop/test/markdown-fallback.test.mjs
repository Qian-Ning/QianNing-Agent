import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("markdown render failures fall back to plain text inside a boundary", async () => {
  const markdown = await readFile(new URL("../src/components/Markdown.tsx", import.meta.url), "utf8");
  const fallback = await readFile(new URL("../src/components/MarkdownFallback.tsx", import.meta.url), "utf8");
  assert.match(markdown, /<MarkdownBoundary source=\{props\.source\}>\s*<MarkdownContent \{\.\.\.props\} \/>\s*<\/MarkdownBoundary>/);
  assert.match(fallback, /getDerivedStateFromError/);
  assert.match(fallback, /t\("chat\.markdownRenderFailed"\)/);
  assert.match(fallback, /componentDidUpdate\(previous: BoundaryProps/);
  assert.match(fallback, /previous\.source !== this\.props\.source/);
});

test("markdown fallback strings exist in all nine locales", async () => {
  for (const locale of ["de", "en", "es", "fr", "ko", "pt-BR", "tr", "zh-CN", "zh-TW"]) {
    const source = await readFile(new URL(`../../../packages/i18n/src/locales/${locale}/index.ts`, import.meta.url), "utf8");
    assert.match(source, /markdownPlainTextFallback/, locale);
    assert.match(source, /markdownRenderFailed/, locale);
  }
});
