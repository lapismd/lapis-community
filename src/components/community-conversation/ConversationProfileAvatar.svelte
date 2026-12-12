<script lang="ts">
  import CommunityMemberAvatar from "../community-member-avatar/CommunityMemberAvatar.svelte";
  import { communityAvatarControlLabel } from "../community-member-avatar/control-label.js";
  import type { CommunityMemberModel } from "../community-workspace/model.js";
  let {
    member,
    onOpenProfile,
  }: {
    member: CommunityMemberModel;
    onOpenProfile?: ((member: CommunityMemberModel) => void) | undefined;
  } = $props();
</script>

{#if onOpenProfile}
  <button
    type="button"
    class="community-conversation__direct-avatar-button"
    data-ui-part="direct-message-profile-action"
    aria-label={communityAvatarControlLabel(
      member,
      `View ${member.name}'s profile`,
    )}
    onclick={() => onOpenProfile?.(member)}
  >
    <CommunityMemberAvatar {member} size="large" showPresence decorative />
  </button>
{:else}
  <CommunityMemberAvatar {member} size="large" showPresence decorative />
{/if}

<style>
  .community-conversation__direct-avatar-button {
    display: inline-grid;
    width: 4rem;
    height: 4rem;
    place-items: center;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 999px;
    color: inherit;
    background: transparent;
    cursor: pointer;
  }

  .community-conversation__direct-avatar-button:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: 3px;
  }

  .community-conversation__direct-avatar-button
    :global(.community-member-avatar) {
    transition:
      transform 120ms ease,
      filter 120ms ease;
  }

  .community-conversation__direct-avatar-button:hover
    :global(.community-member-avatar),
  .community-conversation__direct-avatar-button:focus-visible
    :global(.community-member-avatar) {
    transform: translateY(-1px);
    filter: drop-shadow(0 0.35rem 0.6rem rgb(15 23 42 / 0.12));
  }
</style>
