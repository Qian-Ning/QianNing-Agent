/**
 * Identity rules for the architecture ratchet.
 *
 * A budget is only a ratchet when the branch cannot rewrite its own baseline.
 * These helpers compare the working tree against the base revision:
 *
 * - an exemption that did not exist on the base is new debt, not an exemption;
 * - an exemption ceiling may fall, never rise;
 * - a file moved without edits inherits its old exemption;
 * - a file renamed with edits is new code and inherits nothing.
 *
 * The checker reads the base allowlist and policy from git, then applies these
 * rules. Keeping the comparison pure makes the identity decisions testable
 * without constructing a repository.
 */

const LANGUAGES = ["typescript", "rust"];

/** Parse `git diff --name-status -M` output into identity-bearing changes. */
export function parseNameStatus(text) {
  const changes = { added: [], modified: [], renamed: [], newPaths: [] };
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const parts = line.split("\t");
    const status = parts[0];
    if (status.startsWith("A")) {
      changes.added.push(parts[1]);
      changes.newPaths.push(parts[1]);
    } else if (status.startsWith("M")) {
      changes.modified.push(parts[1]);
    } else if (status.startsWith("R")) {
      const similarity = Number(status.slice(1));
      const [from, to] = parts.slice(1);
      changes.renamed.push({ from, to, similarity });
      if (similarity < 100) changes.newPaths.push(to);
    } else if (status.startsWith("C")) {
      changes.newPaths.push(parts[2]);
    }
  }
  return changes;
}

function samePathRename(changes, path) {
  return changes.renamed.find(
    (change) => change.to === path && change.similarity === 100,
  );
}

/** The base exemption a current path inherits, if any. */
export function baseAllowlistEntry(baseAllowlist, changes, language, path) {
  if (!baseAllowlist) return null;
  const direct = baseAllowlist[language]?.[path];
  if (direct) return direct;
  const rename = samePathRename(changes, path);
  return rename ? (baseAllowlist[language]?.[rename.from] ?? null) : null;
}

/**
 * The effective list used for size checks. A moved-unchanged file may omit its
 * new path in the branch allowlist and still inherit the old reason and cap.
 */
export function effectiveAllowlist(currentAllowlist, baseAllowlist, changes) {
  const effective = {};
  for (const language of LANGUAGES) {
    effective[language] = { ...(currentAllowlist[language] || {}) };
    for (const rename of changes.renamed) {
      if (rename.similarity !== 100 || effective[language][rename.to]) continue;
      const inherited = baseAllowlist?.[language]?.[rename.from];
      if (inherited) effective[language][rename.to] = inherited;
    }
  }
  return effective;
}

/** Reject a branch that creates debt or raises an existing ceiling. */
export function allowlistFailures(currentAllowlist, baseAllowlist, changes) {
  if (!baseAllowlist) return [];
  const rewritten = new Set(changes.newPaths);
  const failures = [];
  for (const language of LANGUAGES) {
    for (const [path, entry] of Object.entries(currentAllowlist[language] || {})) {
      const max = typeof entry === "object" ? entry.max : undefined;
      if (rewritten.has(path)) {
        failures.push(
          path + " is a new " + language + " exemption; a branch cannot add debt",
        );
        continue;
      }
      const prior = baseAllowlistEntry(baseAllowlist, changes, language, path);
      if (!prior) {
        failures.push(
          path + " is a new " + language + " exemption; a branch cannot add debt",
        );
        continue;
      }
      const priorMax = typeof prior === "object" ? prior.max : undefined;
      if (typeof max === "number" && typeof priorMax === "number" && max > priorMax) {
        failures.push(
          path +
            " raises its " +
            language +
            " ceiling from " +
            priorMax +
            " to " +
            max +
            "; lower it or move the code",
        );
      }
    }
  }
  return failures;
}

function flatPolicy(policy) {
  if (!policy) return new Map();
  const values = new Map([
    ["loc.mainIndex.max", policy.loc?.mainIndex?.max],
    ["loc.appStore.max", policy.loc?.appStore?.max],
    ["loc.newTypeScript", policy.loc?.newTypeScript?.max],
    ["loc.rust", policy.loc?.rust?.max],
    ["loc.newRust", policy.loc?.newRust?.max],
    ["health.typescript.maxFunctionLines", policy.health?.typescript?.maxFunctionLines],
    ["health.typescript.maxNesting", policy.health?.typescript?.maxNesting],
    ["health.typescript.maxComplexity", policy.health?.typescript?.maxComplexity],
  ]);
  for (const facade of policy.facades || []) {
    values.set("facade." + facade.path, facade.max);
  }
  return values;
}

/** Reject a branch that raises a numeric limit recorded in the base policy. */
export function policyFailures(basePolicy, currentPolicy) {
  if (!basePolicy) return [];
  const before = flatPolicy(basePolicy);
  const after = flatPolicy(currentPolicy);
  const failures = [];
  for (const [key, prior] of before) {
    if (!after.has(key)) {
      failures.push(key + " is missing; the base limit cannot be removed");
      continue;
    }
    const value = after.get(key);
    if (typeof value === "number" && typeof prior === "number" && value > prior) {
      failures.push(key + " raises the base limit from " + prior + " to " + value);
    }
  }
  return failures;
}
