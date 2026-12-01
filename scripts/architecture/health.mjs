/**
 * TypeScript health metrics for changed files.
 *
 * The architecture checker already caps file size. This module adds the three
 * shapes a file-size cap cannot see: one enormous function, deeply nested
 * control flow, and a branch ladder that keeps growing. It uses the compiler's
 * parser only; no type check and no second lint toolchain.
 *
 * The ratchet is file-level: for a file that already exists on the base commit,
 * each metric may stay at its base value (or fall), but may not rise. New files
 * and renamed-and-edited files must meet the published target.
 */
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

function loadTypeScript() {
  try {
    return createRequire(import.meta.url)("typescript");
  } catch {
    // pnpm may not hoist TypeScript to the repository root. The desktop
    // workspace declares it, and the checker always runs against this tree.
    return createRequire(resolve(repoRoot, "apps/desktop/package.json"))("typescript");
  }
}

const ts = loadTypeScript();
const K = ts.SyntaxKind;

const FUNCTION_KINDS = new Set([
  K.FunctionDeclaration,
  K.MethodDeclaration,
  K.ArrowFunction,
  K.FunctionExpression,
  K.Constructor,
  K.GetAccessor,
  K.SetAccessor,
]);

const BLOCK_KINDS = new Set([
  K.IfStatement,
  K.ForStatement,
  K.ForInStatement,
  K.ForOfStatement,
  K.WhileStatement,
  K.DoStatement,
  K.SwitchStatement,
  K.TryStatement,
  K.CatchClause,
]);

const LOGICAL_OPS = new Set([
  K.AmpersandAmpersandToken,
  K.BarBarToken,
  K.QuestionQuestionToken,
]);

const METRICS = ["maxFunctionLines", "maxNesting", "maxComplexity"];

function isFunction(node) {
  return FUNCTION_KINDS.has(node.kind) && Boolean(node.body);
}

function complexity(fn) {
  let value = 1;
  const visit = (node) => {
    if (node !== fn && isFunction(node)) return;
    if (
      node.kind === K.IfStatement ||
      node.kind === K.ConditionalExpression ||
      node.kind === K.ForStatement ||
      node.kind === K.ForInStatement ||
      node.kind === K.ForOfStatement ||
      node.kind === K.WhileStatement ||
      node.kind === K.DoStatement ||
      node.kind === K.CatchClause ||
      node.kind === K.CaseClause
    ) {
      value += 1;
    } else if (
      node.kind === K.BinaryExpression &&
      LOGICAL_OPS.has(node.operatorToken.kind)
    ) {
      value += 1;
    }
    ts.forEachChild(node, visit);
  };
  visit(fn);
  return value;
}

function nesting(fn) {
  let deepest = 0;
  const visit = (node, depth) => {
    if (node !== fn && isFunction(node)) return;
    let next = depth;
    // `else if` stays at the depth of its `if`.
    const isElseIf =
      node.kind === K.IfStatement &&
      node.parent?.kind === K.IfStatement &&
      node.parent.elseStatement === node;
    if (BLOCK_KINDS.has(node.kind) && !isElseIf) {
      next = depth + 1;
      deepest = Math.max(deepest, next);
    }
    ts.forEachChild(node, (child) => visit(child, next));
  };
  visit(fn, 0);
  return deepest;
}

function parseError(sf) {
  const diagnostic = sf.parseDiagnostics?.[0];
  if (!diagnostic) return null;
  const line = sf.getLineAndCharacterOfPosition(diagnostic.start ?? 0).line + 1;
  return (
    "does not parse: " +
    ts.flattenDiagnosticMessageText(diagnostic.messageText, " ") +
    " (line " +
    line +
    ")"
  );
}

/** Measure the worst function in one TypeScript/TSX source string. */
export function measureTypeScript(path, text) {
  const kind = path.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, kind);
  const error = parseError(sf);
  if (error) return { error, metrics: null };

  const metrics = {
    maxFunctionLines: 0,
    maxNesting: 0,
    maxComplexity: 0,
  };
  const visit = (node) => {
    if (isFunction(node)) {
      const start = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
      const end = sf.getLineAndCharacterOfPosition(node.getEnd()).line + 1;
      metrics.maxFunctionLines = Math.max(metrics.maxFunctionLines, end - start + 1);
      metrics.maxNesting = Math.max(metrics.maxNesting, nesting(node));
      metrics.maxComplexity = Math.max(metrics.maxComplexity, complexity(node));
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return { error: null, metrics };
}

function label(metric) {
  return {
    maxFunctionLines: "function length",
    maxNesting: "nesting depth",
    maxComplexity: "cyclomatic complexity",
  }[metric];
}

/**
 * Compare one changed file against its base measurement.
 *
 * A base file below the published target may grow up to the target; a base
 * file above it may only fall. A file with no usable base measurement (new,
 * copied, or renamed with edits) must meet the target.
 */
export function compareHealth({ path, current, base, targets }) {
  if (current.error) return [path + " " + current.error];
  const failures = [];
  for (const metric of METRICS) {
    const value = current.metrics[metric];
    const prior = base?.metrics?.[metric];
    const cap =
      typeof prior === "number" ? Math.max(prior, targets[metric]) : targets[metric];
    if (value > cap) {
      failures.push(
        path +
          " " +
          label(metric) +
          " is " +
          value +
          "; the cap is " +
          cap +
          (typeof prior === "number" ? " (base " + prior + ")" : " (new file)"),
      );
    }
  }
  return failures;
}
