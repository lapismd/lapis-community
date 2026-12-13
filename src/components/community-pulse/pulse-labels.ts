import type {
  CommunityPulseNoteModel,
  CommunityPulseTab,
} from "../../community/index.js";

export function tabLabel(tab: CommunityPulseTab): string {
  switch (tab) {
    case "search":
      return "Search";
    case "everyone":
      return "Everyone";
    case "following":
      return "Following";
    case "liked":
      return "Liked";
    case "agents":
      return "Agents";
    case "mine":
      return "Mine";
  }
}

export function pulseLikeLabel(
  note: Pick<
    CommunityPulseNoteModel,
    "likedByCurrentUser" | "author" | "likeCount"
  >,
): string {
  const action = note.likedByCurrentUser ? "Unlike" : "Like";
  const count = note.likeCount > 0 ? ` ${note.likeCount}` : "";
  return `${action} ${note.author.name}'s note${count}`;
}
