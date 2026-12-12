import { expect, within } from "storybook/test";

export async function conversationActivityContract({
  canvas,
}: {
  canvas: ReturnType<typeof within>;
}) {
  await expect(canvas.getAllByText("You")).toHaveLength(3);
  await expect(canvas.getByText("created this channel")).toBeVisible();
  await expect(
    canvas.getByRole("button", { name: "View profile: BS Ben Stone" }),
  ).toBeVisible();
  await expect(
    canvas.getByRole("button", { name: "View profile: NR You" }),
  ).toBeVisible();
  await expect(
    canvas.queryByRole("button", { name: "Reply in thread" }),
  ).not.toBeInTheDocument();
  await expect(
    canvas.queryByRole("button", { name: "More message actions" }),
  ).not.toBeInTheDocument();
}
