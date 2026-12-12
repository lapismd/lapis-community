import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "vitest";
import { checkDependencyWorkflow } from "./check-dependency-workflow.mjs";

test("current source has one dependency delivery workflow", () => {
  assert.doesNotThrow(() => checkDependencyWorkflow());
});
for (const names of [
  ["dependency-check.yml"],
  ["dependency-checks.yml", "dependency-check.yml"],
  [],
])
  test(`rejects legacy, duplicate or missing delivery: ${names.join(",")}`, () => {
    const root = mkdtempSync(join(tmpdir(), "community-workflow-"));
    try {
      mkdirSync(join(root, ".github/workflows"), { recursive: true });
      for (const name of names)
        writeFileSync(
          join(root, ".github/workflows", name),
          "name: Check dependency candidates\n",
        );
      assert.throws(
        () => checkDependencyWorkflow(root),
        /one dependency candidate workflow/,
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
