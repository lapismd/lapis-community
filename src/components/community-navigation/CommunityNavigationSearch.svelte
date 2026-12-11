<script lang="ts">
  import { Button } from "@lapismd/design-core/shadcn/button";
  import * as Tooltip from "@lapismd/design-core/shadcn/tooltip";
  import SearchIcon from "@lucide/svelte/icons/search";
  let {
    compact = false,
    placeholder = "Search everything",
    onSearch,
  }: {
    compact?: boolean;
    placeholder?: string | undefined;
    onSearch: () => void;
  } = $props();
</script>

{#if compact}
  <Tooltip.Provider>
    <Tooltip.Root>
      <Tooltip.Trigger>
        {#snippet child({ props })}
          <Button
            {...props}
            variant="ghost"
            size="icon-sm"
            class="lc-community-navigation__compact-search"
            aria-label="Search community"
            onclick={onSearch}
          >
            <SearchIcon aria-hidden="true" />
          </Button>
        {/snippet}
      </Tooltip.Trigger>
      <Tooltip.Content side="right" sideOffset={8}
        >Search community</Tooltip.Content
      >
    </Tooltip.Root>
  </Tooltip.Provider>
{:else}
  <Button
    type="button"
    variant="ghost"
    class="lc-community-navigation__search-trigger"
    aria-label={`${placeholder} ⌘K`}
    onclick={onSearch}
  >
    <SearchIcon aria-hidden="true" />
    <span>{placeholder}</span>
    <kbd aria-hidden="true">⌘K</kbd>
  </Button>
{/if}
