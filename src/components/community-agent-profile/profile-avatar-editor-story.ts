import { expect, userEvent, within } from "storybook/test";
import { expectStoryVisible } from "../story-visibility.js";

export async function playAvatarEditor({
  canvas,
  canvasElement,
}: {
  canvas: ReturnType<typeof within>;
  canvasElement: HTMLElement;
}) {
  const editAgent = canvas.getByRole("button", {
    name: "Edit Research",
    exact: true,
  });
  await expect(
    canvas.queryByText("Edit agent", { exact: true }),
  ).not.toBeInTheDocument();
  await expect(
    canvas.getByRole("img", { name: "Research, Online" }),
  ).toHaveAttribute("data-shape", "rounded");
  const overlay = editAgent.querySelector(".agent-profile__name-edit-icon");
  await expect(overlay).toBeInTheDocument();
  await userEvent.click(editAgent);
  const body = within(canvasElement.ownerDocument.body);
  const dialog = body.getByRole("dialog", { name: "Edit agent" });
  await expectStoryVisible(dialog);
  await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
}
