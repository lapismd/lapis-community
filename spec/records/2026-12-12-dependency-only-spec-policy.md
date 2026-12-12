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

The isolated attempt is not qualified for merge. Main's Design Core lock points
to a checkout-local 0.1.2 archive with integrity beginning `sha512-zZfiiEZ+`.
A normal targeted tooling install resolves the published 0.1.2 artifact, whose
integrity instead begins `sha512-kHMxtchF`. The unchanged UI reuse checker then
reports two missing exports. Equal version labels do not establish identical
runtime bytes. This source dependency-cohort repair and its functional
acceptance remain in PR 3; the isolated policy attempt is closed rather than
using the archive or waiving the functional gate.
