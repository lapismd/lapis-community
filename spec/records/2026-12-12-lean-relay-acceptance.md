# Current relay and legacy observability acceptance

The user approved aligning Community’s live acceptance with the lean relay on
12 December 2026. Relay commit bc1144aa53b034cbb0808064a6ba36d75e492bcd
deliberately removed managed agents and observability. Current relay source is
c7fbf3196d9235f8a04235f6e62b6f9da9eaa2ec; historical NIP-AO documentation still
refers to removed implementation and cannot enable a capability.

Before editing, the fresh `pnpm test:relay:docker` reproduction passes 16 of 17
cases and fails the obsolete activity-true assertion. Current acceptance now
requires absent observability/runtime/managed capabilities and fail-closed
managed provisioning without publication. The old encrypted activity, owner
isolation, presence, follow and archive assertions are retained as a complete
separate explicit loopback-only legacy compatibility contract. No source relay
feature is restored, no test deadline or privacy assertion is relaxed, and no
legacy result can qualify the current relay. Final qualification is pending.

Qualification on 13 December: the current Docker relay lane passes all 18
cases on the unchanged new acceptance source after Docker was restarted. Earlier
runs timed out at unchanged five-second limits in capability/writer projection
cases; one retest could not start because Docker was stopped. No deadline was
raised. The canvas unit regression also passes unchanged in isolation (1 case);
the complete unit family now passes 1313 cases with two existing skips.

A source diff confirms the entire legacy body is unchanged except the exported
function name, describe label and signature formatting. Explicit legacy
collection finds the retained complete contract on a configured loopback URL.
Missing URL, HTTP protocol, non-loopback host and URL credentials each reject
before collection. Legacy observability was not executed against a retired
relay and does not qualify the current relay.

All eight specification lanes, source/UI/architecture checks, Svelte/TypeScript
checks, the production package build and publint pass. Current Docker Storybook
and relay-to-site qualification, plus final-head hosted CI, remain gates.
