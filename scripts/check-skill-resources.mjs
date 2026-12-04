#!/usr/bin/env node
/**
 * Structural scan for JavaScript/TypeScript resources inside a skill package.
 *
 * Skill documents are prompt content and the host already rejects credentials in
 * them. A directory-shaped skill may also ship scripts beside `SKILL.md`; those
 * are read on demand, not by this scanner, but they are still installed code. This
 * parser checks the tree, not the text: a `child_process` name in a comment or a
 * string is not a call, and `require` + a computed argument is reported as
 * unresolved rather than silently accepted.
 *
 * The policy is deliberately narrow: refuse local code execution, the credential
 * environment, and dynamic module loading. Network and filesystem use are left to
 * the permission model; this gate is about constructs that turn a resource into
 * an execution surface.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, relative } from "node:path";
import ts from "typescript";

const RESOURCE_EXTENSIONS = new Set([".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx"]);
const UNSAFE_MODULES = new Set(["child_process", "vm", "worker_threads"]);
const EXEC_NAMES = new Set(["eval", "Function"]);
const SKIP_DIRS = new Set([".git", "node_modules", "target", "dist", "out"]);

function scriptKindFor(path) {
  const extension = path.slice(path.lastIndexOf("."));
  if (extension === ".ts") return ts.ScriptKind.TS;
  if (extension === ".tsx") return ts.ScriptKind.TSX;
  if (extension === ".jsx") return ts.ScriptKind.JSX;
  return ts.ScriptKind.JS;
}

export function isSkillResourcePath(path) {
  const segments = path.replace(/\\/g, "/").split("/");
  if (!segments.includes("skills")) return false;
  const extension = path.slice(path.lastIndexOf("."));
  return RESOURCE_EXTENSIONS.has(extension);
}

function lineOf(sourceFile, node) {
  return sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1;
}

function stringArgument(call) {
  const argument = call.arguments?.[0];
  return argument && ts.isStringLiteralLike(argument) ? argument.text : null;
}

function unsafeModule(message) {
  return `imports ${message}; skill resources must not launch local code`;
}

/**
 * Return one problem string per unsafe construct. A clean resource returns [].
 * Messages name the file, line, and construct; they never echo the source.
 */
export function scanSkillResource(path, text) {
  const sourceFile = ts.createSourceFile(
    path,
    text,
    ts.ScriptTarget.Latest,
    true,
    scriptKindFor(path),
  );
  const problems = [];
  if (sourceFile.parseDiagnostics?.length) {
    const diagnostic = sourceFile.parseDiagnostics[0];
    const line = sourceFile.getLineAndCharacterOfPosition(diagnostic.start ?? 0).line + 1;
    problems.push(`${path}:${line}: does not parse as ${sourceFile.languageVariant === ts.LanguageVariant.JSX ? "JSX/TSX" : "JavaScript/TypeScript"}`);
    return problems;
  }

  const add = (node, message) => problems.push(`${path}:${lineOf(sourceFile, node)}: ${message}`);
  const visit = (node) => {
    if (ts.isImportDeclaration(node)) {
      const moduleName = node.moduleSpecifier;
      if (ts.isStringLiteral(moduleName) && UNSAFE_MODULES.has(moduleName.text)) {
        add(node, unsafeModule(moduleName.text));
      }
    }
    if (ts.isCallExpression(node)) {
      if (ts.isIdentifier(node.expression) && node.expression.text === "require") {
        const moduleName = stringArgument(node);
        if (moduleName && UNSAFE_MODULES.has(moduleName)) {
          add(node, unsafeModule(moduleName));
        } else if (!moduleName) {
          add(node, "calls require with a computed module name; skill resources must not load modules dynamically");
        }
      }
      if (node.expression.kind === ts.SyntaxKind.ImportKeyword) {
        const moduleName = stringArgument(node);
        if (moduleName && UNSAFE_MODULES.has(moduleName)) {
          add(node, unsafeModule(moduleName));
        } else if (!moduleName) {
          add(node, "calls import() with a computed module name; skill resources must not load modules dynamically");
        }
      }
      if (ts.isIdentifier(node.expression) && EXEC_NAMES.has(node.expression.text)) {
        add(node, `calls ${node.expression.text}; skill resources must not execute generated code`);
      }
    }
    if (ts.isNewExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "Function") {
      add(node, "constructs Function; skill resources must not execute generated code");
    }
    if (ts.isPropertyAccessExpression(node)) {
      if (node.name.text === "env" && node.expression.getText(sourceFile).endsWith("process")) {
        add(node, "reads process.env; credentials are supplied at runtime, not by skill resources");
      }
      if (node.name.text === "binding" && node.expression.getText(sourceFile) === "process") {
        add(node, "reads process.binding; skill resources must not reach native internals");
      }
      if (node.name.text === "eval") {
        add(node, "references eval; skill resources must not execute generated code");
      }
    }
    if (ts.isElementAccessExpression(node)) {
      const argument = node.argumentExpression;
      if (
        node.expression.getText(sourceFile).endsWith("process") &&
        argument &&
        ts.isStringLiteralLike(argument) &&
        argument.text === "env"
      ) {
        add(node, "reads process[\"env\"]; credentials are supplied at runtime, not by skill resources");
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return problems;
}

function collect(directory, files) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    if (SKIP_DIRS.has(entry.name)) continue;
    const path = join(directory, entry.name);
    let metadata;
    try {
      metadata = statSync(path);
    } catch {
      continue;
    }
    if (metadata.isSymbolicLink()) continue;
    if (metadata.isDirectory()) {
      collect(path, files);
      continue;
    }
    if (metadata.isFile() && isSkillResourcePath(relative(process.cwd(), path))) {
      files.push(path);
    }
  }
}

const root = process.cwd();
const files = [];
collect(root, files);
files.sort();
const problems = [];
for (const path of files) {
  const relativePath = relative(root, path).replace(/\\/g, "/");
  problems.push(...scanSkillResource(relativePath, readFileSync(path, "utf8")));
}
if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  console.error(`\n${problems.length} unsafe skill resource construct(s) across ${files.length} file(s).`);
  process.exit(1);
}
console.log(`Verified ${files.length} skill resource(s): no local execution, credential-env, or dynamic-module construct.`);
