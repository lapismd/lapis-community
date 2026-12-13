import { expect, userEvent, within } from "storybook/test";
import type { CommunityGroupInvite } from "../../community/index.js";
import { expectStoryVisible } from "../story-visibility.js";

export async function playCreateGroupInvite(
  {
    canvasElement,
    args,
  }: {
    canvasElement: HTMLElement;
    args: {
      onCreate?: () => Promise<CommunityGroupInvite>;
      onCopy?: (value: string) => Promise<void>;
    };
  },
  invite: CommunityGroupInvite,
): Promise<void> {
  const overlay = within(canvasElement.ownerDocument.body);
  const dialog = await overlay.findByRole("dialog", {
    name: "Create invite link",
  });
  await userEvent.click(
    within(dialog).getByRole("button", { name: "Create invite" }),
  );
  await expect(args.onCreate).toHaveBeenCalledOnce();
  await expect(within(dialog).getByLabelText("Invite link")).toHaveValue(
    invite.uri,
  );
  await expectStoryVisible(
    within(dialog).findByText(/Invite created\. Copy it/),
  );
  await userEvent.click(within(dialog).getByRole("button", { name: "Copy" }));
  await expect(args.onCopy).toHaveBeenCalledWith(invite.uri);
  await expectStoryVisible(
    within(dialog).findByText("Invite created and copied to the clipboard."),
  );
}
