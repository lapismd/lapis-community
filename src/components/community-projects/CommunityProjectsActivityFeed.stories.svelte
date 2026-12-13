<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import {
    expect,
    fireEvent,
    fn,
    userEvent,
    waitFor,
    within,
  } from "storybook/test";

  import {
    createBrowserProjectActivityFilterStore,
    projectActivityFilterStorageKey,
  } from "../../projects/activity-filters.js";
  import type { ProjectForgeActivityItem } from "../../projects/model.js";
  import type { CommunityMemberModel } from "../community-workspace/model.js";
  import CommunityProjectsActivityFeed from "./CommunityProjectsActivityFeed.svelte";
  import "./CommunityProjects.css";

  const owner = "1".repeat(64);
  const projectCoordinate = `30617:${owner}:notes`;
  const sha = "a".repeat(40);
  const operationId = "4cdef".repeat(16);
  const replicaId = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
  const member: CommunityMemberModel = {
    id: owner,
    name: "Maya Chen",
    handle: "@maya",
    initials: "MC",
  };
  const persisted = new Map<string, string>();
  const activity: ProjectForgeActivityItem[] = [
    {
      id: `commit:${projectCoordinate}:${sha}`,
      kind: "commit",
      createdAt: 1_700_000_000,
      actorPubkey: owner,
      action: "pushed a commit to",
      title: "Stay on dest main",
      body: "",
      detail: sha,
      projectCoordinate,
    },
    {
      id: `jj-sync:${"4".repeat(64)}`,
      kind: "commit",
      createdAt: 1_699_000_000,
      actorPubkey: owner,
      action: "published a jj-sync operation in",
      title: operationId,
      body: replicaId,
      detail: "jj-sync",
      projectCoordinate,
    },
  ];
  const virtualActivity: ProjectForgeActivityItem[] = Array.from(
    { length: 160 },
    (_, index) => ({
      id: `activity-row-${index}`,
      kind: index % 3 === 0 ? "task" : index % 3 === 1 ? "review" : "commit",
      createdAt: 1_700_100_000 - index,
      actorPubkey: owner,
      action: index % 3 === 0 ? "updated a task in" : "published activity in",
      title: `Virtual activity ${index + 1}`,
      body:
        index % 5 === 0
          ? "This row has enough supporting prose to exercise the variable row-height estimate."
          : "",
      detail: index % 3 === 2 ? String(index).padStart(40, "a") : undefined,
      projectCoordinate,
      repositoryCoordinate: projectCoordinate,
    }),
  );

  const { Story } = defineMeta({
    title: "Community/Projects/Activity Feed",
    component: CommunityProjectsActivityFeed,
    tags: ["visual-pending"],
    args: {
      activity,
      filterStore: createBrowserProjectActivityFilterStore({
        storage: {
          getItem: () => null,
          setItem: () => undefined,
          removeItem: () => undefined,
        },
      }),
      members: [member],
      projectName: () => "Notes",
      onOpenProject: fn(),
      onOpenItem: fn(),
    },
  });
</script>

<Story
  name="Hash copy and jj-sync chip"
  play={async ({ canvas }) => {
    const actors = await canvas.findAllByRole("button", {
      name: /^View Maya Chen's profile(?:: .*)?$/u,
    });
    for (const actor of actors)
      await expect(
        getComputedStyle(
          actor.querySelector('[data-ui-part="image"]') as HTMLElement,
        ).borderRadius,
      ).toBe("50%");
    const copy = canvas.getByRole("button", {
      name: `Copy full commit ID: ${sha.slice(0, 8)}…${sha.slice(-4)}; ${sha}`,
    });
    await expect(copy).toBeVisible();
    await expect(canvas.queryByText(sha.slice(0, 10))).toBeNull();
    const operation = canvas.getByRole("button", {
      name: `Copy full operation ID: ${operationId.slice(0, 8)}…${operationId.slice(-4)}; ${operationId}`,
    });
    const replica = canvas.getByRole("button", {
      name: `Copy full replica ID: ${replicaId.slice(0, 8)}…${replicaId.slice(-4)}; ${replicaId}`,
    });
    await expect(operation).toBeVisible();
    await expect(replica).toBeVisible();
    await expect(operation.closest("button")).toBe(operation);
    const operationBox = operation.getBoundingClientRect();
    const replicaBox = replica.getBoundingClientRect();
    await expect(replicaBox.left).toBeGreaterThan(operationBox.right);
    await expect(replicaBox.top).toBeCloseTo(operationBox.top, 0);
    const title = operation.closest(
      ".community-projects__activity-title",
    ) as HTMLElement;
    const icon = title.querySelector(":scope > svg") as SVGElement;
    const midpoint = (box: DOMRect) => box.top + box.height / 2;
    await expect(
      Math.abs(midpoint(icon.getBoundingClientRect()) - midpoint(operationBox)),
    ).toBeLessThan(2);
    const group = operation.closest(
      ".community-projects__activity-copy-ids",
    ) as HTMLElement;
    group.style.maxWidth = "7rem";
    const wrappedOperation = operation.getBoundingClientRect();
    const wrappedReplica = replica.getBoundingClientRect();
    await expect(wrappedReplica.top).toBeGreaterThan(wrappedOperation.bottom);
    const sync = canvas.getByText("jj-sync");
    await expect(sync).toHaveAttribute("data-chip-shape", "square");
    await expect(sync).toHaveAttribute("data-chip-variant", "muted");
    await expect(sync.querySelector(".lucide-refresh-cw")).not.toBeNull();
    const row = sync.closest(".community-projects__activity-item");
    await userEvent.hover(row as HTMLElement);
    await expect(getComputedStyle(sync).backgroundColor).toBe(
      getComputedStyle(copy).backgroundColor,
    );
    await expect(getComputedStyle(sync).backgroundColor).not.toBe(
      getComputedStyle(row as HTMLElement).backgroundColor,
    );
  }}
/>

<Story
  name="Filters relay event types"
  args={{
    activity: [
      ...activity,
      {
        id: "task:1",
        kind: "task",
        createdAt: 1_700_000_100,
        actorPubkey: owner,
        action: "created a task in",
        title: "Ship the filter",
        body: "",
        projectCoordinate,
      },
    ],
    filterStore: createBrowserProjectActivityFilterStore({
      storage: {
        getItem: () => null,
        setItem: (key, value) => persisted.set(key, value),
        removeItem: (key) => persisted.delete(key),
      },
    }),
    members: [member],
    projectName: () => "Notes",
    onOpenProject: fn(),
    onOpenItem: fn(),
  }}
  play={async ({ canvas, canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    await expect(await canvas.findByText("Ship the filter")).toBeVisible();
    await expect(canvas.getByText("Stay on dest main")).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter activity" }),
    );
    const trigger = canvas.getByRole("button", { name: "Filter activity" });
    await expect(trigger).toHaveAttribute("data-variant", "ghost");
    await userEvent.click(
      page.getByRole("option", { name: /Tasks Kind 1621/u }),
    );
    await expect(canvas.getByText("Ship the filter")).toBeVisible();
    await expect(canvas.queryByText("Stay on dest main")).toBeNull();
    await userEvent.click(page.getByRole("option", { name: /Commits/u }));
    await expect(canvas.getByText("Ship the filter")).toBeVisible();
    await expect(canvas.getByText("Stay on dest main")).toBeVisible();
    await expect(trigger).toHaveAttribute("data-variant", "default");
    await expect(
      persisted.get(projectActivityFilterStorageKey("projects")),
    ).toContain("task");
    await expect(
      persisted.get(projectActivityFilterStorageKey("projects")),
    ).toContain("commit");
  }}
/>

<Story
  name="Initial Activity loading"
  args={{ loading: true, activity: [] }}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { name: "Projects Activity" }),
    ).toBeVisible();
    const skeleton = canvas.getByRole("status", {
      name: "Loading project activity",
    });
    await expect(skeleton).toBeVisible();
    await expect(skeleton).toHaveAttribute("data-layout", "timeline");
    await expect(
      canvas.queryByText("No project activity yet."),
    ).not.toBeInTheDocument();
  }}
/>

<Story
  name="Refresh retains Activity"
  args={{ loading: true }}
  play={async ({ canvas }) => {
    await expect(await canvas.findByText("Stay on dest main")).toBeVisible();
    await expect(
      canvas.queryByRole("status", { name: "Loading project activity" }),
    ).not.toBeInTheDocument();
  }}
/>

<Story
  name="Virtualized Activity row window"
  args={{
    activity: virtualActivity,
    filterStore: createBrowserProjectActivityFilterStore({
      storage: {
        getItem: () => null,
        setItem: () => undefined,
        removeItem: () => undefined,
      },
    }),
    hasMore: true,
    onLoadMore: fn(),
  }}
  play={async ({ args, canvas, canvasElement }) => {
    await expect(await canvas.findByText("Virtual activity 1")).toBeVisible();
    const viewport = canvasElement.querySelector<HTMLElement>(
      '[data-story-part="bounded-scroll"]',
    );
    if (!viewport) throw new Error("Missing bounded scroll story host");
    await waitFor(() => {
      const rows = viewport.querySelectorAll('[data-ui-part="virtual-row"]');
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.length).toBeLessThan(48);
    });
    viewport.scrollTop = viewport.scrollHeight;
    await fireEvent.scroll(viewport);
    await waitFor(() => expect(args.onLoadMore).toHaveBeenCalled());
  }}
>
  {#snippet template(args)}
    <div
      data-story-part="bounded-scroll"
      style="height: 320px; overflow: auto; border: 1px solid var(--border); border-radius: 0.75rem;"
    >
      <CommunityProjectsActivityFeed {...args} />
    </div>
  {/snippet}
</Story>
