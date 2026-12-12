<script lang="ts">
  import { Button } from "@lapismd/design-core/shadcn/button";
  import * as Popover from "@lapismd/design-core/shadcn/popover";
  import CommunityMemberAvatar from "../community-member-avatar/CommunityMemberAvatar.svelte";
  import { communityAvatarControlLabel } from "../community-member-avatar/control-label.js";
  import type { CommunityMemberModel } from "../community-workspace/model.js";
  let {
    member,
    about,
    shortPublicKey,
  }: {
    member: CommunityMemberModel;
    about: string | undefined;
    shortPublicKey: string;
  } = $props();
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button
        {...props}
        type="button"
        variant="ghost"
        size="sm"
        class="discussion-composer__identity"
        aria-label={communityAvatarControlLabel(
          member,
          `Open profile for ${member.name}`,
          member.name,
        )}
      >
        <CommunityMemberAvatar {member} size="xsmall" decorative />
        <span>{member.name}</span>
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content align="start" class="discussion-composer__profile">
    <div class="discussion-composer__profile-heading">
      <CommunityMemberAvatar {member} size="large" decorative />
      <div>
        <Popover.Title><h3>{member.name}</h3></Popover.Title>
        <p>{shortPublicKey}</p>
      </div>
    </div>
    <Popover.Description>
      {about ?? "Nostr community profile"}
    </Popover.Description>
  </Popover.Content>
</Popover.Root>

<style>
  :global(.discussion-composer__identity) {
    max-width: min(100%, 20rem);
    justify-content: flex-start;
    padding-inline-start: 0.3rem;
    color: var(--foreground);
  }

  :global(.discussion-composer__profile) {
    display: grid;
    gap: 0.75rem;
    width: min(20rem, calc(100vw - 1rem));
  }

  .discussion-composer__profile-heading {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .discussion-composer__profile-heading h3 {
    margin: 0;
    font-size: var(--community-text-body);
  }

  p {
    margin: 0;
    color: var(--muted-foreground);
    font-size: var(--community-text-secondary);
  }
</style>
