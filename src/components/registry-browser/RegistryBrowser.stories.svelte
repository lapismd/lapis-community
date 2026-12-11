<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent, waitFor, within } from "storybook/test";

  import RegistryBrowser from "./RegistryBrowser.svelte";
  import RegistryBrowserCommunityStoryHarness from "./RegistryBrowserCommunityStoryHarness.svelte";
  import RegistryBrowserStoryHarness from "./RegistryBrowserStoryHarness.svelte";

  const { Story } = defineMeta({
    title: "Community/Registry/Browser",
    component: RegistryBrowser,
    tags: ["visual-pending"],
    parameters: {
      layout: "fullscreen",
      docs: {
        story: { inline: false, iframeHeight: 760 },
        source: {
          language: "svelte",
          code: `<RegistryBrowser {source} bind:route {installActions} onRouteChange={syncHistory} onInstall={installPlugin} />`,
        },
      },
    },
  });
</script>

<Story
  name="Loading skeleton"
  play={async ({ canvas, canvasElement }) => {
    await expect(
      await canvas.findByRole("status", {
        name: "Loading the plugin registry",
      }),
    ).toBeVisible();
    await expect(
      canvasElement.querySelectorAll('[data-ui-component="skeleton"]').length,
    ).toBeGreaterThan(8);
    await expect(
      canvasElement.querySelector(".lucide-loader-circle"),
    ).toBeNull();
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness sourceMode="loading" />
  {/snippet}
</Story>

<Story
  name="Routed reviews controller"
  play={async ({ canvas, canvasElement }) => {
    const story = await canvas.findByTestId(
      "registry-browser-community-story",
      {},
      { timeout: 10_000 },
    );
    await expect(story).toHaveAttribute("data-route", "reviews");
    await expect(
      await canvas.findByRole(
        "region",
        { name: "AI Assistant community discussion" },
        { timeout: 15_000 },
      ),
    ).toBeVisible();
    await expect(
      await canvas.findByText(/Reply 41:/u, {}, { timeout: 15_000 }),
    ).toBeVisible();
    const summary = canvasElement.querySelector(".topic-summary");
    const toolbar = canvasElement.querySelector(
      ".registry-browser__toolbar--with-summary",
    );
    await expect(summary).not.toBeNull();
    await expect(toolbar).not.toBeNull();
    await expect(toolbar?.contains(summary)).toBe(true);
    await expect(
      canvasElement.querySelector(".registry-browser__reviews .topic-summary"),
    ).toBeNull();
    const discussionCard = canvasElement.querySelector<HTMLElement>(
      ".registry-browser__reviews .community-card",
    );
    await expect(discussionCard).not.toBeNull();
    await expect(getComputedStyle(discussionCard!).backgroundColor).toBe(
      "rgba(0, 0, 0, 0)",
    );
    await expect(getComputedStyle(discussionCard!).borderTopWidth).toBe("0px");
    await expect(getComputedStyle(discussionCard!).boxShadow).toBe("none");
    await expect(
      await canvas.findByRole(
        "heading",
        { name: "New & Unread Topics" },
        { timeout: 15_000 },
      ),
    ).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: /Suggested Registry topic 2/u }),
    ).toBeVisible();
    const suggestions = await canvas.findByRole(
      "region",
      { name: "New & Unread topics" },
      { timeout: 15_000 },
    );
    await expect(within(suggestions).getByText("Replies")).toBeVisible();
    await expect(within(suggestions).getByText("Activity")).toBeVisible();
    await expect(
      within(suggestions).queryByRole("button", { name: / menu$/u }),
    ).not.toBeInTheDocument();
    await expect(
      canvas.queryByText("Community discussion about AI Assistant."),
    ).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Details" }));
    await waitFor(() => expect(story).toHaveAttribute("data-route", "details"));
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    await expect(canvas.queryByText(/Reply 41:/u)).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: /Reviews/u }));
    await waitFor(() => expect(story).toHaveAttribute("data-route", "reviews"));
    await expect(canvas.getByText(/Reply 41:/u)).toBeVisible();
    await expect(
      canvas.queryByRole("status", { name: "Loading discussion posts" }),
    ).not.toBeInTheDocument();
  }}
>
  {#snippet template()}
    <RegistryBrowserCommunityStoryHarness />
  {/snippet}
</Story>

<Story
  name="Routed reviews mobile"
  globals={{ viewport: { value: "mobile2", isRotated: false } }}
  play={async ({ canvas }) => {
    await expect(
      await canvas.findByRole(
        "region",
        { name: "AI Assistant community discussion" },
        { timeout: 15_000 },
      ),
    ).toBeVisible();
    await expect(
      await canvas.findByText(/Reply 41:/u, {}, { timeout: 15_000 }),
    ).toBeVisible();
  }}
>
  {#snippet template()}
    <RegistryBrowserCommunityStoryHarness />
  {/snippet}
</Story>

<Story
  name="Routed reviews dark"
  globals={{ colorMode: "dark" }}
  play={async ({ canvas }) => {
    await expect(
      await canvas.findByRole(
        "region",
        { name: "AI Assistant community discussion" },
        { timeout: 15_000 },
      ),
    ).toBeVisible();
    await expect(
      await canvas.findByText(/Reply 41:/u, {}, { timeout: 15_000 }),
    ).toBeVisible();
  }}
>
  {#snippet template()}
    <RegistryBrowserCommunityStoryHarness />
  {/snippet}
</Story>

<Story
  name="Cached registry notice"
  play={async ({ canvas }) => {
    const status = await canvas.findByRole("status");
    await expect(status).toHaveTextContent(
      "Showing a verified cached registry.",
    );
    await expect(
      canvas.getByText("The registry relay is unavailable."),
    ).toBeVisible();
    const refresh = canvas.getByRole("button", { name: "Refresh registry" });
    await expect(refresh).toBeVisible();
    await expect(refresh).toHaveTextContent("");
    const toolbar = status.closest<HTMLElement>('[data-ui-part="toolbar"]');
    await expect(toolbar).not.toBeNull();
    await expect(status.getBoundingClientRect().left).toBe(
      toolbar!.getBoundingClientRect().left,
    );
    await expect(status.getBoundingClientRect().right).toBe(
      toolbar!.getBoundingClientRect().right,
    );
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness sourceMode="cached" />
  {/snippet}
</Story>

<Story
  name="Cached registry while relay loads"
  play={async ({ canvas, canvasElement }) => {
    await expect(
      await canvas.findByText("Showing a verified cached registry."),
    ).toBeVisible();
    await expect(
      canvas.getByText("Checking the registry relay for updates."),
    ).toBeVisible();
    await userEvent.click(
      canvas.getAllByRole("link", { name: /^AI Assistant(?:\s|$)/u })[0]!,
    );
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    const status = canvas
      .getByText("Showing a verified cached registry.")
      .closest<HTMLElement>('[role="status"]');
    const breadcrumb = canvas.getByRole("navigation", {
      name: "breadcrumb",
    });
    await expect(status).not.toBeNull();
    const toolbar = status!.closest<HTMLElement>('[data-ui-part="toolbar"]');
    await expect(toolbar).not.toBeNull();
    await expect(status!.getBoundingClientRect().left).toBe(
      toolbar!.getBoundingClientRect().left,
    );
    await expect(status!.getBoundingClientRect().right).toBe(
      toolbar!.getBoundingClientRect().right,
    );
    await expect(
      status!.compareDocumentPosition(breadcrumb) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).not.toBe(0);
    await expect(
      canvasElement.querySelectorAll('[data-ui-part="toolbar"]'),
    ).toHaveLength(1);
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness sourceMode="refreshing-cache" />
  {/snippet}
</Story>

<Story
  name="Discovery to detail with discussion"
  play={async ({ canvas }) => {
    await expect(
      canvas.queryByRole("navigation", { name: "breadcrumb" }),
    ).not.toBeInTheDocument();
    await expect(
      await canvas.findByRole("heading", { name: "Make Lapis Notes yours." }),
    ).toBeVisible();
    await userEvent.click(
      canvas.getAllByRole("link", { name: /^AI Assistant(?:\s|$)/u })[0]!,
    );
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    await expect(
      canvas.queryByText("Seeded registry discussion"),
    ).not.toBeInTheDocument();
    await expect(
      canvas.getByRole("group", { name: "Plugin reactions and reviews" }),
    ).toBeVisible();
    const breadcrumb = canvas.getByRole("navigation", { name: "breadcrumb" });
    await expect(
      breadcrumb.querySelector('[data-ui-part="breadcrumb-separator"]'),
    ).toHaveTextContent("");
    await expect(
      breadcrumb.querySelector('[data-ui-part="breadcrumb-separator"] svg'),
    ).not.toBeNull();
    await expect(
      breadcrumb.querySelector(
        '[data-ui-part="breadcrumb-separator"] svg.lucide-chevron-right',
      ),
    ).not.toBeNull();
    await expect(canvas.getByRole("link", { name: "Registry" })).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Install in Lapis" }),
    );
    await expect(
      canvas.getByRole("button", { name: "Installed" }),
    ).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: /Reviews/u }));
    await expect(
      await canvas.findByRole("region", {
        name: "AI Assistant reactions and reviews",
      }),
    ).toBeVisible();
    await expect(
      canvas.queryByText("Community discussion about AI Assistant."),
    ).not.toBeInTheDocument();
    await expect(
      (await canvas.findAllByText("Seeded registry discussion"))[0],
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "AI Assistant" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("link", { name: "AI Assistant" }));
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("link", { name: "Registry" }));
    await expect(
      await canvas.findByRole("heading", { name: "Make Lapis Notes yours." }),
    ).toBeVisible();
    await expect(
      canvas.queryByRole("navigation", { name: "breadcrumb" }),
    ).not.toBeInTheDocument();
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness />
  {/snippet}
</Story>

<Story
  name="Directory state and detail cache"
  play={async ({ canvas }) => {
    const search = await canvas.findByRole("textbox", {
      name: "Search registry plugins",
    });
    await userEvent.type(search, "AI");
    await userEvent.click(
      canvas.getByRole("link", { name: /^AI Assistant(?:\s|$)/u }),
    );
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("link", { name: "Plugins" }));
    await expect(
      await canvas.findByRole("textbox", { name: "Search registry plugins" }),
    ).toHaveValue("AI");
    await userEvent.click(
      canvas.getByRole("link", { name: /^AI Assistant(?:\s|$)/u }),
    );
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    await expect(
      canvas.queryByText("Seeded registry discussion"),
    ).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Desktop" }));
    await expect(await canvas.findByText("8 results")).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: /Desktop/u, pressed: true }),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole("link", { name: /^AI Assistant(?:\s|$)/u }),
    );
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "AI" }));
    await expect(await canvas.findByText("1 result")).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: /AI/u, pressed: true }),
    ).toBeVisible();
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness initialRoute={{ page: "directory" }} />
  {/snippet}
</Story>

<Story
  name="Cached registry refresh"
  play={async ({ canvas }) => {
    await expect(
      await canvas.findByText("Showing a verified cached registry."),
    ).toBeVisible();
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Install unavailable" }),
    ).toBeDisabled();
    await userEvent.click(
      canvas.getByRole("button", { name: "Refresh registry" }),
    );
    await expect(
      canvas.queryByText("Showing a verified cached registry."),
    ).not.toBeInTheDocument();
    await expect(
      canvas.getByRole("button", { name: "Install in Lapis" }),
    ).toBeEnabled();
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness
      initialRoute={{ page: "plugin", pluginId: "ai" }}
      sourceMode="cached"
    />
  {/snippet}
</Story>

<Story
  name="Pinned historical release"
  play={async ({ canvas, canvasElement }) => {
    const story = await canvas.findByTestId("registry-browser-story");
    await expect(story).toHaveAttribute("data-version", "0.9.0");
    await expect(
      await canvas.findByRole("heading", { name: "AI Assistant", level: 1 }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("combobox", { name: "Select plugin version" }),
    ).toHaveTextContent("0.9.0 Historical");
    await userEvent.click(
      canvas.getByRole("button", { name: "Install in Lapis" }),
    );
    const page = within(canvasElement.ownerDocument.body);
    const dialog = page.getByRole("alertdialog", {
      name: "Install historical release?",
    });
    await expect(dialog).toBeVisible();
    await expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(448);
    await expect(dialog.getBoundingClientRect().width).toBeLessThan(
      canvasElement.ownerDocument.documentElement.clientWidth,
    );
    await expect(
      page.getByText(/current trusted release is 1\.4\.0/u),
    ).toBeVisible();
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness
      initialRoute={{ page: "plugin", pluginId: "ai", version: "0.9.0" }}
    />
  {/snippet}
</Story>

<Story
  name="Unavailable pinned release"
  play={async ({ canvas }) => {
    await expect(
      await canvas.findByText(
        "Plugin version unavailable",
        {},
        { timeout: 5_000 },
      ),
    ).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Open current trusted release" }),
    ).toBeVisible();
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness
      initialRoute={{ page: "plugin", pluginId: "ai", version: "9.9.9" }}
    />
  {/snippet}
</Story>

<Story
  name="Pinned release reviews"
  play={async ({ canvas }) => {
    const story = await canvas.findByTestId("registry-browser-story");
    await expect(story).toHaveAttribute("data-version", "0.9.0");
    await expect(story).toHaveAttribute("data-view", "reviews");
    await userEvent.click(canvas.getByRole("button", { name: "Details" }));
    await waitFor(() => expect(story).toHaveAttribute("data-view", "details"));
    await expect(story).toHaveAttribute("data-version", "0.9.0");
    await userEvent.click(canvas.getByRole("button", { name: /Reviews/u }));
    await waitFor(() => expect(story).toHaveAttribute("data-view", "reviews"));
    await expect(story).toHaveAttribute("data-version", "0.9.0");
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness
      initialRoute={{
        page: "plugin",
        pluginId: "ai",
        version: "0.9.0",
        view: "reviews",
      }}
    />
  {/snippet}
</Story>

<Story
  name="Rollback trust recovery"
  play={async ({ canvas, canvasElement }) => {
    const story = await canvas.findByTestId("registry-browser-story");
    await userEvent.click(
      await canvas.findByRole("button", { name: "Reset trust history" }),
    );
    const page = within(canvasElement.ownerDocument.body);
    await expect(
      page.getByRole("alertdialog", { name: "Reset Registry trust history?" }),
    ).toBeVisible();
    const dialog = page.getByRole("alertdialog", {
      name: "Reset Registry trust history?",
    });
    await expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(448);
    await expect(dialog.getBoundingClientRect().width).toBeLessThan(
      canvasElement.ownerDocument.documentElement.clientWidth,
    );
    const destructiveProbe = canvasElement.ownerDocument.createElement("span");
    destructiveProbe.style.color = "var(--destructive)";
    canvasElement.ownerDocument.body.append(destructiveProbe);
    const destructiveColor = getComputedStyle(destructiveProbe).color;
    destructiveProbe.remove();
    await expect(
      getComputedStyle(
        within(dialog).getByRole("button", { name: "Reset trust history" }),
      ).backgroundColor,
    ).toBe(destructiveColor);
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Reset trust history" }),
    );
    await waitFor(() =>
      expect(story).toHaveAttribute("data-trust-resets", "1"),
    );
    await expect(
      canvas.queryByText(
        "The Registry relay returned an older trusted checkpoint.",
      ),
    ).not.toBeInTheDocument();
  }}
>
  {#snippet template()}
    <RegistryBrowserStoryHarness
      initialRoute={{ page: "plugin", pluginId: "ai" }}
      sourceMode="rollback"
    />
  {/snippet}
</Story>
