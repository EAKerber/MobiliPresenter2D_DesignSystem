import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Read the YAML conventions used by this repository. This is an inventory of
// declarations, not a YAML interpreter or proof that a step is reachable.
export function inspectWorkflow(path, input) {
  const source = input.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const lines = source.split("\n");
  const section = name => {
    const start = lines.findIndex(line => new RegExp("^" + name + ":").test(line));
    if (start < 0) return null;
    let end = start + 1;
    while (end < lines.length && (!lines[end].trim() || /^\s/.test(lines[end]) || /^#/.test(lines[end]))) end++;
    return lines.slice(start, end).join("\n").trimEnd();
  };
  const jobs = section("jobs");
  const jobIds = jobs ? [...jobs.matchAll(/^  ([a-zA-Z0-9_-]+):\s*$/gm)].map(m => m[1]) : [];
  const permissions = [];
  const steps = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const permission = line.match(/^\s+(contents|pull-requests|actions|issues|deployments|id-token|packages|checks|security-events):\s*(read|write|none)\s*$/);
    if (permission) permissions.push({ line: i + 1, resource: permission[1], access: permission[2] });
    const step = line.match(/^(\s+)(?:-\s+)?(run|uses):\s*(.*)$/);
    if (!step) continue;
    const entry = { line: i + 1, kind: step[2], value: step[3] };
    if (/^[|>][-+]?$/.test(step[3])) {
      const body = [];
      const indent = step[1].length;
      let j = i + 1;
      while (j < lines.length && (!lines[j].trim() || lines[j].search(/\S/) > indent)) {
        body.push(lines[j]); j++;
      }
      entry.value = body.join("\n").trimEnd();
      i = j - 1;
    }
    steps.push(entry);
  }
  const trigger = section("on");
  const warnings = [];
  if (!trigger) warnings.push("missing-or-unsupported-on");
  if (!jobs || !jobIds.length) warnings.push("missing-or-unsupported-jobs");
  return {
    path,
    sourceSha256: createHash("sha256").update(source).digest("hex"),
    trigger,
    jobIds,
    permissions,
    writeDeclarations: permissions.filter(p => p.access === "write"),
    steps,
    warnings
  };
}

export function inventoryWorkflows(directory = join(root, ".github", "workflows")) {
  return readdirSync(directory).filter(name => /\.ya?ml$/i.test(name)).sort()
    .map(name => inspectWorkflow(".github/workflows/" + name, readFileSync(join(directory, name), "utf8")));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const inventory = inventoryWorkflows();
  console.log(JSON.stringify({ schema: "DSWorkflowInventory/1", workflows: inventory }, null, 2));
  if (inventory.some(row => row.warnings.length)) process.exitCode = 1;
}
