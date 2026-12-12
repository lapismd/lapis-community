export function avatarFallbackInitials(value: string): string {
  const parts = value
    .trim()
    .split(/[\s_-]+/u)
    .filter(Boolean);
  return (
    parts.length > 1
      ? `${parts[0]?.[0] ?? ""}${parts.at(-1)?.[0] ?? ""}`
      : (parts[0]?.slice(0, 2) ?? "")
  ).toUpperCase();
}
