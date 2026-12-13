import { expect, userEvent, waitFor, within } from "storybook/test";

export async function composerLayoutContract({
  canvas,
  canvasElement,
}: {
  canvas: ReturnType<typeof within>;
  canvasElement: HTMLElement;
}) {
  const editor = canvas.getByRole("textbox", { name: "Markdown editor" });
  const scrollArea = canvasElement.querySelector<HTMLElement>(
    ".community-chat-composer__editor-scroll-area",
  );
  const viewport = scrollArea?.querySelector<HTMLElement>(
    ':scope > [data-ui-part="scroll-area-viewport"]',
  );
  await expect(scrollArea).toHaveAttribute("data-ui-component", "scroll-area");
  await expect(viewport).not.toBeNull();
  await expect(viewport!.scrollHeight).toBe(viewport!.clientHeight);

  await userEvent.click(editor);
  const cursor = await waitFor(() => {
    const cursor = canvasElement.querySelector<HTMLElement>(".cm-cursor");
    expect(cursor).not.toBeNull();
    return cursor!;
  });
  await expect(
    Number.parseFloat(getComputedStyle(cursor!).borderInlineStartWidth),
  ).toBeGreaterThanOrEqual(1.9);
  await userEvent.keyboard("{End}{Shift>}{Enter}{/Shift}eight");
  await waitFor(() =>
    expect(viewport!.scrollHeight).toBeGreaterThan(viewport!.clientHeight),
  );
  await waitFor(() =>
    expect(
      scrollArea?.querySelector('[data-ui-part="scroll-area-scrollbar"]'),
    ).not.toBeNull(),
  );
}
