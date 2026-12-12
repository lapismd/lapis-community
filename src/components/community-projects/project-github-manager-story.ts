import { expect, within } from "storybook/test";
import { expectStoryVisible } from "../story-visibility.js";

export async function expectManagedGitHubConnectionError(dialog: HTMLElement) {
  await expectStoryVisible(
    within(dialog).getByText("github_installation_unavailable"),
  );
  await expect(within(dialog).getByText("error")).toBeVisible();
  await expect(dialog).not.toHaveTextContent("credential_ref");
  await expect(
    within(dialog).getByRole("button", { name: "Add connection" }),
  ).toBeVisible();
}
