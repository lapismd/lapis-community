import { expect, waitFor } from "storybook/test";

/** Assert visibility after the public popup's finite opening transition. */
export async function expectStoryVisible(
  element: Element | null | Promise<Element | null>,
): Promise<void> {
  const target = await element;
  await waitFor(() => expect(target).toBeVisible());
}
