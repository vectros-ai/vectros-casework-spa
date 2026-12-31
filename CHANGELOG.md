# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [1.5.4] - 2026-12-30

### Changed

- **Built on SDK 1.1.0.**

### Fixed

- **"Load more" in search now stops when there are no more results.** Before, it could stay after the last result, and each press ran
  another billed search. It could also be missing although more results existed.
- Search now also says when results may be missing because an item could not be checked, or because you have access to more groups than
  one search can check. It says so even when nothing was found.
- When loading more results fails, the results already shown stay.
- The help on keeping a file's extracted text says that scans and images are not read with OCR when this is off.

## [1.5.3] - 2026-12-24

### Changed

- **Built on SDK 1.0.0.**
- **The setup docs name the CLI flag that adds an issuer or self-signup roles to an app context that already exists** (`--confirm-sign-in-access`, CLI 1.0.0).
- A new case's retry key is sent as a request header, as SDK 1.0.0 requires. Submitting the same case twice still creates one case.

### Fixed

- A document over 51,000,000 bytes is refused when you choose it, with a message that names the limit. Images, audio, video and archives of
  a recognized type can be up to 100 MB.
- The Auth0 setup guide says what to do when you cannot add the Action: ask Vectros to approve the registration with
  `vectros issuers request-approval`.

### Security

- **Updated the `vite` build tool to 8.1.7** (GHSA-p4f5-76q4-ffq7).

## [1.5.2] - 2026-12-11

### Changed

- **The app is built on SDK 0.53.0.**
- **The developer docs describe the upload path and issuer cleanup.** `README.md` and `docs/AGENTS.md` say a case document's bytes go from the browser straight to the presigned storage URL the API returns for the upload, and `docs/AUTH0-SETUP.md` says the platform removes an expired pending issuer registration some time after it lapses.

## [1.5.1] - 2026-12-06

### Changed

- **The app is built on SDK 0.52.0.** Its screens are unchanged. Two platform changes show in it: a Keyword search on the Search screen leaves out common English words such as "and" and "the", so its results can differ; a case document whose extracted text is over 1 MiB is not indexed for search (its status shows the failure), and a case entry whose searchable text is over 1 MiB is refused.
- **The developer docs are corrected.** `docs/AGENTS.md` names the step with no rollback when a case is created and when a member is invited, and `docs/VERCEL-SETUP.md` lists motion sensors among the browser features the security headers turn off.

### Security

- **Updated React Router to 8.5.3** to pick up fixes for published security advisories.
- **The `cross-spawn` build-time dependency resolves to 7.1.2 or later**, which fixes a published command-injection advisory on Windows. The app does not pin it: if your fork keeps a lockfile, update it.

## [1.5.0] - 2026-11-25

### Changed

- **The app is built on SDK 0.51.0.**
- **An empty file cannot be added to a case.** Upload document says the file is empty and sends nothing.

## [1.4.2] - 2026-11-14

### Changed

- **The app is built on SDK 0.50.0.** Nothing it shows changes.
- **A case document's upload sends the file's exact size**, so the upload is bound to that size and media type and a file that does
  not match is refused before anything is stored. The upload sends every header the API requires for it. An empty file is sent
  without a size.

## [1.4.1] - 2026-11-07

### Changed

- **The app is built on SDK 0.49.0.** Nothing it shows changes.

## [1.4.0] - 2026-10-25

### Added

- **The model list in the case "Ask" panel shows the long-prompt rate.** A model priced by prompt length lists, beside its
  standard credit rate, the rate charged for a prompt longer than its threshold (for example, for Claude Haiku 5.5, "prompts
  over 100,000 tokens: 0.055/0.275 credits per 1k tokens"). The threshold and both rates come from the model catalog. Models
  without a second rate are unchanged. Both rates are the US rates.

### Fixed

- **The model list in the case "Ask" panel shows the rate a default request is billed.** Requests are served from a US region
  by default and billed the catalog's US rate, which is the base rate multiplied by the model's region premium (about 10% more
  for most models, no difference for the rest). The list showed the base rate and so understated the cost of a default
  request; it now shows the US rate.

### Security

- **Build tooling updated to patched releases.** `vite` is now 8.1.6 and `source-map-js` resolves to 1.2.2. Both are used only while building the app, so the built app
  is unchanged. If you forked the app, raise your `vite` pin to 8.1.6 or later.

### Changed

- **A case "Ask" call refused before the answer starts shows the platform's message instead of the SDK's error text.** When the
  platform refuses the call (a busy or interrupted pre-paid balance, a rate limit, a missing permission), the alert under the
  title shows the platform's message, which for the retryable refusals says so in plain words (a busy balance is not a
  shortage, and the call can be tried again in a moment). When the response carries no message, the alert shows a line with
  the status that says to try again for a timeout, a rate limit or a server error. A failure with no status, such as an error
  event in the stream or a network error, is shown as before. This needs `@vectros-ai/react` 0.16.0 or later.
- **Text corrections.** The org-delete confirmation says it deletes the org record only and that its cases, entries and
  documents are not deleted by this action. The client-archive confirmation says an archived client is marked Archived on its
  page and is not hidden elsewhere. The empty-state hints say to create an org first.
- **The README describes the audit trail as a retained version history.**
- **The blueprint comments say the first admin is invited with `vectros identity invite`, which needs no root key, and its
  `description` calls it an HR case management example.**
- **Source comments describe the code as it is.** Behaviour is unchanged.
- **Built against SDK 0.48.0.** The case "Ask" panel does not set the new optional `reasoning` request field, so its stream is
  unchanged. See the
  [SDK changelog](https://github.com/vectros-ai/vectros-api-spec/blob/main/CHANGELOG.md) for the full release.

## [1.3.2] - 2026-10-12

### Changed

- **Built against SDK 0.47.0.** The case "Ask" panel has always used the default model reported by `GET /v1/models`, so it uses Claude Haiku 5.5 once the platform reports it as the default. See the
  [SDK changelog](https://github.com/vectros-ai/vectros-api-spec/blob/main/CHANGELOG.md) for the full release.
- **Source comments state their rules themselves.** Comments that pointed at internal documents now say what
  the rule is, so the published source reads on its own. No behavior changes.


### Fixed

- **The case "Ask" button is shown to `hr-admin` only, as the README says.** A `case-handler` does not see it: its grant
  needs the org and client scopes together and the app sends one `scope` value, so a question would be refused with a
  `403`. Search is gated the same way.

### Security

- **Build and test dependencies updated to patched releases.** `brace-expansion`, `js-yaml`, `undici` and `vitest`
  (with its coverage plugin) now resolve to versions that fix their published advisories. These packages are used
  while building and testing the app and are not part of the built app, so the app's behavior is unchanged. If you
  forked the app, the `overrides` block in `package.json` keeps the patched floors for `js-yaml` and `undici` in
  place when you regenerate your lockfile; `brace-expansion` is fixed in the committed lockfile, and `vitest` with
  its coverage plugin by their exact `devDependencies` pins.

## [1.3.1] - 2026-10-01

### Changed

- **Updates to `@vectros-ai/sdk` 0.46.0.** The README now states that Ask and Search are enabled for `hr-admin` only: the app sends a single `scope` value, which cannot carry the org and client dimensions a `case-handler` grant needs.

## [1.3.0] - 2026-09-22

### Security

- **A case document's download link is opened only when it is an https URL.** Clicking a document asks
  the API for a short-lived download link and opens the result in a new tab. It now opens the link only
  when it is an https URL. A link that is present but not https is refused with its own message ("not a
  secure (https) address", with no retry advice, because retrying cannot change it); no link at all still
  shows "couldn't get a download link".
- **The address a case document's file is uploaded to is used only when it is an https URL.** Adding a
  document sends the file to a presigned storage URL the API returns. The upload now goes ahead only for
  an https address, and the address used is the one that was checked; anything else stops the upload,
  cleans up the document row this attempt created, and shows the usual error.
- **The deployed app now sends security response headers.** `vercel.json` sets a
  `Content-Security-Policy` (scripts only from the app's own origin, no inline scripts or `eval`, no
  framing, https-only network calls), `X-Content-Type-Options`, `X-Frame-Options`,
  `Strict-Transport-Security`, `Referrer-Policy`, `Permissions-Policy` and `X-XSS-Protection: 0`. The app
  keeps a long-lived sign-in token in the
  browser, so this makes it harder for an injected script to run at all. `connect-src` is deliberately
  broad (any https host), so it does not limit where a script that did run could send data. If you deploy
  somewhere other than Vercel, set the same headers there; if you fork the app, you can tighten
  `connect-src` to your own origins (see the Vercel setup guide for which ones). `Strict-Transport-Security`
  deliberately leaves out `includeSubDomains` and `preload`, because this is a template you deploy under
  your own domain; add them once you know the whole domain is https-only.

### Changed

- **The Auth0 setup guide gains a verification step for Vectros 0.45.0 and later.** A newly registered
  trusted issuer now starts as *pending verification* and accepts no sign-ins until you prove you control
  the Auth0 application. The guide (step 5-verify) shows the post-login Action that adds the one-time
  challenge to your tokens and the `vectros issuers verify` command that completes verification
  (`@vectros-ai/cli` 0.23.0 or later); `vectros blueprint apply` finishes and ends its output with the challenge. An issuer
  registered before 0.45.0 is already active and needs nothing. The step gives the Auth0 click-path (create the
  Action and its secret, deploy it, add it to the post-login flow, optionally limit it to this application),
  says to sign in again after the Action is in place, and explains the most common refusals from `issuers verify`. The blueprint and the guide now name
  `vectros blueprint apply` as the command that applies the blueprint (it mints no key, which this app never
  uses), where they previously named a different one.

- **The setup guide, README and blueprint apply the blueprint with `vectros blueprint apply`** (`@vectros-ai/cli`
  0.23.0 or later) rather than `vectros bootstrap`. It provisions everything the blueprint declares without
  minting a key or touching your MCP client configuration, neither of which this app uses. `--tenant test|live` is
  required, it shows the account and tenant it is about to change and asks first, and once the service principal
  exists, re-running it (after an edit, or from CI) needs `--confirm-existing-principal` with `--yes` (or with no
  terminal); at a terminal it asks instead. It deletes nothing unless you also pass `--prune`.

- **Repinned to `@vectros-ai/sdk` 0.45.0.** No client-side behavior change from the pin bump alone (0.45.0's own
  breaking change, the `pending_verification` issuer state, is covered separately above by the Auth0 setup guide).

### Fixed

- **The install-troubleshooting note's linked npm issue reference reads more clearly.** Same link,
  reworded text — the note about the npm 10.x / Vitest peer-dependency `npm install` crash, just above
  the Auth0 setup steps.

## [1.2.1] - 2026-09-17

### Fixed

- **Creating a client with a start date no longer fails with a non-ISO-format error.** The field
  had no `date`-only widget hint, so it defaulted to a datetime-local picker; the browser's
  timezone-naive `YYYY-MM-DDTHH:mm` value failed the platform's ISO validation on save. An
  employee's start date has no time component to begin with — it's now a plain date picker, and
  the value it sends (`YYYY-MM-DD`) is accepted. ⚠️ **Re-apply this blueprint** (this app's own
  Quickstart step 3) for existing deployments — this is a `renderHints` change on the
  `client_profile` schema, fetched live from the platform rather than baked into this app's build.
- **Uploading a document to a case now works against an API that makes presigned upload URLs
  single-use.**
  Such an API bakes a conditional-write header into the upload URL's signature and names it in the
  upload response (`requiredHeaderName` / `requiredHeaderValue`); a PUT without that header is
  rejected by storage with a 403. The app now sends whatever header the response names, and no
  extra header when the response names none, so it works against API versions on either side of
  the change.
- **Re-running a search no longer re-issues every page already loaded.** Refreshing a search, or
  submitting the same term again, used to re-fetch each page that "Load more" had loaded, one
  search request per page. It now starts again from the first page. A repeat submit while a search
  is still running is ignored rather than sending a duplicate request. Going back to an earlier
  search, or the network reconnecting, no longer re-fetches every loaded page either: going back
  runs its first page once, and a reconnect runs nothing.
- **Three source comments carried repo-relative internal paths** to sibling reference apps
  (a type-pinning comment, the ESLint config header, and a pagination comment) that resolve to
  nothing in this app's own public mirror. Reworded to state the same guidance descriptively instead; no
  behavioral change.

### Changed

- **Repinned to `@vectros-ai/sdk` 0.44.0.** No API surface this app uses changed shape beyond the
  presigned-upload fix already noted above.

## [1.2.0] - 2026-09-07

### Changed

- **Now built and tested against `@vectros-ai/sdk` `^0.43.0`** (was `^0.42.0`). No application code
  needed to change: nothing this app calls was removed, renamed or re-typed across the release, and
  the type-check is clean against the new client.

  Three **server-side** behaviour changes in the same release reach this app once that API is
  deployed. They arrive with the API, not with this dependency bump, and none of them needed a code
  change here:

  - A browser request to an **unmatched route**, or one blocked before it reaches a handler, now
    comes back as the status it was shaped to be instead of an opaque CORS failure with no status.
  - The entity update path now rejects a `status` outside `ACTIVE`/`SUSPENDED` rather than storing
    it. This app only ever sends those two, in canonical upper case.
  - `POST /v1/auth/token/exchange` now re-reads the access profile's status on every request instead
    of trusting a memoized scope, so a suspended profile is refused immediately rather than
    continuing to mint tokens for up to five minutes. Sign-in for a just-suspended profile therefore
    fails sooner than it used to.

- **`blueprint/casework.blueprint.yaml`: corrected two comments that described platform behaviour
  inaccurately.** Comments only — the blueprint's parsed content is byte-for-byte unchanged, so no
  re-apply and no blueprint version bump is needed.
  - The client-deactivation note claimed `SUSPENDED` entities are "blocked from new operations" by
    the platform, citing the SDK's `EntityRequest.status` documentation as its authority. That was
    never true and the SDK documentation no longer says it: the platform stores `status` and hands
    it back unchanged, and a `SUSPENDED` entity stays readable, updatable and referenceable.
    **No behaviour changed, and the corrected note is blunter than the old one:** nothing enforces
    the status — not the platform, and not this app either. Deactivating a client renders an
    "Archived" chip and flips the archive/reactivate button, and that is all. A suspended client is
    still editable, still listed, and still selectable when creating a case. A fork that needs
    deactivation to have teeth has to add those checks itself.
  - The `case.caseType` note explained that `status` was left non-filterable to avoid overwriting a
    lifecycle `status` key the platform writes into every record's search metadata. The platform no
    longer writes that key, and `status` is not a reserved filterable field id on either the record
    or the document surface, so there is no collision to avoid. `status` stays non-filterable for
    the ordinary product reason (search results here only read `caseType`), and the note now lists
    the field ids that genuinely are reserved. **The 1.1.0 entry below repeats the same withdrawn
    claim and points at that comment for a "full trace"** — it is left as published, but treat it as
    retracted by this entry.

- **`createCase`, `inviteMember` and `ClientDetailPage` no longer claim the platform has no
  composed-write endpoint.** It has one: a stored script executed synchronously, whose writes all
  commit as a single transaction. It does not close these particular sequences, because a script
  reaches records, documents and folders but not identity entities or invitations — and each of
  these sequences has a leg of exactly that kind. The comments now describe that boundary instead
  of a gap that no longer exists. No behaviour change; these remain client-driven sequences.

- **Reads of the caller's own user id follow `@vectros-ai/react` 0.12.0's public `userId` identity
  key.** `useScopeGate` now resolves `identity` from the mint response's server-resolved
  `resolvedScope` field, which uses the public spelling `userId` rather than the untranslated
  internal JWT key. A fork carrying its own reads of `identity.partnerUserId` must make the same
  change when it bumps. Left unchanged they do not crash — they degrade silently onto the existing
  "no `userId`" warn-and-don't-query path, so own-case counts, org/client founder checks and
  self-authored rows quietly stop resolving.

### Fixed

- **A search can now be re-run.** Searching again for a term already on screen returned the same
  results without re-querying, so an entry added moments earlier could stay invisible until the page
  was reloaded. Indexing is asynchronous and takes a few seconds, which made this easiest to hit
  right after adding a case entry. Submitting the same term now runs the search again, and a refresh
  control sits beside the result count, on the "no results" state and on the error state.

- **Creating a case is now one transaction: either the case and its folder both exist, or neither
  does — and re-submitting one never creates a second.** Creating a case makes two writes -- the
  case's folder, then the case record carrying that folder's id. Driven from the browser those could
  fail independently, and a failure between them left a folder with no case attached to it and no
  way to clean it up. They now run as a single stored operation on the server, which commits both or
  neither.

  The identifiers a submission uses are derived from the values it sends, so submitting the same
  case again reuses them rather than minting new ones: the client, the case and the folder each
  resolve to the row the first attempt created instead of a second one. That holds whether the first
  attempt succeeded, failed, or never reported back, and it survives closing the dialog and
  reopening it. Changing the form makes it a different submission, as intended, and creating the
  case successfully ends it — an identical case raised later is a new one.

  A request that has already succeeded is additionally short-circuited: repeating it returns the
  original response without running anything. That applies to a successful response and to one
  reporting an unknown outcome; any other failure is retried for real, which is why the derived
  identifiers above are what actually prevents the duplicate.

  One situation still needs a human: if the operation runs out of time while its writes may already
  have committed, the API reports the outcome as unknown and repeating the request returns that same
  answer. Check whether the case exists before creating it again.

  ⚠️ **Re-apply this blueprint** (this app's own Quickstart step 3) before deploying this version,
  and deploy against an API of **0.43.0 or later**. The blueprint adds the stored operation and the
  permission to run it; the API version matters because case creation now sends an
  `Idempotency-Key` header, which earlier deployments do not allow through their cross-origin
  preflight. Against either an un-applied blueprint or an older API, **case creation fails
  outright** — on the primary path, not only on a retry.

  The client record is still created first and separately, so a failure after that point can still
  leave a client with no case. That is a smaller gap than the one this closes, and closing it needs
  a platform capability that does not exist yet.

- **A failed document upload no longer leaves a document behind with no file in it.** Attaching a
  document to a case is two steps: the document is created, then the bytes are sent. A rejected
  upload was already cleaned up; an upload that came back without a destination to send the bytes to
  was not, and left a document on the case that could not be opened or downloaded. Both failures are
  now cleaned up, and the upload error is what gets reported rather than a cleanup error. A document
  the upload did not itself create is never removed this way.

  This needs the blueprint re-applied too: case handlers and HR admins can now delete a document
  they own, which is what the cleanup uses. It does not let either role delete anyone else's.

## [1.1.0] - 2026-09-01

### Added

- **Hybrid search** (`/search`) across cases, case entries, and case documents — `hr-admin` only
  for now (`case-handler`'s access is blocked on the same platform-side scope limitation as the
  "Ask" panel; see `SearchPage.tsx`'s header comment). Uses the promoted `SearchResultCard`/
  `SearchModeToggle` primitives from `@vectros-ai/react` `0.11.0`.

### Fixed

- **Double `+` on every create/add button.** `orgs.createButton`/`clients.createButton`/
  `cases.createButton`/`team.inviteButton` baked a literal `"+ "` into their copy on top of an
  already-rendered icon — dropped the literal prefix, the icon alone now supplies the plus.
  (`clientDetail.assignButton` is unaffected — it has no icon, so its own `+` was already correct.)

### Changed

- `blueprint/casework.blueprint.yaml`: `case.caseType`/`case_note.caseId`/`case_document.caseId`
  are now `filterable`, so a search result carries a real title and can route back to its case —
  previously no field on any of these schemas was filterable, so search results carried only their
  bare `recordType`. `case.status` deliberately was NOT made filterable, despite the same
  reasoning otherwise applying — it collides with a search-metadata key the platform's own
  indexer already writes unconditionally (see the blueprint's own comment on that field for the
  full trace). **Re-apply this blueprint** (this app's own Quickstart step 3) for existing
  deployments — this only changes what a case/case entry/document writes into its search metadata
  going forward, not what's already indexed: an existing record's search result won't carry a
  title or a case link until it's next re-saved (or explicitly reindexed).

## [1.0.0] - 2026-08-30

### Added

- Vite + React + TypeScript app scaffold, deployable to Vercel with zero application server —
  fork it, point it at your own Auth0 tenant and Vectros tenant, and ship. `docs/AUTH0-SETUP.md`
  and `docs/VERCEL-SETUP.md` walk through both setups end to end, including two Vercel-specific
  gotchas found by actually deploying this app: Vercel's Deployment Protection blocks Auth0's own
  callback redirect unless disabled for Production, and the `vercel.json` this repo ships is what
  keeps client-side routes (`/callback`, specifically) from 404ing on a direct navigation.
- Auth0 Universal Login sign-in (`/login`, `/callback`) via `@vectros-ai/react`'s
  `Auth0AuthProvider` and the Vectros token-exchange endpoint, plus an accept-invite flow
  (`/accept`) for this app's Shape 1 (Captive Enterprise, no self-signup) access model: reads the
  invite token off the URL, drives the same Auth0 hosted-redirect flow as sign-in, then binds the
  invite once Auth0 returns — surfacing a real error if the bind itself fails, rather than
  dropping the invitee onto an empty Home screen with no explanation.
- Org management: list, create, and edit a founder's orgs — creating one navigates straight to its
  detail page.
- Client management: list, create, edit, and archive/reactivate a client (an employee) within an
  org, with data isolation between the `hr-admin` and `case-handler` roles. Creating one navigates
  to its detail page; archiving confirms first; both actions confirm success explicitly; a
  breadcrumb links back to the client's own org.
- Case management: create a case for a new or existing client — creating the client and its
  document folder in the same flow, gated on `records:c:case`; a filterable case list
  (open/active/closed/all), tolerant of a partial per-org load failure, with an org column shown
  once a caller's cases span more than one org; a status-change control that confirms success and
  re-syncs the cached record on a version conflict; a chronological entries list (`case_note`)
  whose composer only flags a required field once it's been touched, not the instant the page
  loads; and a document list/upload section.
- Team management: an org roster (a pending invitee shown with its own status and color, distinct
  from an active member) and an invite flow for adding `hr-admin`/`case-handler` users.
- Every list in the app — orgs, clients, team roster, cases, case entries, case documents — is
  fully paged rather than showing only the platform API's first page (`src/lib/drainPages.ts`), so
  a real deployment that grows past the default 20-per-page ceiling doesn't lose access to
  anything past it.
- Account management: profile info, a self-service password-reset email (database-connection
  users only — auto-detected via Auth0's own `sub` claim convention), and two-factor-authentication
  management by re-running sign-in into Auth0's own hosted enrollment screens. Both are zero-backend
  by design; see `docs/AUTH0-SETUP.md` for turning on MFA and an optional upgrade path once Auth0's
  My Account API is available on your tenant.
- A full end-to-end smoke-test suite (sign-in, orgs, clients, cases, team/invite), runnable
  against a local dev server or a real deployed instance. Ships alongside the app in this release
  as a fork-runnable `e2e/` directory; not yet wired into CI as an automated gate. See this
  README's "Smoke testing" section.
- Brand/theme/config seams (`src/brand.ts`, `src/theme.ts`, `src/config.ts`) for forking.
- This app's own access-control blueprint, `blueprint/casework.blueprint.yaml` — apply it, edit
  it, fork it from right here. `docs/AUTH0-SETUP.md` step 5 and the README's Quickstart both walk
  through applying it.
