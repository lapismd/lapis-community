# Dependency-only specification evidence

The shared published Node-only validator 0.2.2 classifies existing dependency
version updates and recognized lock refreshes from actual before/after bytes,
independently of author. Community enables that narrow spec-first exemption.
New or removed edges, scripts, exports, implementation, mixed changes and
unreadable evidence retain their canonical requirements. Functional acceptance
is independent and unchanged.

This slice changes only the tooling dependency, its lock closure, validator
configuration and owning policy/evidence. Broader Community dependency and
functional CI repairs remain in PR 3 and are not qualified by this policy slice.

Validation: real resolved-config probes accept a version-only change, reject
script changes and reject new edges; disabling the option rejects the same
version-only change. Doctor, specification validation, book build, spec-first,
architecture and changed-file formatting pass. The SDK's stricter links check
found two checkout-relative sibling links, now replaced with their existing
portable canonical GitHub destinations.

The aggregate spec check also runs functional UI reuse. That lane retains two
pre-existing failures: the unchanged main UI catalog names dialog and confirmation
exports absent from main's unchanged Design Core 0.1.2 lock. The source checker,
catalog and runtime lock are unchanged by this tooling-only slice. PR 3 owns
that dependency-cohort repair and its functional acceptance. No checker or rule
is removed or relaxed here.
