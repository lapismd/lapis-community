# Community Command patch qualification

The user approved a local maintained patch rather than waiting for Bits UI publication. The source patch adapts only the two production Command cleanup hunks from huntabyte/bits-ui#2340, head `12224e960e1ea3b5b93d378d491d11944565fc2d`, onto registry Bits UI 2.20.2. The root pnpm workspace and lockfile bind the patch. Other repositories' unrelated LinkPreview, Slider and FocusScope patches are not copied.

After the required package build, the exact cold target `pnpm exec vitest run --project storybook src/components/community-agent-editor/CommunityAgentEditorDialog.catalog.stories.svelte -t EmptyModelCatalog` fails once before editing (dangling aria-activedescendant) and passes after the patch. Its other catalog case is outside that filtered target, not disabled. The first attempt before package build exposed missing self-package dist exports and is retained as prerequisite evidence, not counted as the product regression.

Frozen installation, the rebuilt package/publint, source checks with zero Svelte diagnostics and all eight specification lanes pass on the patched graph. The first full unit run has two timeouts (1,311 passed, two existing skips); both complete failing files then pass together, 30 cases with one worker. The complete unit suite with two workers passes 1,313 cases with the same two existing skips. Assertions and timeouts are unchanged.

The first complete Storybook attempt is interrupted by one browser transport disconnect after two passes. Its exact group 1 cold rerun passes all 125 cases across 23 files. Group 2 then passes 78 cases across 19 files before one browser transport disconnect while opening ActivityFreshness; four files remain uncollected. Neither interrupted run is full-suite acceptance. Full 644-case interaction/accessibility, static build, consumer and Docker relay evidence remains pending. No publication, baseline mutation or assertion relaxation is authorized by this record. Root patches do not automatically apply to independent npm consumer installations.

All eight complete-suite groups now pass on the same patched graph in fresh
processes: 125 + 82 + 58 + 98 + 81 + 96 + 50 + 54 = 644 interaction/accessibility
cases. Group 3 retains one existing skipped file; no collected case is disabled.
The interrupted attempts above remain recorded. Static Storybook builds and the
packaged consumer’s six viewport/theme contracts pass. Changed-file formatting
passes; the complete repository formatter reports eight existing source files
outside this patch, retained for a separate follow-up. Docker relay qualification
remains separately incomplete; this is not a package publication receipt.
