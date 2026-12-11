import { expect, waitFor, within } from "storybook/test";

/** Reacquire the owned root after shell topology changes during connection. */
export async function connectedApplicationInStory(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  let application: HTMLElement;
  await waitFor(
    () => {
      application = canvas.getByTestId("full-community-application");
      expect(application).toHaveAttribute("data-community-status", "connected");
    },
    { timeout: 15_000 },
  );
  return application!;
}
