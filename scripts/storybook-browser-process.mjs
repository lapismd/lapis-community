import { spawnSync } from "node:child_process";
import { statfsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const vitest = path.join(
  path.dirname(require.resolve("vitest/package.json")),
  "vitest.mjs",
);

export function storybookBrowserEnvironment(
  env = process.env,
  stats = statfsSync,
) {
  const { blocks, bsize } = stats(env.TMPDIR || "/tmp");
  const total = blocks * bsize;
  if (!Number.isSafeInteger(total) || total <= 0)
    throw new Error(
      "Temporary filesystem capacity must be a positive safe integer",
    );
  return {
    ...env,
    VITEST_CHROMIUM_GC_FORCE: "1",
    VITEST_CHROMIUM_GC_DISK_THRESHOLD_GB: String(
      Math.ceil(total / 1024 ** 3) + 1,
    ),
  };
}

export function runStorybookTests(args, run = spawnSync) {
  return run(
    process.execPath,
    [vitest, "run", "--project", "storybook", ...args],
    {
      cwd: root,
      env: storybookBrowserEnvironment(),
      stdio: "inherit",
    },
  );
}
