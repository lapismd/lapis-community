import { expect, waitFor, within } from "storybook/test";

/** Profile controls retain the complete visible captions in their names. */
export function activityButton(canvas: ReturnType<typeof within>) {
  return canvas.getByRole("button", { name: "Activity log View" });
}

export function ownerButton(canvas: ReturnType<typeof within>, name: string) {
  return canvas.getByRole("button", { name: `Managed by ${name} (you)` });
}

export function bootstrapCopyButton(
  canvas: ReturnType<typeof within>,
  revision: string,
) {
  return canvas.getByRole("button", {
    name: `Copy full bootstrap revision: ${revision.slice(0, 8)}…${revision.slice(-4)}; ${revision}`,
  });
}
export function runtimeModelButton(
  canvas: ReturnType<typeof within>,
  model: string,
) {
  return canvas.getByRole("button", { name: `Edit model: ${model}` });
}
export async function expectChannelMenuWidth(body: ReturnType<typeof within>) {
  await waitFor(() =>
    expect(
      body.getByRole("menu").getBoundingClientRect().width,
    ).toBeGreaterThanOrEqual(190),
  );
}
