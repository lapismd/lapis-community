# Invite status visibility during dialog entry

Final-head hosted run 49046211613 passes groups 1–7, including the repaired
UTC grouping case, then passes 53/54 cases in group 8. CreatePrivateChannelInvite
fails an immediate status visibility assertion while the public dialog is
entering; its generated link and callback assertions already passed. The status
is rendered inside the dialog’s finite opening transition.

Use the existing exact visibility helper for both created/copied status
assertions. Preserve the generated URI, all callback counts/arguments, clipboard
status text and denied-join/input-retention scenario. No production component,
assertion, story deadline, case collection or visual baseline changes.

Exact cold invite-file, complete UTC group-8 and source/hosted qualification
remain pending. All original failures remain recorded.

The exact two-case invite file and complete 54-case UTC group pass with the
visibility repair. Architecture correctly rejects the additional import’s
one-line growth (88 to 89). Extract the unchanged creation play into a bounded
owner and lower the original story budget, without raising any limit. Final
post-extraction checks remain pending.

After extraction, the exact invite file again passes both cases and the complete
UTC group passes all 54. The story budget drops from 88 to 69 counted lines.
Spec-first correctly requests the generic scripts/registry verification mapping
for the baseline ratchet; that canonical chapter is now updated as well.

Final extracted source passes all eight specification lanes, UI/architecture
audits, Svelte/TypeScript checks (zero diagnostics), package build and publint.
The modified story’s Svelte autofixer reports no issues or suggestions.
Final-head hosted qualification remains required.
