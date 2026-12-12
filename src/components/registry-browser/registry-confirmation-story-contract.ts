import { expect } from "storybook/test";
import { expectStoryVisible } from "../story-visibility.js";

/** Public confirmation entry and compact viewport geometry remain required. */
export async function expectCompactConfirmation(
  dialog: HTMLElement,
  document: Document,
) {
  await expectStoryVisible(dialog);
  await expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(448);
  await expect(dialog.getBoundingClientRect().width).toBeLessThan(
    document.documentElement.clientWidth,
  );
}
