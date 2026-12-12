import { expect, userEvent, within } from "storybook/test";

export async function expectFullCanvasWidth(canvasElement: HTMLElement) {
  const disclosure = canvasElement.querySelector<HTMLElement>(
    '[data-ui-part="registry-release-disclosure"]',
  );
  if (disclosure === null) {
    throw new Error("Expected the release disclosure");
  }
  const rootStyle = getComputedStyle(canvasElement);
  const availableWidth =
    canvasElement.clientWidth -
    Number.parseFloat(rootStyle.paddingLeft) -
    Number.parseFloat(rootStyle.paddingRight);
  await expect(disclosure.getBoundingClientRect().width).toBeCloseTo(
    availableWidth,
    0,
  );
}

export async function expand({
  canvas,
  canvasElement,
}: {
  canvas: ReturnType<typeof within>;
  canvasElement: HTMLElement;
}) {
  await expectFullCanvasWidth(canvasElement);
  await userEvent.click(
    await canvas.findByRole("button", { name: /1\.4\.0/u }),
  );
  await expectFullCanvasWidth(canvasElement);
}
