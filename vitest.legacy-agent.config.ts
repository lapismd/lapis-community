import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vitest/config";

const target = process.env.COMMUNITY_LEGACY_AGENT_RELAY_URL;
if (!target)
  throw new Error(
    "Legacy observability acceptance requires COMMUNITY_LEGACY_AGENT_RELAY_URL",
  );
const url = new URL(target);
if (
  !["ws:", "wss:"].includes(url.protocol) ||
  url.username ||
  url.password ||
  (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) &&
    !url.hostname.endsWith(".localhost"))
) {
  throw new Error(
    "Legacy observability acceptance requires an explicit loopback relay",
  );
}
export default defineConfig({
  plugins: [svelte()],
  test: {
    environment: "node",
    include: ["tests/legacy-agent-observability.test.ts"],
  },
});
