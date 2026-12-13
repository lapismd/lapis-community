import { expect, it } from "vitest";
import { pulseLikeLabel } from "./pulse-labels.js";
import type { CommunityPulseNoteModel } from "../../community/index.js";

const note: Pick<
  CommunityPulseNoteModel,
  "author" | "likedByCurrentUser" | "likeCount"
> = {
  author: { id: "member", name: "Member", handle: "member", initials: "ME" },
  likedByCurrentUser: false,
  likeCount: 0,
};

it("does not add an invisible zero to an icon-only reaction control", () => {
  expect(pulseLikeLabel(note)).toBe("Like Member's note");
});

it("retains the visible reaction count with the correct action and identity", () => {
  expect(pulseLikeLabel({ ...note, likeCount: 3 })).toBe(
    "Like Member's note 3",
  );
  expect(
    pulseLikeLabel({ ...note, likedByCurrentUser: true, likeCount: 3 }),
  ).toBe("Unlike Member's note 3");
});
