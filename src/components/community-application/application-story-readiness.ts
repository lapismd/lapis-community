import { expect, waitFor, within } from "storybook/test";

/** Reacquire the owned root after shell topology changes during connection. */
export async function connectedApplicationInStory(
  canvasElement: HTMLElement,
  selector?: string,
) {
  return applicationWithAttributeInStory(
    canvasElement,
    "data-community-status",
    "connected",
    15_000,
    selector,
  );
}

export async function applicationWithAttributeInStory(
  canvasElement: HTMLElement,
  attribute: string,
  value: string,
  timeout = 15_000,
  selector?: string,
) {
  const canvas = within(canvasElement);
  let application: HTMLElement;
  await waitFor(
    () => {
      application = selector
        ? canvasElement.querySelector<HTMLElement>(selector)!
        : canvas.getByTestId("full-community-application");
      expect(application).toHaveAttribute(attribute, value);
    },
    { timeout },
  );
  return application!;
}
