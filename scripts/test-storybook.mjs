import { runStorybookTests } from "./storybook-browser-process.mjs";

const result = runStorybookTests(process.argv.slice(2));
if (result.error) console.error(result.error.message);
process.exitCode = result.error || result.signal ? 1 : (result.status ?? 1);
