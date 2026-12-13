import { expectStoryVisible } from "../story-visibility.js";
import { expect, userEvent, within } from "storybook/test";
import { communityComposerStoryMembers } from "./story-fixtures.js";

export async function composerMentionContract({
  canvas,
  canvasElement,
  args,
}: {
  canvas: ReturnType<typeof within>;
  canvasElement: HTMLElement;
  args: { onMessageMember?: unknown; onWaveMember?: unknown };
}) {
  const page = within(canvasElement.ownerDocument.body);
  await expect(
    canvas.getByRole("button", { name: "Formatting options" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    canvas.getByRole("button", { name: "Hide formatting" }),
  ).toBeVisible();
  await expect(
    canvas.getByRole("button", { name: "Code block" }),
  ).toBeVisible();
  await expect(canvas.getByText("Release notes")).toBeVisible();
  await expect(canvas.getByRole("img", { name: ":shipit:" })).toBeVisible();
  const mention = canvas.getByRole("button", {
    name: "View profile: BS Ben Stone",
  }) as HTMLElement;
  await expect(
    mention.querySelector('[data-ui-component="community-member-avatar"]'),
  ).not.toBeNull();
  const mentionAvatar = mention.querySelector<HTMLElement>(
    '[data-ui-component="community-member-avatar"]',
  )!;
  await expect(
    Math.abs(
      mention.getBoundingClientRect().top +
        mention.getBoundingClientRect().height / 2 -
        (mentionAvatar.getBoundingClientRect().top +
          mentionAvatar.getBoundingClientRect().height / 2),
    ),
  ).toBeLessThan(1);
  const initials = mentionAvatar.querySelector<HTMLElement>(
    '[data-ui-part="image"] > span',
  )!;
  expect(initials.getBoundingClientRect().width).toBeLessThan(
    mentionAvatar.getBoundingClientRect().width,
  );
  expect(initials.getBoundingClientRect().height).toBeLessThan(
    mentionAvatar.getBoundingClientRect().height,
  );
  await userEvent.hover(mention);
  await expectStoryVisible(
    await page.findByRole("group", { name: "Ben Stone contact preview" }),
  );
  await userEvent.click(
    page.getByRole("button", { name: "Message Ben Stone" }),
  );
  await expect(args.onMessageMember).toHaveBeenCalledWith(
    communityComposerStoryMembers[1],
  );
  await userEvent.hover(mention);
  await userEvent.click(
    page.getByRole("button", { name: "Wave to Ben Stone" }),
  );
  await expect(args.onWaveMember).toHaveBeenCalledWith(
    communityComposerStoryMembers[1],
  );
}
