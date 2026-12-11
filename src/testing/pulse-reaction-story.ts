/** Expected visible name after toggling the selected signed reaction once. */
export function toggledPulseReactionName(currentName: string): string {
  const match = /^(Like|Unlike) (.+?'s note)(?: (\d+))?$/u.exec(currentName);
  if (!match)
    throw new Error("Expected a Pulse reaction name and visible count");
  const selected = match[1] === "Unlike";
  const count = Number(match[3] ?? 0) + (selected ? -1 : 1);
  if (count < 0)
    throw new Error("A selected reaction must have a positive count");
  return `${selected ? "Like" : "Unlike"} ${match[2]}${count ? ` ${count}` : ""}`;
}
