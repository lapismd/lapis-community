import { expect, userEvent, waitFor, within } from "storybook/test";

export async function identityContract(c: { canvasElement: HTMLElement }) {
  const body = within(c.canvasElement.ownerDocument.body);
  for (const [sectionName, triggerName, name] of [
    ["Avatar identity", "View Avery's profile: AV", "Avery"],
    ["Avatar group identity", "View Avery's profile: AV", "Avery"],
    ["Avatar group identity", "View Blake's profile: BL", "Blake"],
    ["Avatar group identity", "View Casey's profile: CA", "Casey"],
    ["Inline identity", "View profile: AV Avery", "Avery"],
    ["Markdown identity", "View profile: AV Avery", "Avery"],
    ["Composer identity", "View profile: AV Avery", "Avery"],
    ["Rounded agent identity", "View Nyra's profile: NY", "Nyra"],
  ] as const) {
    const section = body.getByRole("region", { name: sectionName });
    const trigger = within(section).getByRole("button", {
      name: triggerName,
    });
    if (sectionName.startsWith("Rounded")) {
      expect(
        trigger.querySelector('[data-ui-component="community-member-avatar"]'),
      ).toHaveAttribute("data-shape", "rounded");
    }
    if (
      sectionName.includes("Inline") ||
      sectionName.includes("Markdown") ||
      sectionName.includes("Composer")
    ) {
      const avatar = trigger.querySelector<HTMLElement>(
        '[data-ui-component="community-member-avatar"]',
      )!;
      const initials = avatar.querySelector<HTMLElement>(
        '[data-ui-part="image"] > span',
      )!;
      const a = avatar.getBoundingClientRect(),
        i = initials.getBoundingClientRect();
      expect(i.width).toBeLessThan(a.width);
      expect(i.height).toBeLessThan(a.height);
      expect(Math.abs(i.x + i.width / 2 - a.x - a.width / 2)).toBeLessThan(1);
      expect(Math.abs(i.y + i.height / 2 - a.y - a.height / 2)).toBeLessThan(1);
      expect(trigger.getBoundingClientRect().width).toBeLessThan(150);
      expect(trigger.getBoundingClientRect().height).toBeLessThanOrEqual(
        parseFloat(getComputedStyle(trigger).lineHeight) + 0.5,
      );
    }
    await userEvent.hover(trigger);
    const preview = await body.findByRole("group", {
      name: `${name} contact preview`,
    });
    const message = within(preview).getByRole("button", {
      name: `Message ${name}`,
    });
    const wave = within(preview).getByRole("button", {
      name: `Wave to ${name}`,
    });
    expect(message).toBeEnabled();
    expect(wave).toBeEnabled();
    await userEvent.click(message);
    expect(body.getByRole("status")).toHaveTextContent(`Message ${name}`);
    await userEvent.click(wave);
    expect(body.getByRole("status")).toHaveTextContent(`Waved to ${name}`);
    await userEvent.click(trigger);
    expect(body.getByRole("status")).toHaveTextContent(
      `${name} profile opened`,
    );
    await userEvent.unhover(trigger);
    trigger.blur();
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        body.queryByRole("group", { name: `${name} contact preview` }),
      ).not.toBeInTheDocument(),
    );
  }
}
