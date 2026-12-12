# Transcript replay and complete catalog contracts

The cold group-four boundary reproduced 11 failures across eight files:
29/40 cases passed. Public tool detail titles were duplicated in retained hidden
content, visible avatar/tool labels had changed, popup entry was asynchronous,
and entity navigation retained an obsolete mounted root. Exact named articles
also contain Markdown subsection headings; release acceptance must name the
canonical release title rather than assume a single heading.

The durable live-draft checkpoint failure came from its session fixture:
it delivered untyped events and never emitted EOSE, so the production stream
correctly buffered subsequent events as replay. The fixture now emits typed
events and explicit EOSE; production buffering, signatures and deadlines remain
unchanged. The exact live-draft case changes from one failure to one pass.

Complete fixture impact adds all five harness consumers (11 unique files,
44 cases). Its first cold run found three additional stale query/readiness
failures. The exact three cases pass after retaining finite visibility checks,
using the full grouped tool target/count name and the exact release title.
No assertions, axe rules or deadlines were loosened. All changed stories retain
visual-pending status. Full catalog, relay acceptance and the upstream Bits UI
release remain separate open gates.

The final cold complete-impact run passes all 44 cases with no skips. Full
quality/type checks pass with zero Svelte errors or warnings; seven specification
lanes pass. All 1309 unit cases pass with two existing skips. Package build and
publint, all six packaged-consumer viewport/theme contracts and static Storybook
pass. All nine changed Svelte files report no official autofixer issues; its
existing effect suggestion refers to the disposable conversation watcher. Only
changed path budgets refresh and no oversized hotspot grows.
