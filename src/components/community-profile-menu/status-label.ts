import type { CommunityConnectionStatus } from "../../community/contracts.js";
import type { CommunityMemberModel } from "../community-workspace/model.js";

export function communityPresenceLabel(
  presence: CommunityMemberModel["presence"] | "unknown",
) {
  return presence === "online"
    ? "Online"
    : presence === "away"
      ? "Away"
      : presence === "unknown"
        ? "Presence unavailable"
        : "Offline";
}
export function communityConnectionLabel(status: CommunityConnectionStatus) {
  return status === "connecting"
    ? "Connecting to relay…"
    : status === "error" || status === "offline"
      ? "Reconnecting to relay…"
      : "";
}
