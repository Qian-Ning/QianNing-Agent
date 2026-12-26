import assert from "node:assert/strict";
import test from "node:test";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { remarkWindowsMarkdownPaths } from "../src/lib/markdown-windows-paths.ts";

test("Windows link destinations and prose keep backslashes before punctuation", () => {
  const source = [
    "Read [the script](C:\\repo\\.pi-desktop\\_dir\\run.ps1) now.",
    "",
    "Open C:\\repo\\.pi-desktop\\out\\shot.png next.",
  ].join("\n");
  const processor = unified().use(remarkParse).use(remarkWindowsMarkdownPaths).use(() => (tree) => tree);
  const tree = processor.parse(source);
  processor.runSync(tree, { value: source });
  const paragraph = tree.children[0];
  const link = paragraph.children.find((child) => child.type === "link");
  assert.equal(link.url, "C:\\repo\\.pi-desktop\\_dir\\run.ps1");
  const texts = tree.children
    .flatMap((child) => child.children ?? [])
    .filter((child) => child.type === "text")
    .map((child) => child.value)
    .join("");
  assert.match(texts, /C:\\repo\\.pi-desktop\\out\\shot\.png/);
});

test("images and definitions restore their Windows destinations", () => {
  const source = "![shot](C:\\repo\\.pi-desktop\\shot.png)\n\n[doc]: C:\\repo\\_docs\\a.md\n";
  const processor = unified().use(remarkParse).use(remarkWindowsMarkdownPaths);
  const tree = processor.parse(source);
  processor.runSync(tree, { value: source });
  const image = tree.children[0].children.find((child) => child.type === "image");
  assert.equal(image.url, "C:\\repo\\.pi-desktop\\shot.png");
  const definition = tree.children.find((child) => child.type === "definition");
  assert.equal(definition.url, "C:\\repo\\_docs\\a.md");
});
