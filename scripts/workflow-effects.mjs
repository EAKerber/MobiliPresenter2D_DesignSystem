import { inspectWorkflow } from "./inventory-workflows.mjs";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// These rules identify declared operations in the pinned workflows. They do
// not prove execution, permissions at runtime, or the behavior of a script.
const rules = [
  { command: "tools/branch_hygiene_merged_pr_cleanup.py", effect: "branch-deletion", guard: "github.event.pull_request.merged == true" },
  { command: "tools/branch_hygiene_apply.py", effect: "branch-deletion", guard: "github.event_name == 'push'" },
  { command: "tools/ds_terminal_operational.py", effect: "branch-deletion", guard: "github.event_name == 'push'" },
  { command: "tools/ds_dag_tag_retain.py --apply", effect: "tag-creation", guard: "github.event_name == 'push'" }
];

// Match conditions only on the containing job or step. A condition in a
// different job must never be credited to a destructive operation.
function enclosingConditions(source, lineNumber) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  let inJobs = false, job = null, jobStart = -1, stepStart = -1;
  for (let i = 0; i < lineNumber; i++) {
    if (/^jobs:\s*$/.test(lines[i])) { inJobs = true; continue; }
    if (!inJobs) continue;
    if (/^\S/.test(lines[i]) && !/^#/.test(lines[i])) { inJobs = false; continue; }
    const match = lines[i].match(/^  ([\w-]+):\s*$/);
    if (match) { job = match[1]; jobStart = i; stepStart = -1; }
    else if (/^      -\s/.test(lines[i])) stepStart = i;
  }
  if (jobStart < 0 || stepStart < 0) return { job, conditions: [] };
  let jobIf = null;
  for (let i = jobStart + 1; i < stepStart; i++) {
    const match = lines[i].match(/^    if:\s*(.+)$/);
    if (match) jobIf = match[1];
  }
  let stepEnd = stepStart + 1;
  while (stepEnd < lines.length && (!lines[stepEnd].trim() || /^ {8}/.test(lines[stepEnd]))) stepEnd++;
  const stepConditions = lines.slice(stepStart, stepEnd).flatMap(line => {
    const match = line.match(/^      - if:\s*(.+)$|^        if:\s*(.+)$/);
    return match ? [match[1] || match[2]] : [];
  });
  return { job, conditions: [jobIf, ...stepConditions].filter(Boolean) };
}

// A substring in a negation or disjunction cannot establish that the guard
// is necessary. Recognize only a complete positive conjunct.
function requiresGuard(condition, guard) {
  const expression = condition.trim().replace(/^\$\{\{\s*|\s*\}\}$/g, "").trim();
  const terms = [];
  let start = 0, quoted = false;
  for (let i = 0; i < expression.length; i++) {
    if (expression[i] === "'") {
      if (quoted && expression[i + 1] === "'") { i++; continue; }
      quoted = !quoted;
    } else if (!quoted && expression.slice(i, i + 2) === "||") return false;
    else if (!quoted && expression.slice(i, i + 2) === "&&") {
      terms.push(expression.slice(start, i)); start = i + 2; i++;
    }
  }
  if (quoted) return false;
  terms.push(expression.slice(start));
  return terms.some(term => term.trim() === guard);
}

export function reviewEffects(path, source) {
  const inventory = inspectWorkflow(path, source);
  const effects = [];
  for (const step of inventory.steps) {
    if (step.kind === "uses" && /^actions\/upload-artifact@/.test(step.value)) {
      effects.push({ kind: "artifact-upload", line: step.line, evidence: step.value });
    }
    if (step.kind !== "run") continue;
    for (const rule of rules) {
      const escaped = rule.command.replace(/[.*+?^$\{\}()|[\]\\]/g, "\\$&");
      const invocation = new RegExp("(?:^|\\n)\\s*python(?:3)?\\s+" + escaped + "(?:\\s|$)");
      if (!invocation.test(step.value)) continue;
      const scope = enclosingConditions(source, step.line);
      effects.push({ kind: rule.effect, line: step.line, evidence: rule.command, job: scope.job,
        guardDeclared: scope.conditions.some(condition => requiresGuard(condition, rule.guard)), guard: rule.guard });
    }
  }
  const writeCapable = inventory.writeDeclarations.length > 0 || /^permissions:\s*write-all\s*$/m.test(source);
  const recognizedMutation = effects.some(effect => ["branch-deletion", "tag-creation"].includes(effect.kind));
  return { path, sourceSha256: inventory.sourceSha256, trigger: inventory.trigger,
    writeDeclarations: inventory.writeDeclarations, effects,
    needsReview: writeCapable || recognizedMutation,
    unclassifiedWrite: writeCapable && !recognizedMutation,
    limitation: "Static declarations only; inspect script, job conditions and actual runs." };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const directory = resolve(dirname(fileURLToPath(import.meta.url)), "../.github/workflows");
  const rows = readdirSync(directory).filter(name => /\.ya?ml$/i.test(name)).sort()
    .map(name => reviewEffects(".github/workflows/" + name, readFileSync(join(directory, name), "utf8")));
  console.log(JSON.stringify({ schema: "DSWorkflowEffects/1", workflows: rows }, null, 2));
}
