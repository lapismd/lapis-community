<script lang="ts">
  import { Button } from "@lapismd/design-core/shadcn/button";
  import ActivityIcon from "@lucide/svelte/icons/activity";
  import HandIcon from "@lucide/svelte/icons/hand";
  import MessageCircleIcon from "@lucide/svelte/icons/message-circle";
  import type { CommunityMemberModel } from "../community-workspace/model.js";
  let {
    member,
    onViewActivity,
    onMessage,
    onWave,
  }: {
    member: CommunityMemberModel;
    onViewActivity?: ((member: CommunityMemberModel) => void) | undefined;
    onMessage?: ((member: CommunityMemberModel) => void) | undefined;
    onWave?: ((member: CommunityMemberModel) => void) | undefined;
  } = $props();
</script>

<div class="community-member-hover-card__actions">
  {#if onViewActivity}
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-label={`View activity log for ${member.name}`}
      onclick={() => onViewActivity?.(member)}
    >
      <ActivityIcon data-icon="inline-start" aria-hidden="true" />
      Activity log
    </Button>
  {/if}
  <Button
    type="button"
    variant="ghost"
    size="sm"
    disabled={!onMessage}
    aria-label={`Message ${member.name}`}
    onclick={() => onMessage?.(member)}
  >
    <MessageCircleIcon data-icon="inline-start" aria-hidden="true" />
    Message
  </Button>
  <Button
    type="button"
    variant="ghost"
    size="sm"
    disabled={!onWave}
    aria-label={`Wave to ${member.name}`}
    onclick={() => onWave?.(member)}
  >
    <HandIcon data-icon="inline-start" aria-hidden="true" />
    Wave
  </Button>
</div>

<style>
  .community-member-hover-card__actions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
    gap: 0.25rem;
    border-block-start: 1px solid var(--border);
    padding-block-start: 0.5rem;
  }
  .community-member-hover-card__actions :global([data-ui-component="button"]) {
    justify-content: flex-start;
    padding-inline: 0.5rem;
    font-size: var(--community-text-secondary);
  }
</style>
