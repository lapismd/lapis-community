import type { QueryClient } from "@tanstack/svelte-query";
import { createCommunityQueryClient } from "./project-query-client.js";

/** Rotate private query caches without destroying unrelated application owners. */
export function createScopedProjectQueryClients(
  createClient: () => QueryClient = createCommunityQueryClient,
) {
  let client = createClient();
  let scope: string | undefined;
  let mounted = false;
  let disposed = false;
  const requireActive = () => {
    if (disposed) throw new Error("Project query ownership is disposed");
  };
  return {
    get current() {
      return client;
    },
    select(nextScope: string): QueryClient {
      requireActive();
      if (scope === nextScope) return client;
      if (scope === undefined) {
        scope = nextScope;
        return client;
      }
      const previous = client;
      client = createClient();
      scope = nextScope;
      if (mounted) {
        previous.unmount();
        client.mount();
      }
      previous.clear();
      return client;
    },
    mount(): void {
      requireActive();
      if (mounted) return;
      mounted = true;
      client.mount();
    },
    dispose(): void {
      if (disposed) return;
      disposed = true;
      if (mounted) client.unmount();
      client.clear();
    },
  };
}
