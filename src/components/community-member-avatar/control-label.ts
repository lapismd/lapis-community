import { communityMemberAvatarContent } from "../../community/avatar-content.js";
import type { CommunityMemberModel } from "../community-workspace/model.js";

/** Include the visible fallback monogram when naming its containing control. */
export function communityAvatarControlLabel(
  member: CommunityMemberModel,
  action: string,
  visibleText = "",
): string {
  const avatar = communityMemberAvatarContent(member);
  const initials = avatar.kind === "initials" ? avatar.initials : "";
  const visible = [initials, visibleText].filter(Boolean).join(" ");
  return visible ? `${action}: ${visible}` : action;
}
