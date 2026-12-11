import { communityAvatarControlLabel } from "../community-member-avatar/control-label.js";
import type { CommunityNavigationItemModel } from "./model.js";

export function communityNavigationItemLabel(
  item: CommunityNavigationItemModel,
  countsUpdating: boolean,
): string {
  const count = item.unreadCount
    ? ` ${item.unreadCount}${countsUpdating || item.unreadComplete === false ? "+" : ""}`
    : "";
  const visible = `${item.label}${count}`;
  return item.kind === "direct-message" && item.member
    ? communityAvatarControlLabel(item.member, "Open conversation", visible)
    : visible;
}
