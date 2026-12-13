import { expect, it, vi } from "vitest";
import {
  storybookBrowserEnvironment,
  runStorybookTests,
} from "./storybook-browser-process.mjs";

it("sets a finite collection threshold above total capacity and keeps unrelated environment", () => {
  const stats = vi.fn(() => ({ blocks: 1234567, bsize: 4096 }));
  const env = {
    TMPDIR: "/custom-tmp",
    DEBUG: "vitest:browser:gc",
    VITEST_CHROMIUM_GC_FORCE: "",
    VITEST_CHROMIUM_GC_DISK_THRESHOLD_GB: "0",
  };
  const result = storybookBrowserEnvironment(env, stats);
  expect(stats).toHaveBeenCalledWith("/custom-tmp");
  expect(result.DEBUG).toBe(env.DEBUG);
  expect(result.VITEST_CHROMIUM_GC_FORCE).toBe("1");
  expect(
    Number(result.VITEST_CHROMIUM_GC_DISK_THRESHOLD_GB) * 1024 ** 3,
  ).toBeGreaterThan(1234567 * 4096);
  expect(
    Number.isFinite(Number(result.VITEST_CHROMIUM_GC_DISK_THRESHOLD_GB)),
  ).toBe(true);
  expect(env.VITEST_CHROMIUM_GC_FORCE).toBe("");
});
it("uses the same /tmp fallback as pinned Vitest and rejects invalid capacity", () => {
  const stats = vi.fn(() => ({ blocks: 1, bsize: 4096 }));
  storybookBrowserEnvironment({}, stats);
  expect(stats).toHaveBeenCalledWith("/tmp");
  for (const blocks of [0, -1, Infinity, NaN, Number.MAX_SAFE_INTEGER])
    expect(() =>
      storybookBrowserEnvironment({}, () => ({ blocks, bsize: 4096 })),
    ).toThrow("capacity");
});
it("retains exact focused targets, diagnostics and process failure results", () => {
  const result = { status: 7 };
  const run = vi.fn(() => result);
  expect(
    runStorybookTests(["--maxWorkers=1", "specific.stories.svelte"], run),
  ).toBe(result);
  expect(run.mock.calls[0][1].slice(1)).toEqual([
    "run",
    "--project",
    "storybook",
    "--maxWorkers=1",
    "specific.stories.svelte",
  ]);
  expect(run.mock.calls[0][2].stdio).toBe("inherit");
  expect(run.mock.calls[0][2].env.VITEST_CHROMIUM_GC_FORCE).toBe("1");
});
