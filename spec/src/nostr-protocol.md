For LC-UI-037 and LC-SPEC-004, live relay acceptance MUST follow the lean
NIP-29 relay’s advertised capabilities after the user-approved retirement
alignment. Agent observability, runtime snapshots and managed-agent provisioning
MUST NOT be inferred from legacy protocol documents. The live contract MUST
assert unavailable capabilities and reject managed provisioning without a
publication. The complete legacy owner-isolation and encrypted-activity
assertions MUST remain in a separate explicit loopback-only compatibility lane;
that lane cannot qualify the current relay.

LC-UI-040 transcript session fixtures MUST emit typed events and end-of-stored-
events before subsequent live delivery, matching the production replay boundary.
Real batching and signature verification MUST remain unchanged.

For LC-UI-040, linked-account signer readiness acceptance waits for connection
and the document-owned reconnect toast within the governed startup budget;
dismissal, authentication and navigation outcomes remain required.

# Nostr Protocol and Trust

For LC-ARCH-008, saved timeline positions are local presentation state. Updating a reading anchor MUST retain its owned presentation object and MUST NOT publish a Nostr event or invalidate the mounted application or conversation tree; drafts remain independently reactive.

For LC-UI-036, selecting a review activity card resolves `review:`, `review-update:`, and `review-comment:` ids back to the pull request that already owns those events.

For LC-UI-037, agent `runtime_set` thinking is taken only from advertised catalog options, including `xhigh` when a harness lists it, and is omitted when the selected model advertises none. The editor lists only the selected harness catalog after the Command View Filters tabs choose that harness.

For LC-UI-044 and LC-UI-049, live and canonical transcript records keep `type: "plan"` with `{content,status,priority}` entries. The latest snapshot replaces the turn list in place, and an empty snapshot clears it. Public tool rows keep the invocation name and show command or kind when the envelope includes them; leftover file and command kinds stay hidden.

For LC-UI-049, v2 checkpoint manifests bind exact commit targets to the signing agent and reusable context pages. Clients validate repository, group, scope, span and baseline operation bindings before assembly. Kind `23908` is a bounded, sequenced, transient snapshot; it is never queried as history or written to the archive. Completed durable records replace matching live previews. Rendering owner-encrypted request activity in its original thread reuses already validated kind `24200` records in memory and MUST NOT publish synthetic message events.

For LC-ARCH-028, Community workspace, inbox, and composer submission contracts
are owned beside the controller rather than under presentation models. Login
method descriptors used by Keytr live under `src/auth`. The protocol barrel
re-exports registry-control helpers so Community internals can import them from
`src/protocol` without a deep path. Task entity links use
`lapis-community://task?owner=&d=&id=` so composer slash chips open the same
repository task as `#/projects/repository/<coord>/tasks/<id>`.

For LC-NOSTR-021, profile-avatar and custom-emoji file selections use the
relay's authenticated Blossom-compatible media upload endpoint before publishing
profile metadata or the emoji set. Upload authorization binds the SHA-256 digest,
short expiration, and relay host, and clients MUST verify the returned descriptor
URL, digest, size, and image MIME type before storing the media URL in drafts.

## Relay Presence Extension

Relays advertising `lapis_presence.version = 1` support authenticated kind-20001
connection heartbeats every 60 seconds and a 180-second server-time lease.
An explicit `presence-mode` tag changes the account preference (`auto`, `away`,
or `offline`); ordinary heartbeats never change preferences. Clients include a
monotonic millisecond `presence-sequence` to order same-second updates.

The client subscribes to relay-authored kind-20001 events with requested `p`
subjects before making signed NIP-98 `/query` requests for kind 40902 and those
authors. Each requested subject receives a verified relay-signed result with
`presence-mode`, `presence-revision`, and `expiration` tags. Only the advertised
relay signing key may assert a different subject. Newer revisions win; expiry,
missing results, invalid signatures, and transport failures cannot imply Offline.
Unsupported relays disable presence choices. NIP-38 text status is independent.

Clients serialize explicit preference publication after in-flight background
presence work, then fetch the relay-signed confirmation before resolving the
action. Only one manual preference operation may be pending. Closing the
session prevents a queued preference from publishing after the background
work settles.

The verified owned-agent directory and Buzz-compatible bridge are specified
in [Agents and saved activity](agents.md). Ordinary profile metadata and bot
roles do not establish the owner relationship.
Registering an existing agent MUST publish an owner-signed kind `30177`
replaceable discovery event whose `d` tag is the normalized agent public key.
Relay acceptance records the owner's discovery intent; the directory MUST keep
the agent hidden until a valid agent-signed kind `0` profile independently
attests to that owner.
Persona management MUST keep the owner-signed `30175` definition, owner-signed
`30177` instance, and agent-signed kind `0` profile as separate authorities.
Creating or editing an unlinked reusable persona MUST publish only kind `30175`;
it MUST NOT manufacture an instance link or mutate a public profile.
Relay directory reads MUST begin independently of optional local activity
archive restoration.
The instance links the persona's exact `d` value and records name inheritance
explicitly; matching strings never imply inheritance. Persona prompts remain
plaintext saved configuration and do not become active runtime state.
Buzz's numeric NIP-11 list does not advertise `OA`, `AO`, or client-side
NIP-44. A valid relay `self` key and NIP-29 permit authenticated directory
probes, with NIP-16 or `AO` enabling ephemeral observer subscriptions. The
query results must still satisfy signature and owner-attestation verification.

For LC-NOSTR-025, controller telemetry and controls use kind `24200`. A control
is a fresh owner-authored event with exact `p`, `agent`, and `frame=control`
tags, an optional group tag, and NIP-44 ciphertext addressed to the verified
agent. Community preserves controller-issued scope keys unchanged for cancel
and reset, and sends a permission response only for an unexpired request and an
outcome present in that request's decrypted offered set. Expired requests leave
pending state locally without sending a decision. A waiting turn becomes unknown
until authoritative telemetry confirms further execution. Late telemetry
sequences cannot reactivate a completed live scope.
Permission-expiry coverage asserts the empty pending list, unknown execution state,
controller-status notice, and absence of an outbound decision together; formatting
repairs preserve each of those assertions.

Runtime and memory administration extend this same envelope at control version
`2`. `runtime_get` and `runtime_set` omit `h`; runtime changes contain at least
one catalog value or an explicit provider-independent `approvalPolicy` of `ask` or `allow-all`. A native `permissionMode` remains an independent optional catalog value. Missing legacy approval selections migrate to Allow all on save; future Ask selections MUST be persisted explicitly. Policy changes apply to the next new or continued turn, leaving in-flight approvals unchanged. Requested and effective policy metadata MUST remain distinct from unreported native mode state. A `runtime_state` snapshot advertises a catalog
for each listed harness so the owner client can offer that harness's models
before saving. Selecting a listed harness whose catalog is still empty MUST
refresh `runtime_get` for that harness and keep loading until a later
`runtime_state` arrives. A later `runtime_state` still updates that owner-only profile
after the matching request has settled. `memory_list` and `memory_action` carry the exact
configured channel in both content and `h`, and a memory action identifies
either one candidate for approve or reject, or one accepted memory for
retraction. Fresh `runtime_state` and `memory_state` telemetry is correlated by
request ID, updates owner-only profile state, and is excluded from the durable
activity archive and catch-up cursor. A fresh `administration_error` response
MUST reject the matching pending request with its bounded message and MUST NOT
enter activity history.

Runtime and memory observer payloads are parsed beside the controller. Control
command validation lives beside the session factory. NIP-29 management command
templates and bounded content-window filters live beside the community source
factory. Room, message, and inbox projectors are dedicated modules composed by
the workspace factory.

Protocol-backed presentation follows the package's portable, published Design
Core semver boundary; dependency refreshes do not alter event interpretation or
trust decisions. Exclusive task and review list filters are presentation-only
and do not change signed work-item events. Their child indent is chrome only.
Page-scoped multi-select Activity event-type filters likewise hide already-projected items without
changing signed events.

For LC-NOSTR-007, public channel and forum message projections MAY retain their
verified source event so an explicit copy action can export the complete signed
envelope. Decrypted private-message rumors MUST NOT use that public-event path.

For LC-NOSTR-010, accepted kinds `9007`, `9000`, `9001`, `9021`, and `9022`
from the authoritative relay MUST remain available through bounded channel
history and live subscriptions. Channel presentation MUST project them as
standalone creation, addition, removal, join, or leave activity without message
mutation controls; referenced members MUST use the shared interactive member
reference, and the connected identity MUST be labelled `You`.

For LC-UI-033, the plugin-release review ledger MUST enumerate each distinct
signed release event in the canonical plugin-release group, retain its verified
inspection and configured-curator decisions, and remain deterministic across
reordered or duplicated relay replay. Release and curator activity counts are
derived presentation data and MUST NOT introduce a second protocol or source of
truth.

## Requirements

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LC-NOSTR-034 | Channel kind `9` messages and NIP-22 forum comments MUST publish a `p` tag for every explicit composer mention pubkey and every NIP-27 content mention pubkey in addition to the existing parent-author `p` tag. Mention `p` tags MUST be unique, lowercase 64-character hex pubkeys, and MUST NOT replace NIP-27 `nostr:npub` content mentions as the read-model identity of a mention.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| LC-NOSTR-033 | Agent edits MUST preserve signed persona, instance and ownership records internally, copy shared definitions before relinking only the selected agent, and preserve unknown configuration fields. Owner-signed instance DM allowlists MUST default to owner-only. Selecting a listed harness whose catalog is still empty MUST refresh `runtime_get` for that harness. Kind-24200 processing controls MUST correlate request IDs and revisions and trust only verified controller acknowledgements, never relay acceptance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| LC-NOSTR-032 | Conversation identity MUST include transport and immutable participants or relay/channel scope. NIP-17 creation MUST default to encrypted transport, limit recipients to eight, include sender recovery, preserve NIP-27 mention identity, reuse prepared deliveries across retries and reconnect, and page history with bounded decryption. Buzz private DM discovery MUST verify metadata and membership, preserve its original kind-9 transport, and apply relay-signed kind-30622 visibility; explicit kind-41010 open/reopen and kind-41012 hide MUST be capability-gated. Inbox MUST group incoming DMs, mentions and participated threads with shared read cursors, ignore own/control events, and retain controller selection. Private activity MUST be partitioned by the full conversation identity.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| LC-NOSTR-001 | Registry releases, curator decisions, forum topics, replies, and reactions MUST use the standard Nostr event kinds and tag relationships defined by the package protocol implementation. Community presentation MUST retain signed registry publisher-authorization and registry-head control events for verification and caching while excluding them from timelines, inboxes, last-activity summaries, and search results. Community search presentation MUST project kind `0` results as profiles, kinds `9`, `11`, and `1111` as messages, map each message's NIP-29 `h` tag to its configured application room when available, and MUST NOT present other event payloads as message content. Authenticated settings media uploads MUST select ordered HTTP(S) servers from the identity's latest valid signed BUD-03 kind `10063` event when present, bind the upload digest, server host, expiry, and Lapis purpose declarations in the signed authorization, and accept only hash-addressed image descriptors whose top-level values and optional BUD-08 NIP-94 `url`, `m`, `x`, and `size` tags agree with the uploaded bytes. BUD-10 references MUST preserve ordered `xs` and `as` discovery hints, require a lowercase digest and extension, try explicit servers before injected author lists and configured fallbacks, bound downloads, and accept bytes only after declared size and SHA-256 verification.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| LC-NOSTR-002 | Relay access that requires authentication MUST use NIP-42, and browser publishing MUST remain behind a user-controlled `CommunityIdentity` signer. NIP-07 MUST remain the default browser connector, while host-supplied NIP-46, generated-account, or imported-key flows MUST resolve the same signer boundary without exposing secret material to presentation components. Replacing an anonymous reader or previous signer on a live transport MUST authenticate a separate author-bound connection without interrupting existing read subscriptions, and rejected protected mutations MUST retain the relay's original reason.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| LC-NOSTR-003 | The materializer MUST verify event signatures, preserve a successful boundary-verification result for deterministic downstream projections without mutating immutable caller-owned events, and MUST treat release and approval events as authoritative only when their authors match configured trusted publisher and curator keys. Community room, message, and inbox projectors MUST remain dedicated modules composed by the workspace factory.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| LC-NOSTR-004 | NIP-29 group membership and relay acceptance MUST be treated as transport and moderation controls, not as proof that a registry event is authoritative. Relay-owned Blossom storage MAY supply a manifest or resource only by its signed SHA-256 and size; successful relay retrieval MUST NOT bypass publisher, curator, schema, or integrity validation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| LC-NOSTR-005 | Registry projections MUST be deterministic for the same trusted authorities, manifest bytes, event set, and generation timestamp.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| LC-NOSTR-006 | Community relay implementations MUST verify published events and provide deterministic filters, NIP-45 multi-filter counts, live subscriptions, cancellation, replaceable-event handling, author-bound NIP-42 authentication, and NIP-29 state transitions through the public relay contract. Count results MUST preserve exact or approximate state and optional HLL metadata, deduplicate overlapping OR filters, ignore filter limits, and retain the numeric single-filter compatibility API. Memory, Storybook, and Docker conformance lanes MUST seed the same signed scenario builder, including its multi-author forum reply history.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LC-NOSTR-007 | The NIP-29 community source and its registry adapter MUST treat relay URL plus group ID as room identity, read authoritative state only from the owning relay, allow configured mirrors to supplement content reads, and publish commands only to the authority. When public-room discovery is enabled, the source MUST discover non-hidden kind `39000` groups from the authority, classify channels and forums from `supported_kinds` with Buzz `channel_type=stream` or `channel_type=forum` as a compatibility fallback, subscribe to their subsequent state and content, and merge them with explicitly configured rooms without duplicates. A locally persisted relay-URL change MUST rebuild the source session before it can become the new authority. Latest valid kind `0` metadata MUST project into normalized member and personal-settings models without mutating the supplied signed events during verification. Profile edits, including picture metadata, MUST merge and publish kind `0`, then reconcile the accepted event into both normalized settings and member models; custom emoji edits MUST replace only the connected author's parameterized NIP-30 kind `30030` set, while the read model deterministically merges community sets. Group reactions MUST carry their NIP-29 `h` context so public readers can retrieve them. An undirected message submitted from an open forum topic MUST be a NIP-22 kind `1111` comment whose root and parent tags both target that topic's kind `11` event, rather than a group stream message. Channel and forum projections MUST keep replies out of root timelines while retaining them in threads, aggregate root reply and reaction summaries, retain up to three newest unique reply participants in activity order, and expose the latest reply timestamp; the registry adapter MUST preserve bounded count-backed discussion reads through the same relay factory and use standard base64 for Nostr HTTP authorization. Command templates and bounded content-window filters MUST remain dedicated modules beside the NIP-29 source factory. |
| LC-NOSTR-008 | Direct messages MUST use NIP-17 sender and recipient gift wraps backed by NIP-44, validate the wrap, seal, and rumor chain before materialization, and remain unavailable when the connected identity lacks encryption support. Community MUST persist only the encrypted kind `1059` wrap and keep decrypted rumors memory-only. It MUST decrypt and materialize valid inbox deliveries from both synchronization results and the live subscription without requiring an explicit refresh. Live/query duplicates MUST merge by stable rumor ID.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| LC-NOSTR-009 | Cross-device read markers and preferences MUST use encrypted-to-self kind `30078` events with per-device addressable slots, deterministic monotonic/LWW merging, local-first loading, bounded payloads, and no plaintext logging. Registry discussion read cursors, forced-unread state, follow state, bookmarks, and composer height are an explicit versioned browser-local exception scoped by normalized relay set, plugin support group, viewer, and root topic. These personal Registry preferences MUST NOT publish NIP-29 group pin events or rewrite NIP-51 bookmark lists; same-forum suggestions MUST use bounded root, latest-reply, and count queries and fail independently of the active discussion.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LC-NOSTR-010 | Community management MUST resolve application room IDs to canonical NIP-29 group IDs and encode create, metadata update, owner delete, moderator delete, group delete, join, leave, add-member, and remove-member commands as kinds `9007`, `9002`, `5`, `9005`, `9008`, `9021`, `9022`, `9000`, and `9001` respectively, leaving relay acknowledgements authoritative. A positive join acknowledgement means `Join requested`; queued participation MUST remain pending until kind `39002` state confirms membership, then publish the original action once. Accepted-but-not-projected state MUST retain the action without blind republishing. Negative NIP-01 acknowledgements MUST preserve standard failure prefixes and relay reasons; an exact duplicate acknowledgement MUST reconcile as idempotent success. Reaction toggles MUST publish kind `7` once and delete the connected author's reaction on the second toggle; custom reactions MUST carry NIP-30 emoji tags. Permission projection MUST distinguish authored content from reactions: closed or restricted groups require confirmed membership for both, while a public write-restricted group denies non-writer posts but permits reactions. Public message links MUST encode NIP-19 event, author, and relay hints or use an injected host link builder. Direct messages, replies, reactions, and deletions MUST remain encrypted NIP-17 rumors, route recipient and sender wraps to each participant's latest advertised kind `10050` inbox relays, reject recipients without an advertised inbox, and never expose decrypted content to logs or public links. Management command templates MUST remain a dedicated module beside the NIP-29 source factory.                                                                                                                                                                                                                                                                                                                                                                                 |
| LC-NOSTR-011 | A local event cache MUST remain a verified, replayable optimization over relay events. Cache partitions MUST preserve relay provenance and scope, reject invalid envelopes, deduplicate by event ID, and retain synchronization checkpoints only after successful relay EOSE completion. Public NIP-29 events MAY be persisted; private NIP-29 plaintext and decrypted NIP-17 rumors MUST remain memory-only. Kind `1059` gift wraps MAY be persisted only as received ciphertext within the connected identity's partition.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| LC-NOSTR-012 | A cache-aware NIP-29 session MUST open live subscriptions before synchronization and fully reload authoritative metadata, administrators, and members. The optional bootstrap strategy MUST omit unbounded public-history queries while preserving complete-snapshot behavior when omitted or when paging is unsupported. Bounded content windows MUST use an exclusive `(created_at, id)` cursor, clamp limits to 1–100, deduplicate overlaps, and verify same-second boundaries before advancing a room-specific oldest checkpoint. The controller MUST persist a checkpoint only after relay EOSE, signature verification, runtime ingestion, and cache commit succeed; aborted or failed pages MUST retain the last checkpoint and resume from it on Refresh or Reconnect. Live/query races MUST remain event-ID deduplicated, and a projection MUST become current only when synchronization is complete.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| LC-NOSTR-013 | The NIP-29 community source MUST query and subscribe to NIP-38 kind 30315 events for known authors alongside profile metadata. The materializer MUST project only the latest valid general status per author, include its trimmed content in normalized member models, and treat a newer empty general status as a clear operation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LC-NOSTR-014 | Publisher authority MUST derive from the latest exact-shape curator-signed authorization for a plugin and publisher, with configured publisher keys retained only as an explicit legacy fallback. Curator decisions MUST use the canonical release group, target exactly one release event, and contain only the supported decision value. Sequenced release manifests MUST use `lapis.registry.nip29-release/2`, a canonical positive-decimal sequence, and the exact predecessor event, with contiguous sequences and unique plugin/version pairs. Legacy v1 releases MAY be retained beneath a curator-signed sequence-zero bootstrap head. Publisher-signed `withdrawn` decisions MUST target that publisher's own release and MUST remain immutable audit evidence rather than deletion requests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LC-NOSTR-015 | One public verifier MUST validate online and portable offline Nostr release proofs. It MUST verify event envelopes and signatures, pinned curator authority, publisher authorization, manifest bytes, plugin identity, artifact hash and size, and the exact curator decision. Current proofs MUST additionally verify the curator-signed head, authority epoch, release inclusion and state, manifest hash, active release, predecessor chain, and signed freshness window of at most 30 days. It MAY accept exact artifact bytes during installation or a previously verified artifact digest during later freshness checks. Offline verification MUST report that current revocation freshness still requires relay synchronization.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LC-NOSTR-016 | A live Nostr registry source MUST assemble portable release proofs only from a current install-ready relay quorum. The proof MUST include the accepted release event, its exact curator-signed publisher authorization and approval decision, the verified manifest bytes, and, for head-aware releases, the exact current head observed on that quorum. Releases admitted only through a legacy static publisher allowlist MUST NOT produce portable proofs. Historical accepted releases MUST retain their complete immutable proof while revoked, rejected, withdrawn, unknown, and unaccepted versions fail closed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LC-NOSTR-017 | Local signer accounts MUST use independently generated Nostr secret keys. NIP-46 connections MUST retain the bunker invitation and generated client key only in the host credential store, reconnect with the same client identity after session closure, reject a changed remote public key, and provide NIP-44 only through the opaque broker operation. Neither credential form may cross the plugin-facing account boundary.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| LC-NOSTR-018 | Public channel, forum, and Registry review edits MUST publish a group-scoped kind `40003` event referencing the original event. Projection MUST apply only the latest deterministic non-empty edit signed by the original author in the same group, retain the original event identity and timestamp, and ignore cross-author or cross-group edits. Author deletion MUST publish a same-author group-scoped kind `5` event and hide the referenced message. Message reports MUST be encrypted NIP-17 group messages sent to every curator in the latest verified kind `39002` role snapshots, must not change the active room or Registry review route, and MUST fail visibly when no curator or advertised kind `10050` inbox relay is available.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

| LC-NOSTR-019 | Pulse MUST load verified public kind `1` notes from configured Community read relays without adding a database or submission API. Everyone, Mine, NIP-02 Following, undeleted `+` kind-7 Liked, and optionally supplied agent-author feeds MUST deduplicate and order deterministically, exclude NIP-34 `30617:` project comments, resolve reply parents and kind-0 profiles, and ignore forged or author-invalid kind-5 deletions. Pulse publication MUST remain behind the injected signer, use kind `1` with marked reply and mention/media tags, use kind `7` content `+` for likes, and use same-author kind `5` deletion of the reaction for unlike. The recent Pulse window MUST remain memory-only and refresh only while active. |
| LC-NOSTR-020 | Community member management MUST preserve every normalized role from the latest verified kind `39001` and `39002` state, distinguish relay administrators from assignable member roles, and accept kind `39003` role definitions only when signed by the current kind `39000` relay authority. Role replacement MUST publish kind `9000` with the complete role list, including an empty list to clear roles. Built-in assignable roles MUST include `writer` and `maintainer`; `writer` remains chat and posting policy and MUST NOT imply `maintainer`. Writer-only room updates MUST encode `write-restricted` in kind `9007`/`9002` content and tags while preserving unedited authoritative metadata. Private-room invite creation MUST use a cryptographically random kind `9009` code and a canonical NIP-29 `nostr:naddr` URI; invite joining MUST reject malformed, signer-mismatched, or unconfigured-relay addresses, load the referenced group from its configured authority, and publish kind `9021` with the invite `code`, leaving membership relay-authoritative until kind `39002` confirmation. |
| LC-NOSTR-021 | The public project-forge source MUST retain ordinary signed Nostr events as authority and interoperate with Buzz Desktop project, repository, task, pull-request, update, status, kind-1 collaboration, NIP-22 comment, NIP-25 reaction, and NIP-09 deletion encodings. Project and repository enumeration MUST drain deterministic 500-event pages with the relay `before_id` boundary, deletion discovery MUST chunk address or event filters by 100, and each repository work-item load MUST issue repository-scoped `#a` filters that keep kind `7` reactions and kind `3901` jj-sync operations at a 2,000-event limit while paging kinds `3903`/`3905`, `3902`, and `3904` on their own bounded graph limits, before independently loading NIP-22 comments. Project creation MUST publish only kind `30621`; repeatable bounded `buzz-related-channel` tags MUST project alongside the home and repository channels without duplicates, and every bound channel including the home channel MUST remain available to the expandable navigation tree. Editable project settings MUST publish an owner-signed kind `30621` replacement at the existing coordinate while preserving non-editable and extension tags. Clone-less hosted repositories and explicit external repositories MUST be added separately, while a marked clone-less project task anchor MUST be created lazily and avoid real-repository coordinate collisions. Hosted and external kind `30617` create or replace, trusted `t=approval` / `t=changes-requested` reviews, and trusted `1631`/`1632` merge or close MUST require channel `CanMaintain` (group creator, kind `39001` administrator, or current member with `maintainer`) on the repository `buzz-channel`; the `30617` address owner and requested-reviewer tags MUST NOT grant that authority. A pull-request author MUST NOT publish those review decisions unless they `CanMaintain` and are the `30617` owner or administer the repository channel. Those author decisions MAY be trusted for display and MUST NOT count toward required approvals or `OWNERS.md`. Task and pull-request projections MUST preserve raw events while applying the relay's signer trust, current-tip, lifecycle, review, comment, inline-anchor, reaction-target, deletion, and event-ID tie rules. A projected comment reaction MUST match the comment's `e`, author `p`, kind `k`, and repository `a` tags, aggregate by emoji, and derive the connected author's selected state without trusting provider metadata as Nostr authorship. Browser Git reads MUST use exact-URL and method kind `27235` NIP-98 authorization against the relay's allowlisted repository and pull-request diff APIs, parse both JSON and terminal SSE results, and MUST NOT access the WalGit sidecar directly. Generic `POST /events` and `POST /query` compatibility MUST use body-bound one-shot NIP-98 credentials. |
| LC-NOSTR-024 | Browser custody transfer MUST preserve the account's canonical Nostr pubkey. After decrypting a relay envelope, Community MUST derive and compare the transferred secret's pubkey before displaying it. Completion MUST use the imported remote signer, rather than the paused managed signer, to sign kind `22242` with the exact relay URL, relay-issued challenge, and `purpose=custody-transfer`; Community MUST validate that proof before submission. Once the key has been disclosed, interruption MUST leave the account migration-pending until completion or a fresh passkey-authorized restart. |
| LC-NOSTR-026 | Keytr discovery and setup MUST use signed kind `31777` key records from explicitly configured relays. Relay validation MUST reject insecure `ws:` storage except loopback development hosts: `localhost`, `.localhost` subdomains, and the documented `local-community.lapis.md` desktop development host. Before decryption, Community MUST verify the event ID and signature, kind, expected author when reconnecting, selected RP ID, unique required `d`, `rp`, `algo`, `kdf`, and `v` tags, supported PRF version, and bounded ciphertext. Credential identifiers MUST accept equivalent padded and unpadded base64url encodings while rejecting malformed input. Private-key protection MUST accept valid `nsec` and 64-character hexadecimal secrets, reject malformed secrets before WebAuthn, and distinguish key validation from sanitized authenticator failures. New and imported identities MUST locally sign their encrypted key record and require acceptance by at least one configured relay before relay-account login. Total publication failure MUST dispose the key and request best-effort authenticator cleanup through the injected adapter. Local Keytr signing MUST satisfy the existing Community event and NIP-44 contracts. |

For LC-NOSTR-007, browser relay configuration MUST store only an explicit
override. Resetting to the host-provided default MUST remove that record before
the active session reconnects, so a later host or environment default change is
not shadowed by an indistinguishable copied value.

For LC-NOSTR-021, the source MUST resolve the relay's provider-neutral
capability document for each signed `30617` coordinate before treating an
external repository as browsable. Full ref names such as `refs/heads/main`
MUST be signed and requested as canonical slash-preserving gateway paths so
NIP-98 verification covers the exact URL received by the relay. `loadRefs`
MUST read `/refs` for HEAD and then drain `/refs/branches` continuation pages
so nested heads such as `jj-sync/<scope>/<replica>` appear in the picker
and can be partitioned onto a Sync tab.
Work-item observation MUST keep kind `3901` events that carry the
repository `#a` coordinate so repository Activity can project jj-sync
operations beside dest-Git commits and NIP-34 collaboration, retain the full
dest-Git commit SHA for History-style copy buttons, retain the full
`operation_id` and `replica_id` for the same copy buttons, label kind `3901`
rows `jj-sync` for muted square chips, and MUST keep
kinds `3902`–`3905` on that same `#a` stream as separate bounded pages so
repository Log can project
the current Jujutsu DAG from published kind `3902` revisions once a kind
`3903` view exists: ancestors of the current view heads, workspaces, and
bookmarks. The current view is the `3903` named by the latest kind `3904`
`metadata.ended_at_ms`, or the newest `3903` when that time is absent. One
row per `change_id` keeps the commit that view names. Abandoned empty
working copies and stale-view chips MUST NOT appear.
For LC-NOSTR-021, replay MUST visit each native commit once and deduplicate
parent edges after remapping rewrites and bypassing omitted empty commits.
Those display transformations MUST NOT modify signed source events.
Kind `3901` keeps the 2,000-event work-item page. Kinds `3903`/`3905`,
`3902`, and `3904` MUST use their own repository-scoped `#a` page limits.
Op Log MUST project kind `3904` operation-parent edges with a kind `3905`
tip, MUST expose commit SHAs and change hex in operation descriptions as
copy buttons, and MAY load dest-Git files for a commit recorded in that
operation's `evolution.entries`. Evolog MUST walk recorded `3904` predecessor maps and
hydrate rows from kind `3902`. Closing the Evolog column MUST clear the
rail toggle.
History copy buttons MUST copy `lapis-community://repo?owner=&d=&tab=` with
`change` for that change id, `commit` for a 40- or 64-digit id, and `id`
otherwise. Opening `change` MUST select that Log revision.
Kind `3902` `change_id_hex` (or the `i` tag) MUST become
the reverse-hex change ID shown with Design Core copy buttons beside the
commit ID copy control. Kind `3902` author email MUST drive that leading
Gravatar avatar, MUST appear in a Design Core tooltip on that avatar, and MUST
NOT appear as visible row text. Rows MUST NOT render the author display name
beside the timestamp. `createdAt` MUST use
`CommunityRelativeTime`. Rows MUST NOT render a Snapshot chip. A blank `description`
MUST render as `(empty) (no description set)`. The mapped DAG MUST
keep a forked lane open until its shared parent so the branch edge meets
the main line with a cubic join from the top of the parent row. Removing an
inner lane MUST preserve the horizontal slot of every still-active outer lane
until that lane reaches its own convergence. Selecting a mapped
revision MAY load dest-Git changed-file stats for that commit ID only; the
Log host MUST render those stats with Design Core `FileListing` and
`FileListingViewModeToggle` in the compact bordered History host chrome.
An empty revision or dest-Git `git_object_not_found` MUST render that
empty FileListing state rather than a forge error code. The host
MUST open a Design Core `ColumnCanvas`
`FileDiff` column from the already loaded dest-Git patch when a file is
selected. That column header MUST show the selected file's dest-Git
additions/deletions and icon-only unified/split and wrap toggles.
The same `#a` stream MUST project Op Log from kinds `3904`/`3905` using
`parent_operation_ids`, and MUST project Evolog from recorded `3904`
`evolution.entries` predecessor lists hydrated by kind `3902`. Kind `3905`
supplies the Op Log tip only.
Kinds `3907` and `3908` MUST use a separate bounded repository-scoped `#a`
page. A kind `3907` checkpoint manifest is usable only when every referenced
kind `3908` page is present, has the same author, scope, operation, checkpoint,
repository coordinate and group, and supplies its exact unique page index.
Records MUST remain in strictly increasing sequence order. Missing, extra, or
unreferenced pages MUST NOT appear as agent context.
Successful JSON GET responses MAY be retained briefly in a bounded in-memory
cache scoped by relay URL and signer public key. Progress-stream responses MUST
not be cached, and a successful forge mutation MUST invalidate that cache.
Provider merge commands MUST bind the full expected pull-request head in their
NIP-98-authenticated JSON payload and poll the relay operation outside the read
cache until it explicitly completes or fails.
Community MUST project the same `CanMaintain` decision the relay enforces
from verified kind `39000`/`39001`/`39002` snapshots and MUST NOT treat a
`30617` `maintainers` tag, requested reviewer, or announcement signer as a
hidden superuser. A `30617` owner or channel administrator who `CanMaintain`
MAY have a trusted review decision on their own pull request; an ordinary
maintainer-author MUST NOT. Self-approvals MUST NOT satisfy required
approvals or `OWNERS.md`. Hosted WalGit repositories that advertise merge plus
relay-owned default-branch protection MUST publish the merging maintainer's
signed `1631` only after the coordinator confirms the protected-ref update.
Provider-authoritative GitHub pull-request roots that already carry
`external-provider` provenance MAY keep a same-signer bridge `1631`.
`OWNERS.md` on that protected tip MAY add path reviewers and MUST NOT loosen
channel create, review, or merge defaults. The relay-owned protection document
MAY persist a versioned list of named rulesets with Active/Disabled
enforcement, include/exclude targets including all heads, per-rule bypass
actors, independent restrict create/update/delete flags, and required
approvals. Additive `protected-ref` announcement tags remain an implicit
Active rule that restricts updates and deletions without bypass. Empty new
documents MUST NOT imply default-branch protection until a ruleset matches.
Legacy `{protected_patterns, required_approvals, admin_bypass}` documents
MUST migrate to one Active Default rule. Community MUST show those
repository permission and protection settings on the `options` surface
opened from the project overview rail, not on Overview. Permissions MUST
open the home-channel member command in place. Trusted task
assignment and task status MUST use the same
`CanMaintain` set; the issue author and `30617` owner MUST NOT assign others
or change task status unless they `CanMaintain`. Buzz Desktop MAY still
display other author-trusted reviews; Lapis Community MUST NOT, except the
owner or administrator self-review exemption above.
A Log-selected dest-Git commit MUST open a NIP-34 pull request with `branch-name` `review/<author-npub>/<change-id>`, where the npub is the creating maintainer and the change id is that revision's `change_id_hex`. The client MUST NOT create the Git ref; the relay publishes it when the pull request is stored so Files can list it. The Create review base defaults to the advertised live default branch. A selected base is published as `target-branch`; an unknown base omits that tag. Merge MUST treat a missing `target-branch` as the repository's live default branch. The `c` tag MUST be that commit, which Log revisions record from the jj revision `commit_id`. The changed-files header uses the same selected commit. Submitted pull-request reviews MUST remain signed kind `1` collaboration
events rooted at the pull request and repository, bind the reviewed commit with
`c`, and use exactly one `t` value: `review-comment`, `approval`, or
`changes-requested`. Line comments MUST retain the existing
`inline-comment`, `file`, `side`, and `line` tags so the relay can map
them to provider-native review comments without changing Nostr authorship.
Trusted `1630` through `1633` events MUST remain individually available to the
client projection for review history while only the deterministic latest event
sets effective lifecycle. Kind `1` events carrying `t=review-request` MUST
remain visible as review activity; only a trusted root actor may extend the
Nostr reviewer set, and an external reviewer tag is presentation provenance
rather than a Nostr authorization grant.
The project activity reducer MUST distinguish review requests, approvals, and
change requests from ordinary collaboration comments. Approval and change
request outcomes MAY supply derived presentation detail and review-aware weekly
totals, but those labels MUST NOT replace or alter the underlying signed event.
Dest-Git commit and review-update activity items MUST retain the full commit
SHA so Activity can offer a History-style copy control. Kind `3901` jj-sync
items MUST retain the full `operation_id` and `replica_id` so Activity can
offer the same copy controls labelled operation ID and replica ID on one
title row that wraps only when both cannot fit, and MUST
keep a `jj-sync` label distinct from dest-Git hashes.
GitHub connection creation, complete replacement, and revalidation MUST sign
the exact relay forge endpoint and HTTP method with NIP-98. Requests containing
connection configuration MUST bind the complete JSON payload, while a
body-less revalidation MUST omit the payload tag. Connection responses MUST be
treated as public status records and MUST NOT contain mounted credential
references or secret values.
When a project owner removes a direct channel attachment, the kind `30621`
replacement MUST replace the complete bounded `buzz-related-channel` set while
preserving every other non-editable tag. Omitting that set from an ordinary
settings update MUST preserve the existing related-channel tags.
Project listing MUST use Buzz's `buzz-visibility` semantics: only `unlisted`
is emitted, absent or unknown values materialize as `listed`, and returning a
project to Listed MUST remove a prior `buzz-visibility` tag. Public/private
access MUST remain derived from the authoritative NIP-29 home channel rather
than being encoded in the project announcement.

Task assignee edits under LC-NOSTR-021 MUST compare the projected assignee set
with the command selection and publish explicit assignment and removal events
for only the changed public keys. An empty selection is a valid request to
remove all projected assignees; UI selection state never replaces signed relay
events as authority. Project activity MUST preserve each accepted event's
`assign` or `unassign` direction so presentation can distinguish the two
operations without parsing a generated label.
A selected project MUST keep that landing forge feed scoped to the project's
coordinate and member repositories, including dest-Git commits loaded per
repository through the relay gateway, and MUST NOT mix NIP-29 channel
messages into project Activity.

For LC-UI-030, production-component stories project signed kind `0`, `1`, `3`,
`5`, and `7` test events through the same Pulse controller boundary used by
configured relays. Fixture signatures and author relationships remain subject
to the LC-NOSTR-019 verification and deterministic materialization rules.
Controller Pulse timers, tab selection, and signed note or like publication
remain those same kinds and the memory-only window; composition into dedicated
controller modules does not add a Pulse database or submission API.

For LC-UI-032, relay-contract fixtures retain the LC-NOSTR-020 authority and
command shapes while exercising the role, writer-policy, and invite controls
rendered by the production application.

Plugin support discussions use one NIP-29 group per plugin. NIP-7D kind `11`
topics, NIP-22 kind `1111` replies, and NIP-25 kind `7` reactions remain
ordinary signed relay events. Clients render them in posting order and retain
reply context without inventing a second content persistence model. A private,
versioned browser-local last-read cursor may retain only a post event ID and
timestamp scoped by normalized relay set, support group, and viewer. It is a
navigation preference, never relay or Registry state, and invalid or
unavailable cursors fail closed without delaying the signed discussion load.

For LC-NOSTR-002, Registry discussion posts, replies, and reactions initiated
inside `CommunityApplication` MUST use the same active host-provided
`CommunityIdentity` selected by the application login flow. The Registry
presentation MUST NOT replace that identity with an implicit NIP-07 signer.

The disposable browser event cache does not alter those protocol semantics.
When its Turso-WASM/OPFS implementation is available, the browser owner context
opens the cache through the driver's self-contained browser bundle so it can own
its complete worker pool; verified event envelopes remain the only values passed
into the shared runtime projection. Availability requires shared WebAssembly
memory to cross a `MessageChannel`; browsers that expose OPFS and shared memory
but reject that structured clone MUST use IndexedDB or memory instead.
Requests sent to the dedicated Community worker MUST copy reactive event and
projection values into plain cloneable data before calling `postMessage`.
Multiple Community runtimes in that owner context share the same disposable
cache connection and cannot change event authority or verification semantics.
If that driver import or connect does not become ready within a bounded wait,
the opener MUST fail closed, release the owner lock, and continue with
IndexedDB or memory so restore cannot remain on an empty `restoring` shell.

When materializing NIP-29 kind `9` messages or validated, decrypted NIP-17
rumors, the read model MAY preserve unique `p` and `P` tag values as mention
public keys. Those routing and relationship tags are candidate identity
metadata only: a renderer MUST link a visible member reference only when its
text resolves to a known member and the corresponding public key is present;
ambiguous or unknown text remains plain Markdown.

For LC-NOSTR-007, normalized room metadata MUST count visible kind `9`, `11`,
and `1111` events carrying the room's exact NIP-29 `h` tag and derive last
activity from the newest event in that same set. Reactions, administrative
events, deleted messages, and events for other groups MUST NOT inflate either
aggregate.

The static catalog consumes only the materialized projection and its verified
content-addressed documents. Community MAY build the same deterministic
projection directly from signed relay events and exact manifests in browser
memory when the host supplies the trusted authorities and relay set. Browser
media and Markdown MUST remain lazy, size- and SHA-256-verified resources:
image fetches MAY use a credential-free Blossom base before the signed source
URL, and no failed or unverified request may fall back to direct rendering.

Private kind `14` rumors are materialized only after their NIP-17 gift wrap and
kind `13` seal validate and decrypt for the connected identity. Application
state uses eight recent per-device NIP-78 slots, a 32 KiB plaintext ceiling,
two-second debouncing, and message/thread marker pruning before room cursors.
Host activity-log navigation is presentation-only: exposing it through the
optional application extension MUST NOT create, query, or reinterpret a Nostr
event.

For LC-NOSTR-011, the browser project catalog cache MUST persist only verified
project event envelopes and MUST partition them by normalized relay URL,
Community ID, and optional project channel. An exact cached catalog MAY restore
immediately, but MUST remain visibly stale until a live query succeeds. A
scope change MUST clear the active project projection before another partition
is restored, and invalid cached events MUST invalidate the snapshot. An
unchanged relay scope MUST retain one live project session across equivalent
options-wrapper updates. Aborted or failed session setup MUST close its relay
so repeated refresh and development reloads cannot exhaust browser WebSocket
capacity.

For LC-NOSTR-022, Buzz observer lifecycle handling includes `turn_finished`.
Live turn ordering is tracked separately from stored event pagination so a
late start cannot revive a completed turn. Profile and channel UI permissions
consume signed ownership and relay membership without granting owners room
administration rights. Workspace and inbox member projection MAY annotate
known agent pubkeys with `kind: agent` so Community avatars derive the
rounded-square treatment, including Inbox and NIP-17 direct-message
members; that tag is presentation identity, not NIP-29 membership.
Identity presentation MUST copy a known agent's image or emoji onto
matching members. Stored avatars accept `https` or `data:image` pictures
and emoji graphemes from persona `avatar_url` or kind `0` `picture`;
initials remain the fallback when neither is available.
`lapis-community://` entity links and `#/channels|forums|projects`
hashes are presentation routing for Community location, not a new Nostr
event type. Build, parse, and normalize of those URIs live in
`community-links` / `community-link-normalize`. A repository Files link
MAY include `branch` for the selected branch or commit. Copy-link emits those
scheme URIs rather than `nostr:nevent`. Inbound `nostr:nevent`
permalinks remain accepted as ordinary Nostr links and are not Community
entity chips. Repository Op Log is a first-class project surface in
presentation routing only.

For LC-ARCH-023, Nostr account login signs kind `27235` over the relay's exact
login URL, `POST` method, and SHA-256 digest of the challenge body. A restored
relay signer accepts only a signed event whose kind, timestamp, content, tags,
canonical account public key, identifier, and signature match the requested
template. Relay-backed NIP-44 operations remain bound to that same account
session and validated peer public key.

Provider callbacks surface only the relay's stable `auth_error` code. Community
removes that marker from the browser URL before presenting its mapped message;
OAuth authorization codes, state values, and provider response text never
enter the application model.

The Docker authentication contract MUST prove managed-session restoration,
author-bound NIP-42, relay event signing, NIP-44 encryption, NIP-17 gift-wrap
delivery, and NIP-98 repository reads through the real relay boundary. NIP-17
acceptance MUST allow the ephemeral gift-wrap author while retaining the
authenticated account as the session and signing authority.
It MUST also prove that an exact allowed Community origin can register a
passkey, authorize managed-key release, derive the same canonical Nostr pubkey
from the released secret, and observe migration-pending state without live
provider or authenticator credentials.

The Keytr browser Docker contract uses signed encrypted kind 31777 records
on the same relay as application authentication, exercising pre-login recovery
and subsequent NIP-42 and NIP-98 signing through the normal adapters.
An external account restored through its relay cookie still requires its own
Nostr signing key. Reconnection must verify that key against the canonical
account pubkey before issuing a NIP-98 login challenge; linked GitHub credentials
provide forge access and cannot stand in for Nostr signing authority.

### Relay-managed agent bootstrap

When NIP-11 advertises `lapis_managed_agents` version `1`, Add Agent offers an
explicit managed creation path. Community creates a disposable NIP-46 client
key in memory, asks the relay for a pending custodied identity, publishes the
owner persona, signs kind `30177`, requests the one allowed agent kind `0`, and
asks the relay to atomically activate the reciprocal records. It never receives
the agent secret key.

The one-time `lapis.agent-controller-bootstrap/1` bundle contains relay, agent,
owner, persona, prompt, managed authorization, signer environment references,
confirmed groups, defaults, and explicit placeholders for host, runtime, and
remaining groups. The NIP-46 client secret and complete bundle are never stored
in IndexedDB, Turso, local storage, logs, analytics, errors, or activity
archives, and are cleared when the dialog closes, identity changes, or the page
unloads.

The operator downloads that bundle as an owner-only file and passes its path to
`nostr-acp init`. The CLI selects the local host identifier, workspace, ACP
runtime, and any additional groups, while retaining only the file reference in
controller configuration. Community neither copies signer values into a
process environment nor invokes the controller or its managed AI Host.

Room selection performs ordinary NIP-29 add-member operations after identity
creation. A room failure is reported separately and does not roll back the
created identity. Replacement, revocation, and deletion use the relay's signed
managed-agent API. Community does not start a controller or choose a workspace,
runtime, model, or thinking level.

A general-purpose bunker for arbitrary clients remains deferred under
DEFER-AUTH-008. Git workspace bootstrap, forge tools, controller process and
runtime selection, and additional signer backends remain deferred under
DEFER-AGENT-013, DEFER-AGENT-009, DEFER-AGENT-002, and DEFER-AGENT-011.

| LC-NOSTR-027 | Community MUST discover managed-agent support through NIP-11 and complete resumable create, reciprocal activation, replacement, revocation, and deletion through body-bound NIP-98 requests. |
| LC-NOSTR-028 | Community MUST expose the controller secret only in a one-time in-memory bootstrap bundle and MUST clear it at every dialog, identity, and page-lifetime boundary. |

### Agent activity catch-up

Community uses fresh owner-signed and owner-encrypted kind `24200`
`sync_activity` controls after its live subscription is ready. Requests name an
exact DM, channel, thread, or forum-topic context and an optional controller
cursor; they never contain an opaque controller scope. Fresh agent telemetry
returns bounded pages of the original signed encrypted activity events plus a
fresh current-state snapshot. Community validates the outer event first and
accepts historical timestamps only for fully verified nested events.
Version `2` telemetry carries typed transcript entries derived from the
accepted owner-authored Nostr request and normalized controller runtime events.
Community rejects the previous ACP-envelope display format and does not read
provider session files.
Managed-agent telemetry authorization requires the relay-scoped managed tag and
the owner's signed current `30177` instance linking that exact agent; the tag
alone never establishes ownership for live capture, replay, or archive reads.
The fixed high-water mark bounds original replay events. Snapshot events may
reflect newer current state, remain state-only, and never advance the committed
replay cursor; stable signed event IDs deduplicate their later ordinary replay.
Pending permission cards come from those snapshot `permission_requested` frames
even when live telemetry already applied the same sequence. Expired snapshot
frames MUST NOT restore cards or revive a permission wait. A channel snapshot
includes one current row for every open request in that channel and its
threads, and for every interrupted run that still blocks the workspace. A
host-queued request stays queued until the host leaves the queue.

Both directions use the existing private ephemeral route. The relay applies
normal freshness, ownership, optional mutual NIP-29 membership, envelope size,
and rate limits, while storing neither controls nor pages. Final messages remain
ordinary persisted Nostr history.

## Public agent work signals

Discover non-owned agent profiles and their reciprocal owner instances from the
current relay membership graph for public status only. Subscribe to fresh kind
20002 signals from those verified identities. This never makes an agent owned,
exposes private previews, enables activity links, or permits control commands.
Owner-encrypted records remain bound to the signed-in owner and current channel
membership, including when decrypting archived records.

## Channel canvas snapshots

Project home and related channels expose one shared Markdown canvas, compatible
with Buzz Desktop kind `40100`. The owning relay admits authorized snapshots;
clients MUST verify signatures and the exact single `h` tag. Full documents are
limited to 65,536 UTF-8 bytes. The newest timestamp wins, with the lowest event
ID breaking ties. An empty snapshot clears the document without deleting history.

Before signing, clients MUST refresh channel membership, management permission,
archive state, and the canvas head. A changed head preserves the draft and
requires review; this check does not make concurrent publication atomic.
Canvas events MUST use channel read ACLs and MUST NOT become chat messages,
Inbox notifications, invocation triggers, or persistent private plaintext caches.

| ID           | Requirement                                                                                                                                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LC-NOSTR-031 | Channel canvases MUST use verified, relay-authorized kind 40100 snapshots with one h tag, a 64 KiB UTF-8 limit, deterministic head selection, membership and management checks, read-only archives, and a fresh head check before writing. |

## Messaging and Inbox controller actions

New direct messages use encrypted NIP-17. On a relay that advertises the Buzz
implementation and its signing key, the explicitly selected Buzz transport uses
private kind-9 channels, acknowledged kind-41010 open/reopen and kind-41012 hide.
Signed kind-30622 snapshots determine hidden channels. A rejected operation
never switches transport. Kind-10050 relay deliveries retain prepared encryption
for both automatic operation retry and resubmitting the unchanged draft.

```ts
await controller.actions.sendDirectMessage([recipientPubkey], "Hello");
await controller.actions.selectInboxItem?.(conversationKey);
controller.actions.setInboxFilter?.("Direct messages", true);
await controller.actions.sendInboxMessage?.("Reply in this conversation");
await controller.actions.loadDirectHistory?.();
```

Full NIP-17 participant identity also scopes agent activity, including group DMs.
Explicit mentions are NIP-27 references in content; recipient tags alone do not
identify mentioned agents. Publish templates MUST copy those content mention
pubkeys into `p` tags. Message bodies MUST chip those `nostr:npub` and
`nostr:nprofile` tokens as member mentions and MUST NOT leave the `nostr`
scheme as visible leftover text. Composer decorations MUST reuse those same
mention widgets for raw `nostr:npub` text, using the member name or a truncated
npub when none is known. Member selection MUST insert those tokens so a
colliding display name cannot publish another pubkey. Identity changes clear decoded conversations, drafts,
visibility snapshots and private runtime events. Shared search excludes private
plaintext and canvas/control records.

Start/Stop presentation in LC-UI-048 uses the existing version-2
`processing_get` and `processing_set` commands through the production Community
controller. Last-known applied state is shown immediately; `processing_get`
waits until the agent directory session is ready after `subscribe()`. Unknown
state permits a refresh only; state changes carry the last acknowledged
revision. Neither a stale presence signal nor a relay publish ACK may determine
which processing state is shown as applied.

Agent configuration sharing and saved-setup deletion resolve the newest signed
kind-30177 record per owner and agent, applying valid author-matched kind-5 event
and address tombstones. A missing public profile does not remove a surviving
instance reference. Before deleting a saved kind-30175 definition, Community
refreshes references and tombstones and refuses deletion if the scan is partial
or any surviving instance still links it. This is a fresh client check, not an
atomic guarantee against a simultaneous link published by another client.

Channel and forum read acknowledgements MUST use the existing local read-cursor
store; viewing content MUST NOT publish a Nostr message or control event. A read
receipt MAY bound the cursor to one verified incoming event and, for NIP-29, a
thread identity. Topic roots belong to their own thread for unread projection.
Manual room Mark unread MUST invalidate that room's thread cursors as well as
its room cursor, without touching another relay or conversation transport.

For LC-UI-047, unread-only Inbox filtering changes row visibility, not event
retention or transport state. Keeping the selected read row visible MUST NOT
advance, clear or fabricate a read cursor. A newer incoming event beyond the
existing deterministic cursor restores that conversation's unread row.

For LC-ARCH-012, duplicate verified events MUST NOT invalidate projected
conversation content. Request ordering is local presentation state and MUST NOT
change event authority, timestamp/event-ID ordering or signature verification.
Replacing an identity or resource invalidates pending read results and errors.

### Bounded conversation history

Content live subscriptions request no stored replay (`limit: 0`). Bounded
history queries remain independent of subscriptions and read acknowledgements.
NIP-29 and Buzz pages keep their transport identity; NIP-22 comments use their
uppercase root tag. NIP-17 queries recipient envelopes, orders decoded messages
by inner timestamps, and reconciles randomized wrapper timestamps with a
two-day overlap. A saturated timestamp or incomplete relay response MUST NOT
establish complete coverage; preserved page gaps keep count claims partial.

The isolated browser archive contract also verifies public history-page replay,
metadata-only restoration, and selective cache eviction with generated signed
fixtures. It MUST NOT publish those fixtures or use an operator's browser profile.

Private-cache invalidation MUST verify Nostr events before propagating visibility through channel and e/E reference indexes. Browser acceptance uses disposable signed fixtures to verify orphan-reference removal and preserve unrelated public pages and inbox partitions.

The native cache fixture MUST retain the actual server's cross-origin isolation headers and use a minimal document, so unrelated application or Storybook bootstrap does not compete with the bounded storage operation. Full application startup remains a separate browser contract.

Native storage acceptance MUST exercise repeated opens through the browser wrapper, close it, and acquire a new direct Turso owner for that same disposable database to verify ownership release.

Native cache acceptance MUST cover configured private access without a cached kind-39000 event, including a formerly public root and its orphan reply, while retaining unrelated public history and encrypted inbox records.

Legacy cache rows and old synchronization checkpoints MUST NOT justify newer-only relay queries. A missing persisted history page uses bounded indexed candidates for immediate display, then an ordinary bounded head query when connected. Cache-only offline pagination MUST keep read position separate from synchronization coverage and preserve incomplete unread status.

Selecting a connected thread MUST restore its saved thread head before starting
the bounded relay reconciliation. Cached replies remain visible and interactive
while that head query is pending; only an explicit earlier-page request enters
the older-history loading state.

A relay snapshot refresh MUST remain bound to the session and controller generation that requested it. After sign-out or session replacement, its events, private rumors, capabilities and follow-up synchronization MUST be ignored. Queued mailbox and Inbox paging MUST NOT issue queries against a closed session; live subscription lifetime remains independent of visible-page scheduling.

Project work-item live subscriptions use ordinary Nostr filters with `limit: 0`
and remain independent of navigation cancellation. Repository filters are
registered before the bounded work-item query. NIP-22 root-reference and deletion
target filters are registered in batches of at most 200 event IDs, then followed
by a confirming read; changed target sets replace their old observations. A
failed or closed registration cannot establish reusable live coverage. Reopening
that resource subscribes before reconciling history again.

Registry inspection cache identity includes the verified signed-event union,
so release, publisher-authorization, curator-decision and publisher-withdrawal
updates invalidate prior inspection results. This derived cache does not alter
signature verification, deterministic ordering, authority checks, or install
quorum. Unavailable attachment results remain retryable without new signed events.

For LC-UI-049, the repository log canvas exposes a collapsible Agent context
column while retaining the selected revision and its verified context records.

For LC-UI-049, the repository context projection preserves verified `a` and `h`
tags and v2 `targets` alongside the completed records. Reference menus derive
request event IDs from user records; they do not treat capture span IDs as Nostr
thread roots or invent change identities for legacy checkpoints.
For LC-UI-049, selecting a historical JJ commit in a repository Log URL MUST
retain that exact published revision in the projected graph even when a newer
revision of the same change is normally displayed. This is a local projection
choice and MUST NOT alter or publish relay events.

Agent discussion projections reuse signed channel messages and reactions. A
completed checkpoint record may link its canonical message through
`source_event_id`; transcript rendering verifies its author, channel, and
request thread before enabling actions. Commit comments use standard NIP-22 kind 1111 events with uppercase E/K/P
checkpoint roots (K=3907), lowercase e/k/p immediate parents, repository, commit,
and optional file side and line anchors. Kind-1 work-item notes cannot target
checkpoints. They do not introduce a relay event kind or trigger an agent turn.

A checkpoint request link may query its exact source event ID when channel history does not contain it. Only the verified matching event supplies the canonical root tag for thread navigation. This read never publishes or rewrites an event.

Channel thread projection MUST include replies whose canonical root tag matches the open thread, including replies to an agent reply; the immediate reply target remains available separately.

For LC-UI-049, context version 3 carries the curated sanitized
`lapis.transcript/1` work-context allowlist: messages, thinking, plan,
tool-invocation, tool-result, permission, usage, error, and cancellation.
Readers validate the version, identity, coverage and policy after
bounded 4 MiB reassembly; pages remain limited to 48 KiB. Older versions remain
labelled legacy. Existing source message IDs, commit/change targets, and review
associations are preserved. Owner Activity reassembles encrypted local journal
fragments independently of relay project reconstruction. Leftover lifecycle,
extension, file, patch, and command rows stay hidden; unfinished fragment
groups still show a capture gap without inventing provider coverage.

For LC-UI-036, a successful refs response without a HEAD or branch denotes
an empty source for default history reads. Community checks that response
before requesting commits, uses an advertised commit SHA when one exists,
and preserves errors for explicit revision reads. Missing optional observer
turn identifiers and persona text remain absent or empty at their existing
presentation boundary; no Nostr event or signing contract changes.

For LC-UI-040, scoped query-cache owners MAY reuse repository refs, trees,
blob, commit-history, commit-detail, pull-request diff, review-ref, and GitHub
provider read results inside the active community, relay and identity scope.
Those cached request results remain presentation data over the existing NIP-98
repository APIs and MUST NOT become canonical signed event state, publication
authority, or a replacement for project-forge projections.

For LC-NOSTR-022, owner activity snapshots and live frames use the same typed
execution-state projection. Completed, failed, cancelled, interrupted and uncertain
outcomes are retained independently of response delivery. Settled permission identities
cannot be restored by stale live or snapshot frames. Terminal cleanup is scoped to
both session and turn; one remaining approval keeps that exact attempt waiting.
Expiry alone provides no evidence of resumed execution, so clients display unknown
status until the controller reports another state.

For LC-NOSTR-025, `continue_turn` uses version 2 with a stable `requestId`, `targetRequestId`, unchanged `scopeKey`, `expectedSessionId` and `expectedTurnId`; it omits `h`. A matching encrypted `turn_control_state` or correlated `administration_error` settles the client request. A publication acknowledgement alone MUST NOT claim continuation succeeded. Retries, including after reload, retain the command identity derived from the exact target. Mismatched and stale acknowledgements cannot settle another target.

Permission notification eligibility is a controller-owned projection of verified
subscription frames. The agent session identifies replay until relay EOSE and
live delivery afterwards. Archive pages, snapshots and reconnect replay never
create new notifications. A request is claimed for notification at most once
per controller lifetime, independently of Activity navigation; expired and
settled requests cannot be claimed. Notifications preserve the exact agent,
session, turn and originating conversation without publishing any new event.

For LC-NOSTR-022, unavailable catch-up MUST project nonterminal execution in the
requested conversations as unknown, without changing signed records or other
conversations. Fresh authenticated snapshots MAY refresh equal-sequence state;
older snapshots and duplicate replay MUST NOT override fresher execution.

For LC-UI-044 and LC-UI-049, transcript comments MUST use kind 1111 with an
immutable checkpoint E/K/P target, exactly one stable record tag and optional
part and selection tags. Selection offsets are UTF-16, cannot split a surrogate
pair, and MUST match the durable record's quote and bounded context. A signed
checkpoint, its signed pages, original public request and root MUST establish
the repository, author, channel and conversation independently of comment tags.
User prompts, encrypted controls and injected instructions are not commentable.
Comments alone MUST NOT invoke an agent; existing mention and Continue dispatch
owns delivery of pending feedback. Assistant message replies retain their normal
message protocol.

Controller assistant replies retain their durable `d` record identity in the
form `<agent-id>:<request-event-id>:<sequence>:assistant_message`. For equal
Nostr timestamps, clients preserve causal reply order and numeric sequence for
records signed by the same author and referencing that request. Duplicate or
malformed identities do not supply ordering; cycles must never drop events or
block rendering. This does not change historical event identities.

For LC-UI-044, new transcript replies MUST omit selection and input/output parts;
plan steps retain `plan:N`. Follow-ups MUST preserve the full checkpoint anchor
and validate every signed immediate parent in the comment chain. Deleted parent
events remain available for verification but MUST NOT reappear in the timeline.
Record reactions MUST use kind 7 with exact checkpoint `e`, author `p`, kind `k`,
channel `h`, original `thread`, `record` and optional plan `part` tags. Aggregation
and author-owned deletion MUST use that complete target. Message links MAY carry
`checkpoint`, `record` and `part`; incomplete, ambiguous or mismatched references
MUST fail closed. Copying an event MUST retain its genuine checkpoint signature.

For LC-UI-036, selected-project Files navigation is local application route state
over existing project and repository announcements. The selected repository
coordinate MUST resolve to a member repository before source reads are prepared.
The restored Files tab and channel inline Files sheet do not introduce a
Nostr event kind, publication path, or signing requirement.

## Owner runtime resource telemetry

An owner-encrypted `runtime_state` may include `resources` with a provider-shared scope, worker counts, retained sessions, and an RSS sample. Clients must validate the numeric fields and show missing, partial, or unavailable samples without interpreting missing RAM as zero.

## Encrypted runtime snapshots

Lapis kind `30180` is an agent-authored NIP-44 runtime snapshot with exact
`p=<owner>`, `agent=<agent>` and `d=<owner>` tags. Kind `30181` is an
owner-authored NIP-44 read-only runtime refresh request with exact
`p=<agent>`, `agent=<agent>` and `d=<agent>` tags. These addressable events
retain only the latest head per owner-agent pair. No channel tags are allowed.
Current ownership gates publication, queries, live delivery and signing.
They are excluded from full-text search and unauthorized counts.

Encrypted version-1 requests carry a UUID `requestId`, `requestedAt` and
`expiresAt` in milliseconds, exactly thirty seconds apart. Expiry is logical:
the latest request remains stored to explain a timeout after reload. Snapshots
carry `revision`, `observedAt`, `runtime` (last-good data or null), and optional
`request` acknowledgement (`eventId`, `requestId`, `status` completed/error,
optional sanitized `error`). Observation time refers to runtime sampling, not
publication. Failures preserve last-good values and their observation time.
Nostr replacement ordering is descending created_at, then ascending event ID.

Requests are deduplicated and coalesced per agent. An initial cached catalog
snapshot completes the request; later discovery enriches it. Expired requests
are not started; late results may update the cache. Publication is serialized
and coalesced to one snapshot per second, with persisted ordering. Older
configuration generations cannot overwrite current state. Controls, progress
and activity replay stay encrypted ephemeral kind `24200`; JJ durability is
unchanged. Clients subscribe before reading heads, refresh on entry/manual
action, preserve cached content and derive pending state from both heads.

For LC-NOSTR-043, an encrypted kind `24200` owner-telemetry payload is either a
version-2 single frame or a version-3 `batch` containing one to twenty bounded
progress records for one stream and conversation. Batch records inherit the
outer channel, session and turn when omitted. Their stable IDs and logical
sequences order in-memory transcript projection, while the outer sequence alone
advances catch-up. The original signed ciphertext remains the archive and replay
unit. Version-3 batches cannot carry permission or terminal frames.
Version-2 `reply_delivery_pending`, `reply_delivered`,
`checkpoint_sync_pending`, and `checkpoint_sync_completed` frames update only
their corresponding delivery or background-sync status on the correlated turn;
they cannot reopen or replace its terminal execution outcome.

| ID           | Requirement                                                                                                                                                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LC-NOSTR-042 | Runtime inspection MUST consume encrypted replaceable snapshot and request heads, retain cached data during asynchronous refresh, use thirty-second deadlines, reject stale updates, and refresh only on entry or explicit action. |

## Blossom asset lifecycle management

The connected owner MAY list their uploaded assets through the relay HTTP
origin using a signed kind `24242` BUD-11 `list` token and the indexed
`tag.purpose` extension. The same scoped token authorizes owner lifecycle
history and, when the relay grants manager access, the report queue. Client
projections MUST validate complete asset descriptors, lifecycle pages, and
report event envelopes before exposing them, and MUST use the server's history
cursor while deriving list and report cursors from the final bounded result.

Deletion MUST use a signed kind `24242` `delete` token bound to the asset
SHA-256, expiration, and relay host. A conflict response from retained active
references MUST remain visible and retryable. Manager authorization and
retention policy remain relay decisions; Community MUST NOT publish reports,
rewrite lifecycle evidence, or bypass an HTTP `403` or `409`.

LC-UI-001 signer-transition acceptance MUST use the connected application
root and real mobile navigation toggle or desktop landmark. LC-UI-040 scoped
presentation-cache rotation MUST preserve controller-owned authenticated writes.
