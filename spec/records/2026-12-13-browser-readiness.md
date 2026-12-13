# Browser process cleanup and story readiness

Hosted run 48998327441 first lost the browser RPC at Confirmation after 123
passing cases. Its unchanged rerun completed group 1 but failed HarnessModelCatalog
on immediate visibility during a tab transition and ResponsiveAppShell on a
synchronous editor query while the editor loaded (123 pass, two fail).

The pinned Vitest 4.1.12 cleanup function shows FORCE alone bypasses only the
platform gate, not the free-disk threshold. The first diagnostic logged forced
true but triggered false. A fresh group-1 probe with a finite threshold above
temporary filesystem capacity logs real CDP HeapProfiler collection and passes
all 125 cases. This supports a cleanup mitigation; it does not establish one
root cause for every transport interruption. Shared process entrypoints now
apply both supported controls without dependency edits, retries or timeout changes.

The two readiness assertions retain exact expected visibility/editor semantics
and use the existing visibility helper and accessible asynchronous query.
Complete focused, browser, source and hosted qualification remains pending.

The exact two formerly failing stories now pass in a fresh process. All seven
runner/environment cases pass, preserving complete eight-group coverage and
first-failure exit. All eight specification lanes, source/UI/architecture and
Svelte/TypeScript checks pass; Svelte MCP autofixer reports no issues or
suggestions for the changed story. The extracted aggregate runner budget drops
from 44 to 29 counted lines. The full 644-case catalog run is in progress.

The separate project-forge Docker reproduction fails before browser execution:
current relay source deliberately removed `third_party/walgit`. No current
relay or browser pass qualifies that retired integration; its disposition
requires a separate supported-protocol decision.
