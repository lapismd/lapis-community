import { expect, userEvent, within } from "storybook/test";
import { expectStoryVisible } from "../story-visibility.js";

export async function playCreateManagedAgent({
  canvas,
  canvasElement,
}: {
  canvas: ReturnType<typeof within>;
  canvasElement: HTMLElement;
}) {
  await userEvent.click(canvas.getByRole("button", { name: "Add agent" }));
  const body = within(canvasElement.ownerDocument.body);
  let dialog = body.getByRole("dialog", { name: "Create managed agent" });
  await expect(
    within(dialog).queryByLabelText("Agent public key"),
  ).not.toBeInTheDocument();
  await expectStoryVisible(
    within(dialog).getByText(/agent secret stays encrypted/i),
  );
  await userEvent.type(within(dialog).getByLabelText("Agent name"), "Fizz");
  const channelPicker = within(dialog).getByRole("combobox", {
    name: "Search channels",
  });
  await expectStoryVisible(
    dialog.querySelector(
      '[data-ui-component="command-view"][data-ui-part="root"]',
    ),
  );
  await expectStoryVisible(
    within(dialog)
      .getByRole("option", { name: "support" })
      .querySelector('[data-ui-part="project-channel-icon"]'),
  );
  await expect(
    within(dialog)
      .getByRole("option", { name: "general" })
      .querySelector('[data-ui-part="project-channel-icon"]'),
  ).toBeNull();
  await userEvent.type(channelPicker, "general");
  await userEvent.keyboard("{ArrowDown}{Enter}");
  await expectStoryVisible(
    within(dialog).getByText(/1 channel selected: #general/i),
  );
  const createButtons = within(dialog).getAllByRole("button", {
    name: "Create managed agent",
  });
  await userEvent.click(createButtons.at(-1)!);
  dialog = await body.findByRole("dialog", { name: "Controller setup" });
  await expectStoryVisible(within(dialog).getByText(/held by this relay/i));
  await expectStoryVisible(
    within(dialog).getByRole("button", { name: "Copy" }),
  );
  await expectStoryVisible(
    within(dialog).getByRole("button", { name: "Download" }),
  );
  await expectStoryVisible(
    within(dialog).getByText(/"lapis.agent-controller-bootstrap\/1"/),
  );
  await expectStoryVisible(within(dialog).getByText(/"group-general"/));
  await userEvent.click(within(dialog).getByRole("button", { name: "Done" }));
}
