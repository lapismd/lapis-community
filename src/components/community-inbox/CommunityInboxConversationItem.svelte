<script lang="ts">
  import { Button } from "@lapismd/design-core/shadcn/button";
  import CommunityMemberAvatar from "../community-member-avatar/CommunityMemberAvatar.svelte";
  import { communityAvatarControlLabel } from "../community-member-avatar/control-label.js";
  import type { CommunityMemberModel } from "../community-workspace/model.js";
  import type { CommunityInboxItemModel } from "./model.js";

  let {
    item,
    author,
    active,
    onSelect,
  }: {
    item: CommunityInboxItemModel;
    author: CommunityMemberModel;
    active: boolean;
    onSelect: (itemId: string) => void;
  } = $props();
</script>

<Button
  variant="ghost"
  class="lc-community-inbox__item"
  data-active={active ? "" : undefined}
  data-unread={item.unread ? "" : undefined}
  aria-pressed={active}
  data-ui-part="inbox-conversation"
  aria-label={communityAvatarControlLabel(
    author,
    "Open conversation",
    `${author.name} ${item.timestamp} ${item.context} ${item.excerpt}`,
  )}
  onclick={() => onSelect(item.id)}
>
  <CommunityMemberAvatar member={author} size="small" decorative />
  <span class="lc-community-inbox__item-body">
    <span class="lc-community-inbox__item-heading">
      <strong>{author.name}</strong>
      <span>{item.timestamp}</span>
    </span>
    <span class="lc-community-inbox__context">{item.context}</span>
    <span class="lc-community-inbox__excerpt">{item.excerpt}</span>
  </span>
</Button>
