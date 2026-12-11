import { describe, expect, it } from "vitest";
import type { CommunityMemberModel } from "../community-workspace/model.js";
import { communityAvatarControlLabel } from "./control-label.js";
import { communityNavigationItemLabel } from "../community-navigation/item-label.js";
import { communityProfileMenuLabel } from "../community-profile-menu/trigger-label.js";
import {
  communityPresenceLabel,
  communityConnectionLabel,
} from "../community-profile-menu/status-label.js";

const member: CommunityMemberModel = {
  id: "member",
  name: "Member",
  initials: "ME",
  handle: "member",
  presence: "online",
};

describe("visible control labels", () => {
  it("names the complete fallback monogram as a separate word", () => {
    expect(communityAvatarControlLabel(member, "View Member's profile")).toBe(
      "View Member's profile: ME",
    );
    expect(
      communityAvatarControlLabel(member, "View profile", member.name),
    ).toBe("View profile: ME Member");
  });
  it("does not invent monograms for actual avatar images", () => {
    expect(
      communityAvatarControlLabel(
        { ...member, avatarUrl: "https://example.test/member.png" },
        "View profile",
      ),
    ).toBe("View profile");
  });
  it("keeps unread counts and coverage suffixes in navigation names", () => {
    const item = {
      id: "inbox",
      label: "Inbox",
      kind: "inbox" as const,
      unreadCount: 2,
    };
    expect(communityNavigationItemLabel(item, false)).toBe("Inbox 2");
    expect(communityNavigationItemLabel(item, true)).toBe("Inbox 2+");
    expect(
      communityNavigationItemLabel({ ...item, unreadComplete: false }, false),
    ).toBe("Inbox 2+");
    expect(
      communityNavigationItemLabel({ ...item, unreadCount: 0 }, false),
    ).toBe("Inbox");
  });
  it("retains the visible avatar, identity and count in direct-message names", () => {
    expect(
      communityNavigationItemLabel(
        {
          id: "dm",
          kind: "direct-message",
          label: "Member",
          member,
          unreadCount: 3,
        },
        false,
      ),
    ).toBe("Open conversation: ME Member 3");
  });
  it("includes only the profile identity and status that are actually displayed", () => {
    const props = {
      member,
      communityName: "Lapis",
      compact: false,
      authenticated: true,
      accountRemembered: false,
    };
    expect(communityProfileMenuLabel(props)).toBe(
      "Open profile menu for Member: ME Member Lapis",
    );
    expect(communityProfileMenuLabel({ ...props, compact: true })).toBe(
      "Open profile menu for Member: ME",
    );
    expect(
      communityProfileMenuLabel({
        ...props,
        member: { ...member, status: "Writing" },
      }),
    ).toBe("Open profile menu for Member: ME Member Writing");
    expect(
      communityProfileMenuLabel({
        ...props,
        authenticated: false,
        accountRemembered: true,
      }),
    ).toBe("Open profile menu for Member: ME Member Sign in");
  });
  it("preserves the extracted presence and connection status presentation", () => {
    expect(
      ["online", "away", "unknown", "offline"].map((value) =>
        communityPresenceLabel(
          value as CommunityMemberModel["presence"] | "unknown",
        ),
      ),
    ).toEqual(["Online", "Away", "Presence unavailable", "Offline"]);
    expect(communityConnectionLabel("connecting")).toBe("Connecting to relay…");
    expect(communityConnectionLabel("error")).toBe("Reconnecting to relay…");
    expect(communityConnectionLabel("offline")).toBe("Reconnecting to relay…");
    expect(communityConnectionLabel("connected")).toBe("");
  });
});
