# Reviewed dependency patches

## Bits UI 2.20.2 Command selection

`bits-ui@2.20.2.patch` changes only the published `dist/bits/command/command.svelte.js`. It adapts the two production hunks from huntabyte/bits-ui#2340 at commit `12224e960e1ea3b5b93d378d491d11944565fc2d`: use the existing destruction-guarded after-tick scheduler and compare the removed semantic item value with current selection before selecting a live replacement or clearing it. No UI, assertion, axe rule or timeout is replaced. The pnpm workspace descriptor and lockfile bind the exact 2.20.2 registry identity and patch digest.

The user explicitly authorized maintaining this patch on 12 December 2026 so Community acceptance does not wait for an upstream release. Keep the patch exact and review every dependency update that changes its target. Remove it only when a replacement dependency passes the same cold EmptyModelCatalog regression and complete catalog/consumer acceptance. An upstream release is an optional removal path.

This is repository installation policy, not a transitive promise to independently installed npm consumers. Published package consumers must qualify their own dependency graph or adopt a released dependency fix. Existing package publication, relay acceptance and visual-baseline approval remain separate gates.

Regression command: `pnpm exec vitest run --project storybook src/components/community-agent-editor/CommunityAgentEditorDialog.catalog.stories.svelte -t EmptyModelCatalog`. The unpatched installed graph fails one accessibility case; the patched graph passes that exact target in a fresh process. Complete `pnpm test:storybook:all`, package and consumer qualification are recorded in `spec/records/2026-12-12-command-patch.md`.
