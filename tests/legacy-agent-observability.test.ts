import { registerLegacyAgentObservabilityContract } from "../src/testing/legacy-agent-observability-contract.docker.js";

const relayUrl = process.env.COMMUNITY_LEGACY_AGENT_RELAY_URL;
if (!relayUrl) throw new Error("Explicit legacy relay target required");
registerLegacyAgentObservabilityContract(relayUrl);
