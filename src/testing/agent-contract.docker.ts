import { describe, expect, it, vi } from "vitest";
import { createCommunityAgentSession } from "../community/agent-session.js";
import { createWebSocketCommunityRelayFactory } from "../nostr/index.js";
import { createCommunityStoryRuntime } from "./community-test-runtime.js";

export function registerAgentDockerContract(relayUrl: string): void {
  describe("Current lean relay agent capability boundary", () => {
    async function withSession(
      run: (
        session: ReturnType<typeof createCommunityAgentSession>,
        published: ReturnType<typeof vi.fn>,
        owner: string,
      ) => Promise<void>,
    ) {
      const runtime = await createCommunityStoryRuntime({
        backend: "docker",
        relayUrl,
        namespace: `lean-agent-${crypto.randomUUID()}`,
      });
      const relay = createWebSocketCommunityRelayFactory().create(relayUrl);
      const published = vi.fn(relay.publish.bind(relay));
      relay.publish = published;
      const session = createCommunityAgentSession({
        scope: runtime.scenario.scope,
        identity: runtime.scenario.operator,
        relay,
        authenticate: async () => undefined,
      });
      try {
        await run(
          session,
          published,
          await runtime.scenario.operator.getPublicKey(),
        );
      } finally {
        relay.close();
        runtime.dispose();
      }
    }

    it("does not advertise retired observability, runtime snapshots or managed agents", async () => {
      await withSession(async (session) => {
        const directory = await session.loadDirectory();
        expect(directory.capabilities).toMatchObject({
          directory: true,
          presence: true,
          activity: false,
        });
        expect(directory.capabilities.managedAgents).toBeUndefined();
        expect(directory.capabilities.runtimeSnapshots).toBeUndefined();
      });
    });

    it("refuses managed provisioning and replacement before publishing", async () => {
      await withSession(async (session, published, owner) => {
        await expect(
          session.createManagedAgent!({
            personaSlug: "unavailable-runtime",
            displayName: "Unavailable runtime",
            nameMode: "inherited",
          }),
        ).rejects.toThrow(
          "Managed agent creation is unavailable on this relay",
        );
        await expect(
          session.createManagedAgentReplacement!(owner),
        ).rejects.toThrow(
          "Managed controller setup is unavailable on this relay",
        );
        expect(published).not.toHaveBeenCalled();
      });
    });
  });
}
