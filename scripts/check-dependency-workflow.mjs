import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export function checkDependencyWorkflow(root = process.cwd()) {
  const files = readdirSync(resolve(root, ".github/workflows")).filter((path) =>
    /^dependency-checks?\.ya?ml$/.test(path),
  );
  if (files.length !== 1 || files[0] !== "dependency-checks.yml")
    throw Error(
      "Keep one dependency candidate workflow: dependency-checks.yml. Reconcile legacy dependency-check.yml instead of creating duplicate check jobs.",
    );
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  checkDependencyWorkflow();
  console.log("One canonical dependency candidate workflow is configured.");
}
