import { within } from "storybook/test";

/** Profile controls retain the complete visible captions in their names. */
export function activityButton(canvas: ReturnType<typeof within>) {
  return canvas.getByRole("button", { name: "Activity log View" });
}

export function ownerButton(canvas: ReturnType<typeof within>, name: string) {
  return canvas.getByRole("button", { name: `Managed by ${name} (you)` });
}
