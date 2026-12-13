The shared ephemeral Docker relay contract MUST run its independent test files
serially; the concurrency assertions inside each protocol case and all original
deadlines remain required.

For LC-UI-037 and LC-SPEC-004, live relay acceptance MUST follow the lean
NIP-29 relay’s advertised capabilities after the user-approved retirement
alignment. Agent observability, runtime snapshots and managed-agent provisioning
MUST NOT be inferred from legacy protocol documents. The live contract MUST
assert unavailable capabilities and reject managed provisioning without a
publication. The complete legacy owner-isolation and encrypted-activity
assertions MUST remain in a separate explicit loopback-only compatibility lane;
that lane cannot qualify the current relay.

LC-SPEC-004 permits the user-authorized, source-controlled pnpm patch for exact Bits UI 2.20.2 Command selection cleanup. The patch MUST preserve accessibility assertions, use guarded after-tick scheduling during destruction, and clear or replace a removed selection from live state. Frozen installation MUST bind the exact registry package and patch hash. Changing Bits UI or the patch requires focused cold regression and complete catalog qualification; an upstream release is a possible patch-removal path, not a prerequisite for this repository's acceptance.

# Specification Governance

For LC-SPEC-004, dependency candidate CI MUST have one canonical `dependency-checks.yml` entry point. The legacy singular workflow MUST NOT be merged beside it with the same check identity. A source-owned specification lane checks this boundary. Upstream accessibility and relay acceptance failures remain blocking; unchanged reruns do not constitute qualification. Superseded candidates retain exact source history and explicit deferred onboarding ownership.

The read-only functional workflow covers PRs and main. The frozen cohort uses
released Core 0.16 and Mira 0.2; security refreshes retain the full dependency
audit and all package/browser gates. Functional validation builds public
exports before checks that self-import the package.

Existing dependency version updates and lockfile refreshes MAY omit canonical
edits for every author on PRs and main. Complete before/after content determines
the exemption; implementation, scripts, identities and dependency scope changes
retain mapped requirements. Functional, audit, packaging and release gates remain
required. Manifests and lockfiles own current versions.

Published UI dependency refreshes update the portable manifest and committed
lockfile together while retaining the existing package-ownership boundary.
Local packed-package validation of a sibling Design Core source fix MAY refresh
the committed lockfile integrity for the existing package range without changing
the publishable manifest range. LC-UI-040 uses that validation path for the
Design Core ScrollArea strategy consumed by virtualized conversations. LC-UI-053
uses the same path for StructuredForm source-consumer strictness needed by the
registry release edit form.
LC-UI-040 adds `@tanstack/svelte-virtual` as a direct Community dependency for
the package-owned forum topic virtual row owner; Design Core remains the owner of
message-list virtualization. The same requirement adds `@tanstack/svelte-query`
as a private Community dependency for scoped request-style UI caches; signed
event projection and history state remain owned by the Community controller.

For LC-SPEC-004, the aggregate package checks include the isolated project
Storybook Docker lane so the package manifest cannot claim hosted-project
support without exercising the real relay and its private forge sidecar.
`pnpm check` and `pnpm spec:check` also run the architecture lane
(`scripts/check-architecture.mjs`) so counted-line budgets and the feature
dependency matrix cannot grow without a baseline update in the same change.
Harness-tab helpers, the model picker/icon owners, and catalog/refresh plays
are recorded with the lowered editor story and model-field budgets.
Agent guidance forbids `src/community` from importing `src/components`, including
type-only imports, after the workspace-model inversion. `AGENTS.md` requires
svelte-file-editor or the Svelte MCP autofixer on `.svelte` edits, counted-line
budgets, and extraction instead of growing editor or catalog hotspots.

The dedicated Vite development application also composes the production NIP-34
project source against its active Community relay. The ordinary local stack
therefore seeds the signed project graph and owns WalGit/RustFS startup without
giving the Vite process sidecar credentials or filesystem Git access. Its
Community, Registry, and Projects destinations MUST all use the exact endpoint
resolved from `VITE_COMMUNITY_LIVE_RELAY_URL`; `VITE_REGISTRY_RELAYS` is limited
to standalone Storybook registry scenarios and MUST NOT split the integrated
application across relay datasets. Registry curator, publisher, and authority
trust configuration remains independently overridable. Its
checkout-local process supervisor MUST retain HMR for source updates, restart
when generated fixture configuration changes, expose clean restart and stop
commands, and refuse to replace a listener owned by another checkout.
For LC-UI-047, the development controller MUST also compose the existing
browser Community state store. Read cursors and preferences must survive reload
within their viewer, relay and community scope without publishing a relay event.

Project component stories that exercise Design Core AppShell body regions MUST
render inside the production `CommunityAppShell` context. Their interactions
MUST cover collapsed review sections before targeting inline diff controls and
the shared member-command entry point used by task assignment.

The Storybook Vitest plugin owns project annotation registration. The shared
Vitest setup file MUST remain limited to package-specific runtime diagnostic
guards and deterministic portal teardown so annotations are not registered a
second time outside the plugin lifecycle.
Storybook-only helper modules that retain a `.test.ts` suffix for browser-side
assertion imports MUST be excluded from the unit project explicitly so Vitest
does not collect assertion libraries as empty Node test suites.

For LC-SPEC-002, portable application stories MUST use the regular Storybook
root identifier and full-viewport body marker, so their percentage-height
containers do not expand with message history. The Playwright host viewport
MUST contain every configured story iframe. Functional visibility and read
acknowledgement assertions MUST retain their thresholds; fix the host geometry
instead of increasing waits to accommodate clipped content.

The Docker build context must include the Turso Vite bundle helper imported by
`vite.config.ts`. Local relay-to-site smoke validation builds from that clean
context, including the encrypted agent archive, instead of depending on files
available only in the host checkout.

For LC-SPEC-004, the dedicated Community development server MUST apply the
existing Turso bundle transform before Vite scans both client and worker
modules. Excluding the prebuilt bundle from dependency optimization alone is
insufficient: its embedded WASM URL must not overflow Vite's asset scanner.
Regression coverage MUST transform the installed bundle through the actual
development configuration, and cold-browser validation must check that module
loading and an OPFS query succeed rather than relying on the page HTML alone.

## Requirements

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LC-SPEC-001 | `spec/src` MUST remain the canonical standalone package specification and MUST build with mdBook through `@lapismd/spec-validator`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LC-SPEC-002 | Protected package manifests, runtime and development dependencies, source, Storybook, Docker, script, repository-policy, and local signed runtime-configuration changes MUST update an owning canonical chapter in the same JJ change; dependency additions MUST identify the package-owned behavior they support. A copyleft implementation dependency MAY be pinned only in the development/reference host when published package source consumes a narrow injected structural adapter and documents the license and production activation gate. Developer-facing runtime documentation MUST describe the current host-owned login surface and MUST NOT require removed out-of-band controls. Development-shell layout changes MUST preserve the bounded application viewport expected by the production shell. Browser Storybook validation MUST serialize files that exercise body-ported menus, dialogs, and structural layers so teardown and interaction isolation remain deterministic. Dialog close controls MUST use a compact Lucide X in a rounded target with visible hover and focus-visible feedback, verified in the owning component story.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LC-SPEC-003 | Every normative requirement ID MUST be unique and MUST have exactly one verification row containing concrete evidence.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| LC-SPEC-004 | Repository validation MUST include formatting, specification, Svelte/TypeScript checks, unit tests, memory and Docker relay conformance, Storybook interaction/accessibility tests, static Storybook and package builds, and publish-manifest validation. Storybook MUST use a Design Core catalog layout; package theme, backend, and ordering controls; isolated defaults; and a labelled non-seeding live registry relay option defaulting to the local relay. A dedicated Vite command MUST mount the production community application against one live local relay with HMR, public-room discovery, the live signed registry catalog and plugin discussions, and every supported login method without persisting or logging supplied signer secrets. It MUST derive only public curator and publisher keys from the generated local fixture environment while allowing explicit Registry trust and authority overrides. The default checks MUST run production application stories against memory and Docker backends and MUST fail on every Svelte runtime diagnostic written to the warning or error console. Live connection failures and locally persisted endpoint changes MUST remain observable in the production composition. Shell-backed stories MUST opt into the generic full-viewport canvas marker while leaving application-frame styling in the production component. Local Storybook and the Vite debug application MUST send COOP `same-origin` and COEP `credentialless` so the Turso/OPFS worker lane can run without requiring credentials for external avatars or emoji, and MUST exclude the driver's prebuilt browser bundle and shared worker package from dependency optimization; hosts without isolation MUST continue through IndexedDB. |
| LC-SPEC-005 | Repository guidance MUST require production-component Storybook scenarios, consumer-usable documentation, real interaction and accessibility evidence, human-gated visual baselines, and checkout-local Storybook processes and ports. The local Storybook lifecycle MUST supervise one server per checkout and configurable port, provide explicit stop and clean-restart commands, terminate only matching process trees, and refuse to replace a listener owned by another checkout. Retained full-shell stories MUST exercise their primary controls; obsolete shell variants MUST not remain as misleading catalog examples. Repository guidance MUST require the public `CommunityChip` for chip-like labels and interactive tokens, with typed size, tone, and square-shape variants composed from Design Core Badge and Button primitives, and the aggregate specification check MUST run a tested repository policy lane that rejects direct Badge use outside that component, native or forged chip markup, and consumer CSS that restyles chip appearance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LC-SPEC-006 | Explicitly deferred, externally blocked, manually gated, and deliberately excluded Community work MUST be recorded in the canonical deferred-work ledger with a stable ID, owner, state, related requirement, concrete outcome, and exit condition. Current-behavior chapters MUST cite the stable deferred ID when an omission affects their advertised scope. The aggregate specification check MUST reject duplicate or malformed ledger IDs, unsupported states, incomplete rows, invalid requirement links, and prose references to unknown deferred items. Completed work MUST remove or replace its ledger row in the same change that adds normative requirements and verification evidence.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| LC-SPEC-007 | The README MUST provide a concise package overview, registry installation, Svelte peer requirements and a link to the published specification. It MUST link focused guides for public package subpaths, host-supplied trust configuration, source disposal, registry materialization and development operations. README guide links MUST work from both GitHub and npm.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| LC-SPEC-008 | GitHub Actions MUST build canonical `spec/src` with mdBook on specification pull requests and publish the generated book to GitHub Pages only from `main`, including manual dispatch. Generated output MUST remain untracked.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

For LC-SPEC-002, browser authentication contracts generate disposable import
secrets inside the browser context, clear them after use, and report only the
derived public identity and behavioral results.

`@lapismd/spec-validator` is development-only governance tooling. Published
runtime dependencies use ordinary npm semantic-version ranges and never local
workspace, file, or link dependencies. The package-owned rebuildable event
cache uses `idb` for its durable fallback and lazily loads
`@tursodatabase/database-wasm` browser bundle only when the host meets the OPFS
isolation requirements. The package-owned chat authoring surface uses the published
`@lapismd/mira` package and its public CodeMirror peer APIs for live Markdown,
completion, selection, and keyboard behavior. The direct dependency range is
`~0.1.2`, and the committed lock resolves published npm `0.1.2`. Design Core
remains the owner of the surrounding buttons, dialogs, inputs, progress, and
application chrome.
The package manifest exposes the production NIP-29 catalog source through a
lightweight `registry/nip29` subpath so Notes can reuse protocol and proof
policy without importing Community's presentation barrel.

For LC-SPEC-002, the package manifest exposes `CommunityMessage` and
`CommunityChatComposer` through focused component subpaths with their public
presentation types. Consumers that need either component MUST be able to avoid
the aggregate component barrel and its unrelated browser-runtime graph.

The package manifest exposes NIP-34 project collaboration through the
lightweight `projects` subpath. The canonical protocol and architecture
chapters own that source, event-builder, deterministic-reducer, pagination,
patch, and hosted-read boundary; components consume it without importing
transport internals.

Relay conformance tests live under the test-only package entry point. They run
in memory by default and may target the disposable Docker relay without adding
environment-specific branches to production controller or materializer code.
The opt-in registry media smoke uses a unique cold Storybook port with explicit
relay, trust, and Blossom inputs from the disposable fixture; it also verifies
the independently materialized static site. Ordinary isolated stories remain
deterministic and do not require that stack.

The `src/registry` public entry point follows the component specification
chapter because it supplies the typed models and projection-loading boundary
consumed directly by the registry presentation components.

The agent owner-proof verifier uses the direct `@noble/curves` dependency for
BIP-340 signatures. The committed lockfile resolves Design Core from the npm
registry. An ignored local package hook may substitute a sibling artifact for
source validation without rewriting the committed dependency metadata.
Refreshing that substitute so Column Canvas controller types stay assignable
under `exactOptionalPropertyTypes` updates only the tarball integrity.

The agent UI acceptance lane resolves the upstream Bits UI 2.19.2 lifecycle
fix and verifies it with cold application navigation. Unrelated dependency
resolutions remain unchanged. Visual baseline approval remains manual.
The clean installed-consumer dialog check depends on a published Design Core
export [deferred: DEFER-OPS-001]. Visual approval and release/deployment remain
human gates [deferred: DEFER-UI-002] [deferred: DEFER-OPS-002].

UI changes follow catalog discovery, API/example inspection, composition, and contract verification. `pnpm check:ui` is included in `check` and the specification check lanes, and therefore in `checks`. New variants update the owning component, its catalog entry, and interaction coverage together. The square muted chip is the approved token for `jj-sync` and similar label chips. Changed visual stories remain pending human review; automated checks never approve baselines.

The dedicated Community Vite application enables relay application
authentication only when `VITE_COMMUNITY_RELAY_AUTH_URL` supplies an explicit
HTTP origin. Its development-only pasted-private-key login MAY persist that
secret in `localStorage` so refresh restores the identity, and MUST show a
dismissible toast that can forget the stored key. The WebSocket relay remains the single Community, Registry, and
Projects event endpoint; the optional HTTP origin is used only for the relay's
application-session API.

`pnpm test:auth:docker` is the deterministic cross-repository evidence lane for
that contract. It builds the current sibling relay, uses generated ephemeral
secrets and local fake providers, and MUST NOT require, persist, or log live
OAuth credentials.

`community-local` owns the persistent cluster lifecycle. This package keeps the
Vite public configuration for LC-OPS-005; the relay image and `local-admin`
remain owned by the sibling relay repository.

`pnpm test:agents:archive:browser` is the local acceptance lane for OPFS cache
replay and encrypted agent-history pagination. It runs against the canonical
local Community server in an isolated browser profile and publishes no events.

Guarded local package substitution may point at an ignored Design Core tarball
for cross-repository consumer verification; the hook retains the published
semver dependency whenever that local artifact is absent. The committed
lockfile pins the current tarball integrity so frozen local fixture builds use
the same reviewed package bytes. Constrained AppShell SurfaceLayer validation MAY refresh that integrity after
repacking the sibling Design Core artifact, including teardown fixes and the
root-hosted mobile surface-layer API used by Community project sheets, without
changing the published dependency range.

For LC-SPEC-002, the package README summarizes Community capabilities and
links the usage guide, which describes implemented messaging transports,
Inbox actions, unified Agents and project channel canvases and links the owning
protocol contracts and public UI catalog examples. Verification distinguishes a
failed aggregate command from successful cold Storybook partitions, preserves
existing live-only exclusions, and records functional checks separately from
pending human visual review.

The aggregate `pnpm checks` command uses `test:storybook:all` for complete
browser coverage. That lane runs all eight Vitest shards sequentially in fresh
processes and preserves their diagnostics and failure status. Focused story
selection remains available through `test:storybook`; aggregate validation
MUST NOT filter tests, retry away failures, or relax accessibility checks.

Packaging compiles the public `./build/vite` helper to JavaScript and declarations.
The source helper remains shared by this repository and its consumers; ordinary
package validation must verify the built export exists.

Build-helper tests compile the public declaration and verify that it does not
export a Vite peer dependency through its return type. The implementation remains
checked against the owning Vite Plugin contract at build time.

The README provides the package overview and installation entry point.
`docs/usage.md` owns public package subpaths, the typed catalog example,
host-supplied trust configuration and source disposal. `docs/registry.md` owns
registry architecture and materialization; `docs/development.md` owns local
application, authentication, Storybook and UI-pattern guidance. README guide
links use GitHub URLs so the npm-rendered README can reach repository-only docs. The independent specification workflow builds canonical
mdBook source without runtime dependencies or relay/application activation.

LC-SPEC-004 browser process entrypoints MUST apply the pinned Vitest Chromium
garbage-collection controls after each isolated file, with a finite threshold
derived above the temporary filesystem’s total capacity. Focused, aggregate
and Docker Storybook entrypoints MUST retain the same complete targets, failure
status and diagnostics. Garbage collection is a mitigation, not proof that every
transport failure has the same cause; retries and relaxed deadlines remain
prohibited. LC-UI-001 readiness assertions MUST await finite dialog transitions
and accessible dynamically loaded editors before asserting the original state.

LC-SPEC-004 the registry fixture image MUST copy the reviewed patch files before
frozen dependency installation and ignore checkout-local package hooks. Its
manifest and lock MUST resolve released registry packages; building the image
MUST NOT require a sibling Design Core tarball context.
The fixture build MAY declare a build-only V8 memory budget within the Docker
VM capacity; the runtime image MUST retain its ordinary heap defaults.
