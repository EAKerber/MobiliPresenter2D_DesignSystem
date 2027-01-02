import test from "node:test";
import assert from "node:assert/strict";
import { inspectWorkflow, inventoryWorkflows } from "../scripts/inventory-workflows.mjs";

test("current workflows expose triggers, jobs and declared write permissions", () => {
  const rows = inventoryWorkflows();
  assert.ok(rows.length >= 8);
  assert.ok(rows.every(row => row.warnings.length === 0));
  const byName = name => rows.find(row => row.path.endsWith("/" + name));
  const cleanup = byName("branch-hygiene-merged-pr-cleanup.yml");
  assert.match(cleanup.trigger, /pull_request_target/);
  assert.ok(cleanup.writeDeclarations.some(p => p.resource === "contents"));
  assert.ok(cleanup.steps.some(s => s.kind === "run" && s.value.includes("branch_hygiene_merged_pr_cleanup.py")));
  const palette = byName("p-token-01-reference-export-gate.yml");
  assert.equal(palette.writeDeclarations.length, 0);
  assert.match(palette.trigger, /pull_request/);
  assert.ok(palette.steps.some(s => s.value.includes("--check")));
});

test("normalizes line endings without treating commands as proof of effects", () => {
  const yaml = "on: push\njobs:\n  check:\n    steps:\n      - run: |\n          echo example\n";
  const a = inspectWorkflow("example.yml", yaml);
  const b = inspectWorkflow("example.yml", yaml.replace(/\n/g, "\r\n"));
  assert.deepEqual(a, b);
  assert.deepEqual(a.jobIds, ["check"]);
  assert.equal(a.writeDeclarations.length, 0);
  assert.match(a.steps[0].value, /echo example/);
  assert.ok(inspectWorkflow("missing.yml", "name: unknown").warnings.length);
});
