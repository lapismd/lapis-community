import { expectStoryVisible } from "../components/story-visibility.js";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { connectedApplicationInStory } from "../components/community-application/application-story-readiness.js";

export async function linkedSignerNavigation({
  canvas,
  canvasElement,
}: {
  canvasElement: HTMLElement;
  canvas: ReturnType<typeof within>;
}) {
  const application = await connectedApplicationInStory(canvasElement);
  const body = within(canvasElement.ownerDocument.body);
  await waitFor(
    () => expect(body.getByText("Reconnect your Nostr signer")).toBeVisible(),
    { timeout: 15_000 },
  );
  if (application.dataset.displayMode === "mobile") {
    const toggle = canvas.getByRole("button", {
      name: "Open navigation sidebar",
    });
    await expect(toggle).toBeVisible();
    await expect(toggle.closest('[data-ui-part="toolbar"]')).toHaveAttribute(
      "role",
      "group",
    );
  } else {
    await expect(
      canvas.getByRole("navigation", { name: "Application navigation" }),
    ).toBeVisible();
  }
  await expect(
    pageBannerLandmarks(canvas.queryAllByRole("banner")).length,
  ).toBeLessThanOrEqual(1);
  await expect(
    body.getByRole("button", { name: "Reconnect signer" }),
  ).toBeEnabled();
}

/** Testing Library includes native headers even inside sectioning content. */
function pageBannerLandmarks(headers: readonly HTMLElement[]): HTMLElement[] {
  return headers.filter(
    (header) =>
      header.getAttribute("role") === "banner" ||
      !header.closest("article, aside, main, nav, section"),
  );
}

export async function dismissedSignerToastNavigation({
  canvas,
  canvasElement,
}: {
  canvas: ReturnType<typeof within>;
  canvasElement: HTMLElement;
}) {
  await connectedApplicationInStory(canvasElement);
  const body = within(canvasElement.ownerDocument.body);
  await waitFor(
    () => expect(body.getByText("Reconnect your Nostr signer")).toBeVisible(),
    { timeout: 15_000 },
  );
  await userEvent.click(body.getByRole("button", { name: "Close toast" }));
  await waitFor(() =>
    expect(
      body.queryByText("Reconnect your Nostr signer"),
    ).not.toBeInTheDocument(),
  );
  await userEvent.click(canvas.getByRole("tab", { name: /^Agents/u }));
  await userEvent.click(canvas.getByRole("tab", { name: "Everyone" }));
  await expect(
    body.queryByText("Reconnect your Nostr signer"),
  ).not.toBeInTheDocument();
  const profile = canvas.getByRole("button", {
    name: /^Open profile menu for GitHub Member(?:: .*)?$/u,
  });
  await expect(profile).toHaveTextContent("Sign in");
  await userEvent.click(profile);
  const overlay = within(canvasElement.ownerDocument.body);
  await userEvent.click(overlay.getByRole("menuitem", { name: /^Sign in$/u }));
  const dialog = await overlay.findByRole("dialog", {
    name: "Sign in to Community",
  });
  await expectStoryVisible(
    within(dialog).getByRole("button", { name: /Browser extension/u }),
  );
}
