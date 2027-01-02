import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { reviewEffects } from "../scripts/workflow-effects.mjs";

test("classifies pinned write operations and retains their declared guards", () => {
  const cases = [
    ["branch-hygiene-merged-pr-cleanup.yml", "branch-deletion"],
    ["branch-hygiene-bounded.yml", "branch-deletion"],
    ["ds-terminal-operational.yml", "branch-deletion"],
    ["ds-dag-tag-retain.yml", "tag-creation"]
  ];
  for (const [name, kind] of cases) {
    const path = ".github/workflows/" + name;
    const row = reviewEffects(path, readFileSync(new URL("../" + path, import.meta.url), "utf8"));
    assert.ok(row.writeDeclarations.some(p => p.resource === "contents"));
    assert.equal(row.needsReview, true);
    assert.equal(row.unclassifiedWrite, false);
    assert.ok(row.effects.some(e => e.kind === kind && e.guardDeclared), name);
  }
});

test("unknown writes require review and artifact uploads do not prove repository mutation", () => {
  const source = "on: push\npermissions:\n  contents: write\njobs:\n  check:\n    steps:\n      - uses: actions/upload-artifact@v4\n      - run: echo unknown\n";
  const row = reviewEffects("unknown.yml", source);
  assert.equal(row.needsReview, true);
  assert.equal(row.unclassifiedWrite, true);
  assert.deepEqual(row.effects.map(e => e.kind), ["artifact-upload"]);
});

test("read-only exports and inventory do not imply repository writes", () => {
  const path = ".github/workflows/p-token-01-reference-export-gate.yml";
  const row = reviewEffects(path, readFileSync(new URL("../" + path, import.meta.url), "utf8"));
  assert.equal(row.writeDeclarations.length, 0);
  assert.equal(row.effects.some(e => e.kind === "branch-deletion" || e.kind === "tag-creation"), false);
});

test("compilation, comments and echo do not count as mutation commands", () => {
  const source = "on: push\npermissions:\n  contents: write\njobs:\n  check:\n    steps:\n      - run: |\n          python -m py_compile tools/ds_terminal_operational.py\n          echo tools/ds_dag_tag_retain.py --apply\n";
  const row = reviewEffects("check.yml", source);
  assert.equal(row.unclassifiedWrite, true);
  assert.equal(row.effects.length, 0);
});

test("write-all is conservatively marked for review", () => {
  const row = reviewEffects("unknown.yml", "on: push\npermissions: write-all\njobs:\n  check:\n    steps:\n      - run: echo check\n");
  assert.equal(row.needsReview, true);
  assert.equal(row.unclassifiedWrite, true);
});

test("guards in other jobs or steps do not protect a mutation", () => {
  const source = "on: push\njobs:\n  audit:\n    if: github.event_name == 'push'\n    steps:\n      - run: echo audit\n  apply:\n    steps:\n      - if: github.event_name == 'push'\n        run: echo unrelated\n      - run: python tools/ds_terminal_operational.py\n";
  const row = reviewEffects("test.yml", source);
  assert.equal(row.effects[0].job, "apply");
  assert.equal(row.effects[0].guardDeclared, false);
  const guarded = reviewEffects("test.yml", source.replace("      - run: python", "      - if: github.event_name == 'push'\n        run: python"));
  assert.equal(guarded.effects[0].guardDeclared, true);
});

test("a negated, quoted or optional guard does not protect a mutation", () => {
  const source = "on: push\njobs:\n  apply:\n    if: CONDITION\n    steps:\n      - run: python tools/ds_terminal_operational.py\n";
  const guard = "github.event_name == 'push'";
  for (const condition of ["!(" + guard + ")", guard + " || true", "'ignored " + guard + "'",
    "'ignored && " + guard + " && ignored'"]) {
    assert.equal(reviewEffects("test.yml", source.replace("CONDITION", condition)).effects[0].guardDeclared, false);
  }
  for (const condition of [guard, "${{ " + guard + " && github.ref == 'refs/heads/main' }}"]) {
    assert.equal(reviewEffects("test.yml", source.replace("CONDITION", condition)).effects[0].guardDeclared, true);
  }
});
