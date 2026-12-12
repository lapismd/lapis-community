import { communityAvatarControlLabel } from "../community-member-avatar/control-label.js";
import type { CommunityMemberModel } from "../community-workspace/model.js";

export function communityProfileMenuLabel({
  member,
  communityName,
  compact,
  authenticated,
  accountRemembered,
}: {
  member: CommunityMemberModel;
  communityName: string;
  compact: boolean;
  authenticated: boolean;
  accountRemembered: boolean;
}) {
  const status =
    authenticated && member.status
      ? member.status
      : accountRemembered && !authenticated
        ? "Sign in"
        : communityName;
  return communityAvatarControlLabel(
    member,
    `Open profile menu for ${member.name}`,
    compact ? "" : `${member.name} ${status}`,
  );
}
