# Timezone-independent local-midnight grouping acceptance

Hosted run 49044266540 passes groups 1–5 and 95/96 cases in group 6.
ChannelIdentityBoundaries fails its day-start continuation assertion. Its fixed
22:59Z and 23:01Z instants straddle London’s September local midnight, but
remain on the same calendar day in GitHub’s UTC browser. A fresh explicit UTC
probe reproduces exactly one failure before editing.

Construct the same authored 23:59/00:01/00:02/00:03 instants from local calendar
components instead. This retains the two-minute gap, author, unread boundary,
continuation assertions and production grouping behavior in every timezone.
No assertion, deadline, diagnostic or visual baseline changes.

The probe uses the unchanged production Vitest configuration with only
Playwright’s explicit context timezone and normal viewport applied from an
ignored local config. Final UTC, Europe/London and Asia/Taipei acceptance and
full source/hosted qualification remain pending.

The exact story now passes in three fresh browsers: UTC, Europe/London and
Asia/Taipei (one case each), with all original assertions. Svelte MCP autofixer
reports no issues or suggestions. The complete affected 96-case UTC group and
final-head hosted/full source qualification remain pending.
