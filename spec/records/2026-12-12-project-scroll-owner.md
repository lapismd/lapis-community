# Project graph scroll ownership and public contracts

The additional Projects, Activity and Repository Log Navigation files reproduce
ten failures with both the parent and candidate message-label source. Complete
public ID/file labels, combobox/list-item semantics and finite popup visibility
repair nine stale contract failures without weaker assertions or longer deadlines.

The exact DirectSelectionBeyondFirstPage case exposes a product defect in the
shared virtual-row owner: it discovers an outer scroll container before the
nearest Design Core ScrollArea installs its overflow styles. The chosen outer
viewport has scrollHeight equal to clientHeight even though the inner virtual
extent is 2916px tall, so scrolling index 50 clamps to offset zero. Waiting for
height, a Svelte tick or an animation frame does not change that wrong owner.

The owner now recognizes the nearest public scroll-area-viewport part during
startup, retaining generic CSS-scroll fallback. No delayed-scroll workaround is
needed. The exact cold case goes from one failure to one pass. Its strengthened
contract proves a fixture larger than 40 entries, the selected link fully within
its viewport, and fewer than 40 materialized rows. It uses semantic list items
rather than an incidental li tag, preserving history and independent copy actions.

All 46 cases across Projects, Activity, Commit List, Repository Log and Log
Navigation pass in a fresh browser process. Additional Task Details and Review
Conversation coverage finds two stale button queries for the public reviewer
combobox. The exact three-case conversation file then passes; all seven files
pass all 50 cases in a fresh browser process. GitHub-manager readiness has a
bounded contract owner; the Projects story hotspot shrinks.

Complete catalog, source checks, package/consumer and relay qualification remain
separate gates; visual review and the unreleased upstream Command repair remain
pending.

Full quality/types and seven specification lanes pass. All 1309 units pass with
two existing skips; package build/publint, six packaged-consumer viewport/theme
contracts and static Storybook pass. Every changed Svelte file has no official
autofixer issues. Broader source-archive catalog and relay gates remain open.
