import { QueryClient } from "@tanstack/svelte-query";
import { expect, it, vi } from "vitest";
import { createScopedProjectQueryClients } from "./scoped-project-query-clients.js";

it("retains one query owner for repeated reads in the same identity scope", () => {
  const owner = createScopedProjectQueryClients();
  const initial = owner.current;
  initial.setQueryData(["private"], "alice data");
  expect(owner.select("alice")).toBe(initial);
  expect(owner.select("alice").getQueryData(["private"])).toBe("alice data");
  owner.dispose();
});
it("a new scope gets a distinct empty client and removes the old private cache", () => {
  const owner = createScopedProjectQueryClients();
  const previous = owner.select("alice");
  previous.setQueryData(["private"], "alice data");
  const current = owner.select("bob");
  expect(current).not.toBe(previous);
  expect(current.getQueryData(["private"])).toBeUndefined();
  expect(previous.getQueryCache().getAll()).toHaveLength(0);
  owner.dispose();
});
it("cancels old reads so late completion cannot enter the new identity cache", async () => {
  const owner = createScopedProjectQueryClients();
  const previous = owner.select("alice");
  let finish!: (value: string) => void;
  let aborted = false;
  const pending = previous
    .fetchQuery({
      queryKey: ["private"],
      queryFn: ({ signal }) => {
        signal.addEventListener("abort", () => {
          aborted = true;
        });
        return new Promise<string>((resolve) => {
          finish = resolve;
        });
      },
    })
    .catch((error) => error);
  const current = owner.select("bob");
  expect(aborted).toBe(true);
  finish("late alice data");
  await pending;
  expect(previous.getQueryCache().getAll()).toHaveLength(0);
  expect(current.getQueryCache().getAll()).toHaveLength(0);
  owner.dispose();
});
it("mounts and releases only the owned clients exactly once", () => {
  const clients: QueryClient[] = [];
  const owner = createScopedProjectQueryClients(() => {
    const client = new QueryClient();
    vi.spyOn(client, "mount");
    vi.spyOn(client, "unmount");
    clients.push(client);
    return client;
  });
  owner.select("alice");
  owner.mount();
  owner.mount();
  owner.select("bob");
  owner.dispose();
  owner.dispose();
  expect(clients).toHaveLength(2);
  for (const client of clients) {
    expect(client.mount).toHaveBeenCalledTimes(1);
    expect(client.unmount).toHaveBeenCalledTimes(1);
  }
  expect(() => owner.select("alice")).toThrow(/disposed/);
  expect(() => owner.mount()).toThrow(/disposed/);
});
