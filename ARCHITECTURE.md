# Architecture decisions

This document explains each part of the system: what it is, what it does in Cinemapick, and why it was chosen over the alternatives. Decisions marked **Open** are still being evaluated.

## Guiding constraints

1. **Zero budget.** The project must stay online for months at no cost, so recruiters can open it long after it was built. This rules out anything that only works on a time limited trial.
2. **One developer, one month for the MVP.** Every choice favours finishing over theoretical scale.
3. **Honest scale.** Expected load is hundreds of users, not millions. Infrastructure is chosen for the scale that exists.

## System shape

### Modular monolith
**What it is:** a single deployable application split internally into modules with strict boundaries.
**What it does here:** the API ships as one service. Modules such as `catalog`, `recommendation` and `watchlist` talk only through each other's public interfaces, never through each other's tables.
**Why:** microservices would add network failures, distributed tracing and deployment overhead with no benefit at this size. Boundaries are enforced by lint rules in CI, so a module can be extracted later if a real need appears.

### Monorepo with a shared contracts package
**What it is:** one repository holding `apps/web`, `apps/api`, `packages/shared` and `packages/core`, with room for `apps/mobile` later.
**What it does here:** `packages/shared` holds Zod schemas that both the web app and the API import to validate requests and responses. The web app already imports `FilmSummary` and `Recommendation` from it. A recommendation's `match` field is a discriminated union, so a close match cannot exist without naming the filter it breaks.
**Why:** a contract change breaks the build on both sides at once instead of failing silently at runtime.

### API and worker from the same codebase
**What it is:** two processes started from the same code with different entry points.
**What it does here:** the API serves user requests. The worker consumes background jobs such as film ingestion and embedding generation.
**Why:** heavy work can never slow down user requests, and both processes share domain code without duplication.

### REST with typed contracts
**What it is:** a resource based HTTP API (`/films/:id`, `/watchlist`, `/recommendations`) whose request and response shapes come from the shared Zod schemas, with an OpenAPI spec generated from them.
**What it does here:** gives the web app a fully typed client and gives anyone reading the repo a browsable API reference. Responses use cursor pagination and HTTP caching headers.
**Why:** there is one client, and the core operation (recommendations) is a computation, not a graph traversal. REST keeps HTTP caching, per endpoint metrics and simple rate limiting, which GraphQL would make harder without solving a problem this system has.

## Platforms

### Web app that installs as a PWA
**What it is:** the Next.js app with a web manifest, icons, a theme colour and safe area padding.
**What it does here:** a phone user can add Cinemapick to the home screen and open it in its own window with its own icon, no browser bar and a status area that matches the page.
**Why:** it gives a real mobile presence at zero cost and with no second codebase, so people can use the product on a phone long before a native app exists. There is deliberately no service worker yet, because offline caching adds stale data bugs and nothing in the product needs it today.

### Portable core package
**What it is:** `packages/core` holds product rules that must behave the same on every client, such as comfort label filtering, selection limits and the wizard answer model. It depends only on `packages/shared`.
**What it does here:** the web app imports these rules from the package. A lint rule in the package rejects imports of React, Next.js, React Native and Expo, and use of browser globals such as `window`. The wizard returns plain key and value pairs instead of a `URLSearchParams`, and the web app turns them into a URL.
**Why:** a mobile app can only reuse logic that has no framework in it. Enforcing that in CI means the mistake fails today and not months later when the mobile work starts. The rule was proven by adding a probe file with a React import and a `window` access, which made lint fail.

### Mobile later with Expo and React Native
**What it is:** the plan for a native app. Nothing is built yet.
**What it does here:** a future `apps/mobile` reuses `packages/shared` for contracts, `packages/core` for rules, a typed API client generated from the OpenAPI spec, and the colour tokens, which move from CSS into a tokens package when mobile starts. UI components are not shared.
**Why:** DOM components do not run in React Native, and sharing UI through React Native Web or Solito adds constraints and build complexity before there is a mobile app to justify them. Expo is preferred over wrapping the site with Capacitor because a wrapped site feels like a website, and Expo gives native navigation and gestures plus a more valuable skill. The choice is revisited when mobile starts.

### One API for cookie and token clients
**What it is:** the API accepts session cookies from the browser and bearer tokens from native apps.
**What it does here:** all business rules stay behind REST endpoints. Next.js server actions are not used for rules, only for web specific plumbing.
**Why:** a native app has no browser cookie flow and cannot call a server action. Keeping rules behind the API means a second client needs no backend change. This is a requirement for the auth library decision below.

## Architecture inside the API

### Hexagonal architecture, applied selectively
**What it is:** also called Ports and Adapters. The domain defines interfaces (ports) for what it needs, and infrastructure provides implementations (adapters).
**What it does here:** used in `recommendation`, `catalog` and `ai`. For example, the recommendation domain asks a `CandidateSource` port for films, and a Postgres adapter answers it. Swapping TMDB, an LLM provider or an embedding model means writing one new adapter.
**Why:** these modules hold complex logic or depend on providers that will change. CRUD modules (`watchlist`, `feedback`, `profile`) use plain NestJS controllers and services, because ports and mappers around an insert would be ceremony without benefit.

### DDD, strategic only
**What it is:** Domain Driven Design. The strategic part defines bounded contexts and a shared vocabulary. The tactical part defines aggregates, domain events and similar patterns.
**What it does here:** each module is a bounded context, and code uses product terms (`HardFilter`, `Vibe`, `ComfortLevel`, `CloseMatch`, `BlindSpot`). A "film" in `catalog` carries a synopsis and poster, while in `recommendation` it is a candidate with an embedding and a score.
**Why:** the vocabulary keeps code readable. Tactical patterns are skipped because the domain lacks the invariants that justify them.

### Dependency rule
**What it is:** a rule that code in `domain` folders never imports framework or infrastructure code.
**What it does here:** a lint rule fails CI when the rule is broken.
**Why:** it keeps the domain testable in milliseconds without a database or network, and it is checked by a machine instead of trusted to discipline.

## Web application

### Next.js App Router with server components by default
**What it is:** Next.js 16 on React 19, where components run on the server unless a file opts in with `"use client"`.
**What it does here:** pages, layouts and static lists render on the server. Only parts that hold interactive state are client components: the wizard, the top 10 picker, the results controls, Lucky Drop, feedback buttons and the bottom navigation.
**Why:** less JavaScript reaches the phone, which matters on mobile connections, and the server and client boundary is visible in the file tree instead of scattered through the code.

### Route groups for navigation shells
**What it is:** `(tabs)` and `(flow)` folders that share a layout without changing the URL.
**What it does here:** home, explore, spin, watchlist and profile get the navigation. Onboarding, the wizard, results and film detail do not.
**Why:** hiding navigation during a task keeps attention on it, and the rule lives in one layout file instead of conditionals in every page.

### Responsive shell without a second codebase
**What it is:** one layout that adapts at the `lg` breakpoint instead of a separate desktop site.
**What it does here:** phones get a bottom bar and a single column. From `lg` a sticky side bar replaces the bottom bar and keeps the main action in view, content columns widen to `max-w-5xl`, and lists become grids. Focused flows stay in a centred column so forms never stretch across a monitor. Both bars read one `NAV_ITEMS` list, so they cannot drift apart.
**Why:** a laptop user and a phone user want the same product with different ergonomics. Root layout only provides the page surface, and each route group owns its width, which keeps the decision local.

### Wizard answers live in the URL
**What it is:** the wizard serialises its answers into the results page query string, using repeated keys.
**What it does here:** results are shareable, survive a refresh and work with the back button. The results page is a server component that reads the answers directly.
**Why:** client side global state would force the results page to render on the client and would lose shareable links. Repeated keys avoid inventing a delimiter that free text keywords could contain.

### Wizard steps as data
**What it is:** the wizard questions are an ordered array of step definitions.
**What it does here:** navigation, the progress bar and the "show my picks now" shortcut work for any number of steps.
**Why:** adding or reordering a question is a one entry change and the navigation code stays untouched, which is the open closed principle applied to UI.

### Sample data behind one module boundary
**What it is:** `src/data` holds a typed placeholder catalogue of about 40 films, options and profile stats, plus `sample-engine.ts`, which runs the real core engine over that catalogue.
**What it does here:** every screen renders before a backend exists, and components import data only from this folder. Recommendations are computed, not stored, so changing a filter changes the results exactly as the real API will.
**Boundary:** `recommendFor` and `reasonFor` are the only two calls screens make. The API client will keep those signatures.
**Why:** replacing it with an API client changes one folder and no component. Screens that show invented numbers say so on screen, so a reviewer is never misled.

### Tailwind CSS 4 with design tokens
**What it is:** utility CSS where colours, fonts and animations are defined once as theme variables.
**What it does here:** a dark purple and green identity lives in one block of `globals.css`. Tokens are named by role (night for the page, plum for cards, brand for actions, accent for one highlight) and never by hue, so components say what a colour is for.
**Why:** a rebrand is a change to one token block instead of every component. The palette was tuned for contrast, and text on every surface stays above the WCAG AA ratio. The deep green is only used as a fill with light text because it fails as text on the page background.

### Bauhaus in the logo only
**What it is:** an inline SVG mark of a camera built from circles, a rectangle and a triangle, coloured through the same tokens.
**What it does here:** the mark appears in the home header and the rest of the interface stays flat and calm.
**Why:** a strong shape language in one place gives the product a memory hook, and keeping it out of cards and buttons avoids the interface competing with film posters, which carry the real colour.

### Flags from a library, imported per country
**What it is:** the `country-flag-icons` package, which ships each flag as a small React SVG component.
**What it does here:** `CountryFlag` maps a country name or ISO code to a flag and renders nothing for an unknown country. Only the countries the app can show are imported.
**Why:** emoji flags do not render on Windows, and importing all 250 flags would ship unused code to every visitor. The map grows with the catalogue, so the bundle grows only when a new country can appear. Flags are hidden from screen readers because the country name always sits beside them.

### Self hosted fonts
**What it is:** Inter and Montserrat served from npm packages instead of the Google Fonts network.
**What it does here:** Montserrat sets headings and Inter sets body text, both bundled with the build.
**Why:** no request to a third party on page load, no layout shift from a late font, and the build does not depend on reaching an external host.

### Motion that respects the user
**What it is:** CSS keyframe animations declared as theme tokens, with a global reduced motion override.
**What it does here:** Lucky Drop shows a short slot reel, a pulsing button and a drop in reveal. With reduced motion on, the pick appears instantly and every animation is off.
**Why:** the winner is chosen before the reel starts, so the animation only decorates the wait and can never change the outcome. Honouring the system setting keeps delight from becoming a barrier.

### Accessibility as a build constraint
**What it is:** semantic elements and ARIA state, with `eslint-config-next` catching common mistakes at lint time.
**What it does here:** real buttons and links, labelled inputs, `aria-pressed` on toggles, `role="meter"` on stat bars, 44px minimum touch targets and a polite live region for the Lucky Drop result.
**Why:** retrofitting accessibility costs far more than building it in, and it is a visible quality signal to a reviewer.

### Toolchain one major behind the newest
**What it is:** TypeScript 6 and ESLint 9, although TypeScript 7 and ESLint 10 exist.
**What it does here:** keeps type checking, linting and the Next.js build working together.
**Why:** typescript-eslint does not support TypeScript 7 yet and eslint-config-next has an unmet peer on ESLint 10. Being current only helps while the surrounding tools agree. Revisit when both catch up.

## Recommendation model

### Country is never relaxed
**What it is:** a rule that the country filter is the one filter that is never loosened.
**What it does here:** someone who picks Brazil sees only Brazilian films. Close matches may break one genre or decade filter, and always say which, but never the country. Inside the country, results are ordered by taste affinity, so the most suitable Brazilian films come first. The results page states "Only films from Brazil" on screen.
**Why:** a close match from another country would be a different film under the wrong flag. The rule lives in `classify` in `packages/core` and has tests, so every client inherits it.

### Hard filters versus vibe
**What it is:** two kinds of user input with different effects.
**What it does here:** genre, decade, country, director and actor are hard filters, and every result obeys them. Keywords and similar films are vibe signals that only change the ranking. Inside one field values combine with OR, across fields with AND ("drama or mystery, from Brazil").
**Why:** mixing the two would make results unpredictable and would drop to zero as soon as a user filled in several fields.

### Exact matches first, close matches after
**What it is:** a fallback for when hard filters leave too few results.
**What it does here:** exact matches are shown first with a count. Close matches follow, each labelled with the filter it breaks. An "Only exact" switch disables them.
**Why:** silently relaxing filters would break trust in the filters.

### Staged pipeline
**What it is:** recommendation runs as five steps: interpret, generate candidates, rank, diversify, explain.
**What it does here:** interpret turns keywords into a semantic query. Candidate generation applies hard filters in SQL and vector similarity in pgvector. Ranking scores affinity, similarity and a bonus for leaving the obvious. Diversify stops near duplicates. Explain attaches a reason and a comfort label.
**Why:** separate stages can be tested, measured and cached independently, and each maps to its own eval.

### Comfort labels
**What it is:** Familiar, One step further and Leap.
**What it does here:** each label comes from the distance between a film's embedding and the user's taste vector, built from their top 10 and feedback.
**Why:** it turns "leave the bubble" into a parameter the user controls.

### Templates before LLM for explanations
**What it is:** the "Why" text on each recommendation.
**What it does here:** starts as a template filled from the ranking signals ("slow and ambiguous like Drive My Car"). An LLM is added only where it clearly improves the text.
**Why:** templates are free, instant and cannot invent a reason that did not drive the ranking.

## Data

### PostgreSQL with pgvector
**What it is:** pgvector is a Postgres extension that stores vectors and runs similarity search.
**What it does here:** stores film embeddings next to relational data, so one query can apply hard filters and vector similarity together.
**Why:** around ten thousand films fit easily in one instance. A dedicated vector database would mean syncing two stores for no gain.

### MovieLens plus TMDB
**What it is:** MovieLens is a research dataset of real user ratings from GroupLens. TMDB is a film metadata API.
**What it does here:** MovieLens supplies rating behaviour for offline evaluation. TMDB supplies synopsis, cast, crew, country and posters. The catalogue is extended with TMDB films from other countries and decades.
**Why:** a portfolio project otherwise has no real behaviour data to evaluate against. MovieLens skews toward popular US films, and a recommender about escaping the bubble cannot be built only inside one.

### Letterboxd via user CSV export
**What it is:** Letterboxd lets users download their own data as CSV.
**What it does here:** users upload the file. Each row is matched to a TMDB film with a confidence score, and ambiguous matches go to the user to confirm.
**Why:** the official API is not granted for recommendation, LLM or personal projects, and scraping breaks their terms. User exports keep the data owned and consented by the user.

## Infrastructure

### Free tier providers instead of AWS
**What it is:** Vercel for the web app, a free container host for the API, Neon for Postgres, Upstash for Redis.
**What it does here:** runs the whole production system at no cost. Everything is containerised and described as code.
**Why:** new AWS accounts on the free plan close after six months, which would take the portfolio offline. AWS is still practised separately with the same Docker image.

### pg-boss for background jobs
**What it is:** a job queue that stores jobs in Postgres tables.
**What it does here:** runs ingestion, embedding generation and scheduled jobs, with retries, scheduling and idempotency keys.
**Why:** BullMQ polls Redis constantly and would exhaust the free Upstash quota in days. Kafka is built for high throughput event streaming across many consumers, a problem this system does not have. pg-boss adds no new infrastructure.

### Redis for cache and rate limiting
**What it is:** an in memory key value store.
**What it does here:** caches recommendation results and TMDB responses, and counts requests for rate limiting. Every key has a TTL.
**Why:** Redis is never the source of truth, so losing it only costs latency.

## Reliability

1. **Outbound calls are guarded.** Every call to TMDB or an LLM has a timeout, retries with exponential backoff and jitter, and a circuit breaker that stops calling a failing provider for a while. TMDB calls share one limiter to stay under its rate limit.
2. **Jobs are idempotent.** Each job is keyed by film id, so a retry or duplicate updates the same record instead of creating a new one.
3. **AI degrades, the app does not.** The `ai` module caches responses, switches to a second provider when a quota is hit, and falls back to templates last. A free tier limit never surfaces as an error.
4. **Cold starts are expected.** The free API host sleeps when idle. The web app shows a deliberate loading state while it wakes.

## Scalability

1. **Stateless API.** Sessions live in the database, so more instances can be added without sticky routing.
2. **Result caching.** Recommendations are cached by a hash of the profile version and the query, so repeated requests skip the pipeline.
3. **Cursor pagination.** Lists page by a stable cursor instead of offsets, which stays fast and consistent as data grows.
4. **HNSW index.** An approximate nearest neighbour index makes vector search fast. Hard filters run first to shrink the candidate set.

## Observability

1. **Traces.** OpenTelemetry follows one request through the API, database, queue and external calls, so a slow recommendation can be traced to its cause.
2. **Structured logs.** JSON logs carry a request id that links them to traces.
3. **LLM metrics.** Every call records provider, tokens, estimated cost, latency and cache hit. Cost is a first class metric on a zero budget project.
4. **Quality metrics.** Share of exact versus close matches, comfort label mix and feedback rate per label show whether the recommender actually widens taste.

## Security and privacy

1. **No passwords.** Google sign in and email magic links remove the largest attack surface.
2. **httpOnly, SameSite cookies.** Session tokens cannot be read by injected scripts, and cross site requests cannot reuse them.
3. **Untrusted LLM input and output.** User text sent to an LLM is treated as potential prompt injection, and LLM output is validated against a schema before use.
4. **Export and delete.** Users can download or permanently delete all their data. A product about a healthier internet starts with control over one's own data.

## Product principles

### Calm by design
**What it is:** a set of rules that keep the app from competing for attention.
**What it does here:** no feed, no likes, no follower counts, no streaks, no daily nudges and no popularity rankings. Notifications are limited to three kinds, a new forum message in a club the user belongs to, a film chosen by a club and a poll opening. Everything else is pull, never push. Every notification type can be switched off.
**Why:** the product exists to help someone choose a film and leave. Measuring success by time spent would pull it toward the engagement mechanics it was built to avoid.

### Curated banners instead of uploads
**What it is:** profile and club banners come from a fixed library drawn as SVG from data in `src/data/banners.ts`.
**What it does here:** users pick one. The choice is a banner id, so it is tiny to store and the same picker works for clubs later.
**Why:** image uploads need storage, scanning and moderation. A curated set removes that whole surface, stays on brand and costs nothing.

### Clubs plan
**What it is:** the design for communities, not built yet. Private clubs come first, public clubs only after moderation tools exist.
**What it does here:** a club runs a season cycle of suggestions with a pitch, a poll, a watch window, discussion and stats. Members suggest films and admins curate, with an admin only ranking tray that uses taste data. Members see no algorithm. The forum has no chat and no direct messages, threads open before and after watching, and the after thread opens only for members who marked the film as seen. Club stats appear only above a minimum member count and with opt in.
**Why:** a forum scoped to a club keeps conversation human without becoming a social network. Moderation basics (report, hide, ban, rate limits, no links or images at first) are a requirement for App Store review and for the Australian Online Safety Act, so they ship with the first public club, not after it. This is a planning note and not legal advice.

### Pick for us
**What it is:** a temporary shared session for two or more people choosing a film together.
**What it does here:** a link starts a session, each person answers their own mood filters, and the result blends tastes with a least misery rule, so the pick is the film nobody would hate. Watchlist overlap is opt in. Nothing persists unless both people save it.
**Why:** it covers the couples and friends case without a permanent friend graph or stored social data.

## Deliberately not built

| Not built | Why |
|---|---|
| Direct messages and chat in clubs | They create moderation and safety obligations and pull the product toward a messaging app. A forum scoped to a club is enough |
| Image uploads | See curated banners |
| Streaks, daily bulletins and engagement scores | They reward time in the app, which is the opposite of the goal |
| Followers, feed, likes | Engagement mechanics contradict the product goal and pull it toward being a social network |
| Permanent friendships | Watch together uses temporary sessions with per session consent, which covers the use case with less data and less risk |
| User created lists | Core to Letterboxd and does not serve discovery. The watchlist covers the need |
| React Native Web or Solito shared UI | Sharing components between web and native costs complexity before a mobile app exists. Logic is shared through `packages/core`, UI is rebuilt per platform |
| Native app now | The web app installs as a PWA and validates the product first. Native starts when there is evidence people want it |
| GraphQL | One client and a computation centred API. Revisit only if a second client, such as a mobile app, needs different data shapes from the catalogue |
| Kubernetes | Operational cost with no problem to solve at this scale |
| Microservices | See modular monolith |

## Open decisions

1. **Query time embeddings.** Film embeddings can be generated offline, but user keywords must be embedded at request time. Options are a small model inside the API (memory limits on free hosting) or a free embedding API (quota and an external dependency on every request). To be decided with a latency, memory and quality comparison.
2. **Embedding model.** To be chosen with a small eval on MovieLens, not by popularity.
3. **Auth library.** Better Auth or Auth.js, decided by how cleanly it integrates with NestJS sessions and by whether it supports both cookies for web and bearer tokens for a native app.
4. **LLM providers.** Free tier limits change often. Choice deferred until the `ai` module is built.
