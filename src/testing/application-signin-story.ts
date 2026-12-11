import { expect, waitFor, within } from "storybook/test";
import { connectedApplicationInStory } from "../components/community-application/application-story-readiness.js";

export async function linkedSignerNavigation({
  canvas,
  canvasElement,
}: {
  canvasElement: HTMLElement;
  canvas: ReturnType<typeof within>;
}) {
  const application = await connectedApplicationInStory(canvasElement);
  await waitFor(() =>
    expect(canvas.getByText("Reconnect your Nostr signer")).toBeVisible(),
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
    canvas.getByRole("button", { name: "Reconnect signer" }),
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
