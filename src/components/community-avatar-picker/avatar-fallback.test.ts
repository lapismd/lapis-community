import { expect, it } from "vitest";
import { avatarFallbackInitials } from "./avatar-fallback.js";

it.each([
  ["", ""],
  ["   ", ""],
  ["Nyra", "NY"],
  ["n", "N"],
  ["Ada Lovelace", "AL"],
  ["  ada_middle-lovelace  ", "AL"],
])("retains the name fallback for %j", (name, initials) => {
  expect(avatarFallbackInitials(name)).toBe(initials);
});
