# Dialog and room render boundaries

The exact cold Dialog/Room run initially produced one failure and two passes.
The Dialog close target measured 30.400024px during its opening scale transition.
Acceptance now awaits the existing exact 32px target and 16px icon before
capturing footer and scroll geometry. The asynchronous room-error story awaits
its existing visible-error assertion. No assertion or timeout is weakened.

The exact two-file cold rerun passes all three cases. All 14 cases across the
12 Community Patterns files pass in a separate fresh browser process. The seven
specification lanes pass. Full catalog, quality and Docker/relay acceptance
remain separate gates; the upstream Bits UI Command fix is still unreleased.

A diagnostic on the restored registry graph completed all 23 first-group files
with 122 passes and three failures: EmptyModelCatalog, Dialog and room relay
error. This produced no RPC error; the earlier transport failure remains
unexplained. Focused results do not establish full catalog acceptance.

Further source qualification uses the identical upstream fix applied to the
consumer's pinned Bits UI 2.20.2 tag33186c8c. The two new regressions failed
before and passed after, all 28 Chromium Command cases pass, and package types,
utilities, build and publint pass. The validation-only archive SHA-256 is
146ec1a788d9d6d9db794c0d42338f898c2ae9fa89e4a440a559640ed8843c35.
It must never replace a published version; temporary consumer qualification
restores the registry manifests, lock and installed graph on exit.
