<!-- mendyr-guide:start -->
Use the Mendyr engineering rules for this web checkout. Follow local framework and security requirements first. Identify the owner and affected clients before editing. Check the deployed backend revision and run relevant checks. Use synthetic data and keep private details out of public PRs.

Name branches category/short-task and commits and PRs type(scope): imperative summary. Keep each repo in its own Git tree. Preserve unrelated edits. Report tests and unverified behavior.

Use ../mendyr-config-portal/AGENTS.md and ../mendyr-config-portal/docs/repos/web.md when readable. Prefer newer canonical instructions. Otherwise use the embedded snapshot. Refresh with python3 scripts/sync_agent_guides.py in mendyr-config-portal.

# Web · 675e0ca

## Architecture and tech stack

The Next.js App Router prebuilds the site. Interactive components run in the browser and call the configured API. Use package-lock.json for exact dependency versions and next.config.ts for export constraints.

| Concern | Locked stack | Responsibility |
|---|---|---|
| Runtime and build | Next.js 16.2.6, React 19.2.4, TypeScript 5.9.3 | Static export to out/. Images use unoptimized delivery. Check remotePatterns before adding image sources. |
| Styling | Tailwind CSS 4.3.3 via @tailwindcss/postcss, Radix UI, class-variance-authority, clsx and tailwind-merge | Reuse src/components/ui and src/lib/utils.ts. Check focus, keyboard interaction and responsive behavior when composing primitives. |
| Shared state | Redux Toolkit 2.12.0, React Redux 9.3.0 and RTK Query | src/store/index.ts, hooks.ts, api.ts and slices/{appSlice,authSlice,nurseSlice}.ts. Keep screen-only form state local. |
| Forms and data | React Hook Form 7.83.0, resolver adapters, Zod 3.25.76 and Yup 1.7.1 | Inspect the form’s existing resolver and validation files before choosing a schema library. Align transformed output with the submitted JSON. |
| Presentation | Framer Motion 12.43.0, Lucide, Sonner, TanStack Table 8.21.3 and Recharts 2.15.4 | Inspect existing feature components before adding animation, tables or graphs. Verify a dependency is imported on the relevant screen. |
| Language and analytics | i18next, react-i18next and @next/third-parties | src/app/layout.tsx wraps StoreProvider in I18nProvider, mounts the toaster and conditionally includes Google Analytics. Check src/i18n and src/lib/analytics.ts. |

### Choose the right data path

- A direct apiFetch caller supplies the full path and handles the Response. Check response.ok, the JSON envelope and the local error path. The login page also has a mock fallback.
- RTK Query in src/store/api.ts uses fetchBaseQuery with /api/v1/ already appended and cookie credentials included. Check the registered endpoints, middleware and cache keys before adding an endpoint. Avoid fetching the same record through both clients without an explicit refresh strategy.
- Static content is fixed during export. A new dynamic URL needs build-time parameters or a different rendering plan. For requests that need secrets, implement the operation in the authorized backend. NEXT_PUBLIC variables are visible in browser bundles.
- For deployment discrepancies compare the deployed SHA, the build-time API origin and the generated out/index.html. Test a direct nested URL as well as client navigation. Check credentialed CORS for the exact website origin.

## Feature entry points

Start at src/app/layout.tsx and src/app/globals.css for shared layout, fonts and scrolling. In src/app/(public), page.tsx is the marketing homepage, about owns founders, services owns service pages, contact handles enquiries and become-a-nurse is professional acquisition. Parentheses are route groups and do not appear in the URL. Check robots.ts and sitemap.ts for new public pages.

For login and patient registration trace src/app/(auth) into src/lib/api-client.ts. NEXT_PUBLIC_API_URL is the origin. Callers supply the path including its prefix. Login also references mock-session.ts. Check actual token use before treating a dashboard as connected. Follow src/app/(dashboard) into src/features/{patient,nurse,admin,super-admin}. Reuse src/components, src/lib/validators, schemas and date-of-birth.ts before duplicating form logic.

Waitlist and contact POST to /api/v1/waitlist and /api/v1/contacts. Matching literals were absent in the inspected backend API tree. Verify deployed OpenAPI and any gateway before claiming delivery. Exercise invalid, duplicate, offline and success states with test fixtures.

Use npm ci, npm run dev, npm run lint, npm run type-check, npx prettier --check "src/**/*.{ts,tsx,css,json}" and npm run build. See .github/workflows/pr-checks.yml and .github/pull_request_template.md. Vercel builds from repository root. Check / for Healthcare That Comes Home to You, /about for four profiles and mobile scrolling on both production hostnames. An older apps/patient build showed onboarding at / even when /about worked.

## Follow the actual browser request

`src/lib/api-client.ts` builds the URL from NEXT_PUBLIC_API_URL and includes credentials. The caller owns the path. Inspect requests in the browser before changing prefixes. The backend mounts auth under both /api and /api/v1.

| User action | First files to inspect | Evidence to collect |
|---|---|---|
| Change the home hero or waitlist | src/app/(public)/page.tsx and src/components/layout/public-layout.tsx | Verify / at narrow and desktop widths. Inspect the waitlist POST for email and source set to landing. Confirm storage with a synthetic submission. |
| Add a service page | src/lib/constants.ts → HEALTHCARE_SERVICES → src/app/(public)/services/[slug]/page.tsx | generateStaticParams derives paths from the list. Use a unique slug, test listing links, direct load, unknown slug, metadata and sitemap. Compare prices with core before changing copy. |
| Contact submission | src/app/(public)/contact/page.tsx → /api/v1/contacts | Check the serialized form against the deployed schema. Confirm retry preserves input and a failed request never displays success. |
| Wrong dashboard after login | src/app/(auth)/login/page.tsx → src/lib/onboarding.ts and mock-users.ts → src/hooks/use-auth.ts | Check /api/auth/login, /api/auth/me and /api/auth/logout in a clean browser session. Verify actual role, reload and sign-out. |
| Shared dashboard navigation | src/components/layout/DashboardShell.tsx and src/lib/nav-icons.ts | Open the target route directly for the intended role and a disallowed role. Confirm permissions at the API too. |

**Login diagnostic:** the catch block calls inferRoleFromEmail and saveMockSession. Reproduce with an unreachable API and compare with a rejected credential response. A rendered dashboard can come from mock state. Never treat the inferred role as proof of backend authorization.

For super-admin changes inspect `src/features/super-admin/useAdmins.ts` and `useAuditLogs.ts`. For nurse search inspect `src/features/admin/useNurses.ts`. Check the [route index](routes.md) and any gateway before assuming these client paths are implemented. Search both backend refs for waitlist and contacts when debugging lead capture.

For a lead that appears missing, inspect `src/features/admin/useWaitlist.ts` and `useContacts.ts`. Both read /api/v1/search with query parameters. Compare the filters and returned fields with the original submission before changing either form. A successful write alone cannot establish that the admin list can retrieve it.

## Naming examples

Use lowercase route segments such as `become-a-nurse` and preserve `[slug]` for dynamic service paths. Use `ServiceCard.tsx` for a feature component beside PascalCase peers and `useServices.ts` for its feature hook. Shared hooks follow adjacent files such as `src/hooks/use-auth.ts`. Follow `authSlice.ts` for Redux modules, `selectCurrentUser` for a selector and `handleWaitlistSubmit` for an event handler. Changing a label must preserve the service slug unless the task includes URL migration.

| Artifact | Example |
|---|---|
| Branch | `feature/add-service-filters` |
| Commit | `feat(services): filter cards by category` |
| PR title | `feat(services): let visitors filter home care services by category` |

## Where to start

| Guide | Local checkout | Responsibility and architecture |
|---|---|---|
| [Web](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/web.md) | mendyr-frontend | Next.js App Router, React, TypeScript, Tailwind. Public website, forms, role dashboards. |
| [Core](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/core.md) | Mendyr-Backend | GitHub mendyr-backend. FastAPI, Pydantic, SQLAlchemy, Alembic, Celery. Business rules and persisted state. |
| [Mobile](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/mobile.md) | mendyr-mobilev1 | Expo Router, React Native, TypeScript. Patient and professional device flows. |
| [Console](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/console.md) | mendyr-config-portal | Next.js, TypeScript, Tailwind. Operator tools and configuration. |
| [Assessment](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/assessment.md) | Restricted access | Document assessment and review handoff. |

## Architecture at a glance

| Guide | Execution model | State and integration boundary |
|---|---|---|
| [Website](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/web.md#architecture-and-tech-stack) | Next.js static export served by Vercel | Redux and browser fetch. Inspect direct calls and RTK Query separately. |
| [Console](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/console.md#architecture-and-tech-stack) | Next.js App Router and protected browser views | Per-tab bearer session, URL filters and resource hooks |
| [Mobile](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/mobile.md#architecture-and-tech-stack) | Expo Router on native devices and web | React Query cache and platform-specific token storage |
| [Core](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/core.md#architecture-and-tech-stack) | FastAPI processes plus Celery worker and scheduler | PostgreSQL/PostGIS, Redis and external providers |
| [Assessment](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/assessment.md#architecture-and-tech-stack) | Restricted Python API | Confirm the authorized contract before assuming a connection to core |

For a shared change, identify which process owns the value, when it is computed and which clients cache it. For example, a catalogue update can reach the mobile API immediately while a static web service page still needs a new export. Dependency versions in the guides describe inspected files. Check the current lockfile or manifest before selecting an API.

## Before editing across repositories

Use the [API handler index](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/routes.md) to match a request to its Python handler on each backend branch. Check the deployed revision before choosing a base. A branch comparison cannot identify the running version.

| Client | Origin variable | Path handling |
|---|---|---|
| Website | NEXT_PUBLIC_API_URL | apiFetch receives the whole path, including /api/auth or /api/v1 |
| Console | NEXT_PUBLIC_API_BASE_URL | request adds /api/v1 |
| Mobile | EXPO_PUBLIC_API_URL | api adds /api/v1. Use a reachable host on physical devices. |

### Example: a professional cannot accept a booking

1. In mobile src/app/pro.tsx capture the request ID, HTTP method and status with synthetic data. Compare the open queue and assigned list.
2. In core check POST /bookings/{booking_id}/accept on the deployed branch. Inspect permissions and concurrent assignment before editing UI state.
3. Compare patient.tsx detail and console bookings after refresh. If the server already returns the right state, narrow the edit to the stale client.
4. In the PR list each repo inspected, the observed failure, the smallest change, verification results and any deployment dependency.

### Find the owner quickly

From the parent directory, run these read-only searches. Use git grep for tracked code so local build artifacts and environment files stay out of results.

```sh
git -C mendyr-config-portal grep -n registryApi -- src
git -C Mendyr-Backend grep -n '/registry' origin/1nov -- app/api
git -C mendyr-mobilev1 grep -n 'professional/requests' -- src
git -C mendyr-frontend grep -n 'apiFetch(' -- src/app
```

To refresh the index, fetch origin in Mendyr-Backend, then run `python3 scripts/api_map.py` in mendyr-config-portal with both checkouts side by side. Review added and removed routes against router registration before committing. Keep new private endpoints out of public documentation.

## Change routing

Start with the surface the user names. Follow its actual request to the registered route, schema, service and storage. Search each consumer for the path and field before deciding scope. Record reviewed repos even when no edits are needed.

| Request | Start | Check alongside it |
|---|---|---|
| SEO, founders, public navigation | Web public routes | Static content stays local. For forms verify handler, validation, submission and errors. |
| Login, refresh, roles | Core auth and dependencies | Web, mobile, console session storage, expiry, role gates and logout |
| Booking cancellation or status | Core bookings, visits and notification service | Patient and professional views, console bookings, payment/refund consequences and push destinations |
| Prices, offers, service availability | Core catalog, pricing and configs | Console catalogue and configs, mobile checkout, web service copy. Compare displayed and charged units. |
| Professional approval | Core professionals and console verification | Mobile professional state, notifications, web nurse onboarding. Trace actual assessment calls before assuming integration. |
| OCR, score weights, report format | Assessment | Check consumers of the result and manual review thresholds. Keep approval policy separate from extraction. |
| Push delivery | Core push integration and worker | Mobile registration, permissions, foreground handling and tap route |
| Revenue, wallet or refunds | Core payments, wallet, payouts and webhooks | Console metrics, mobile receipts, web consumers. Test retries and duplicate events. |

## Working agreement

Local rules and existing contracts take precedence. The following are proposed defaults where a repo has no rule. Branch history varies.

1. Run git status -sb, git remote show origin and git log -5 --oneline per checkout. Verify the PR base and deployed branch separately. Backend main and 1nov diverge. Never combine them automatically. Preserve unrelated work, including untracked files.
2. Choose a branch and scope using the [naming conventions](#naming-conventions). Share the task slug across companion branches.
3. Open one PR per changed repo. Link the issue and companion PRs, describe behavior, affected roles, contract examples with fake data, tests, screenshots for UI, migration order and rollback. Follow each PR template.
4. Add compatible API fields first. Test old clients, missing values and permission failures. Release server support before consumers, especially installed mobile versions. Retire old fields only after adoption. For rollback restore compatible clients before dropping server support.
5. Run the guide’s checks in each changed checkout. Report what ran, failures and untested paths. Use synthetic records. Never copy secrets, real patient documents or private service internals into public PRs. Do not run production workflows as tests.

## Naming conventions

These defaults apply when a repository has no more specific rule. Examples in the guides illustrate proposed changes. Check existing identifiers before adding new ones.

### Branches

Use `<category>/<short-kebab-case-task>`. Name the action and its object. For example, use `fix/refresh-booking-status` in both clients when fixing the same stale status. Use the category appropriate to each repo even if a companion change has a different type.

| Branch category | Commit or PR type | Example branch |
|---|---|---|
| feature | feat | `feature/add-booking-filters` |
| fix or existing bugfix | fix | `fix/handle-expired-session` |
| architecture | refactor for a behavior-preserving change | `architecture/extract-api-client` |
| tech-debt or chore | test, chore, build or ci | `chore/test-booking-retries` |
| docs | docs | `docs/map-config-readers` |

### Commit messages and PR titles

Use **`type(scope): imperative summary`** for both. Use a lowercase type, a short lowercase feature scope such as `auth`, `app-config` or `bookings`, and a verb describing the change. Omit the trailing period. Use `perf` for performance improvements and `style` for formatting-only work. Put issue links and lengthy context in the body unless local rules require a title prefix.

- One commit describes one reviewable change. For example, `test(bookings): cover duplicate acceptance`.
- The PR title describes the overall result. For example, `fix(bookings): prevent two professionals from accepting the same booking`. Use the same title for a squash commit if appropriate.
- For an incompatible contract change, use `feat(bookings)!: require a cancellation reason` and add a `BREAKING CHANGE:` footer explaining migration and deployment order. Check older mobile versions before removing compatibility.
- Replace vague titles such as `fix: changes` with a specific action such as `fix(auth): clear cached bookings on logout`. Mark drafts in GitHub. Keep branch names and titles free of personal data.

### Code and contract names

Use PascalCase for components, types and Python classes. Use camelCase for TypeScript functions and variables, use-prefixed hooks, snake_case for Python functions and modules, and UPPER_SNAKE_CASE for environment keys. Match existing filenames in the target directory. Name booleans by the question they answer, such as `isActive`, `hasAccess` or `canWrite`. Include units in ambiguous names, such as `timeoutMs` or `amount_paise`.

Keep route segments, JSON keys, config keys, database columns and query keys stable. Translate wire names at a deliberate boundary, for example `booking_id` to `bookingId` in a client adapter. Search readers and writers before renaming a shared identifier.

See examples for [web](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/web.md#naming-examples), [console](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/console.md#naming-examples), [mobile](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/mobile.md#naming-examples), [core](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/core.md#naming-examples) and [assessment](https://github.com/Mendyr-health/mendyr-config-portal/blob/main/docs/repos/assessment.md#naming-examples).

## Keeping this useful

When adding a feature, update its guide with entry point, data owner, callers, test and failure cases. Recheck paths after moves. Compare git rev-parse --short HEAD to each guide’s baseline. Use git diff <baseline> HEAD --stat inside that repo. Check remote branches before assuming a feature is absent.

When a feature changes ownership, update this map and link the guide PR from the implementation PR. Keep private implementation notes in the restricted checkout.
<!-- mendyr-guide:end -->
