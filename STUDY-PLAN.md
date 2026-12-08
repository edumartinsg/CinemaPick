# Study plan

Private. Not for the README or recruiters.

## Goal

Close the gaps between my CV and a mid to senior full stack role: backend in production, databases, background jobs, applied AI, testing, observability and cloud. Every step below is tied to a real feature, so learning and shipping are the same work.

## How to use this plan

1. Do steps in order. Later steps assume earlier ones.
2. A step is done only when its **Done when** list is true and I can answer every **Check yourself** question without AI.
3. After each step, update this file in place: mark it done, write what I learned and what AI got wrong.
4. Once a week, rewrite one important piece from scratch without AI. If I can't, I copied it, I didn't learn it.

## AI rules

| Area | Who writes | Why |
|---|---|---|
| UI, styling, CRUD, config | AI drafts, I review | I already know this. Speed matters more than practice |
| SQL, pgvector, ranking domain | I write, AI reviews | These are the gaps. Writing is how I learn them |
| Tests | I define the cases, AI implements | I own the behaviour |
| Anything I can't explain line by line | Nobody. It does not get merged | |

## Steps

### Step 0. Foundation and first deploy
**Status:** In progress. Done: monorepo, shared contracts package, web prototype. Left: NestJS API skeleton, CI, first deploy, lint rule for the domain boundary.

**Build:** monorepo with `apps/web`, `apps/api`, `packages/shared`. CI running lint, typecheck and tests. A health endpoint deployed to the free API host and the web app on Vercel, both live on day one.

**Learn:**
1. Package manager workspaces and why a shared contracts package prevents drift.
2. GitHub Actions basics: jobs, caching, required checks.
3. Docker multi stage builds and why image size affects cold starts.
4. NestJS fundamentals: modules, providers, dependency injection, the Fastify adapter.
5. Lint boundary rules that enforce the hexagonal dependency rule.

**Done when:**
1. A push to main runs CI and deploys both apps.
2. A test that imports infrastructure from `domain` fails CI.

**Check yourself:**
1. Why does dependency injection make the domain testable?
2. What happens to a request while the free host is waking up, and how does the user experience it?

### Step 0b. Review the web prototype
**Status:** Not started. AI drafted all of it, so nothing here counts as mine until I can explain it.

**Read in this order, one file at a time:**
1. `apps/web/src/app/layout.tsx`, then the two route group layouts. Understand what wraps what.
2. `packages/core/src/wizard-selection.ts`. This is how answers travel through the URL.
3. `apps/web/src/features/wizard/find-wizard.tsx`. Steps as data and where the state lives.
4. `apps/web/src/app/(flow)/results/page.tsx`. A server component reading async search params.
5. `apps/web/src/features/results/results-explorer.tsx`. The first place a client component receives server data.
6. `packages/shared/src/film.ts`. Zod schemas and the discriminated union for exact and close matches.
7. `packages/core/src/match.ts`, `taste.ts` and `recommend.ts`, with `recommend.test.ts`. The product rules and how each one is tested, including why country is never relaxed.

**Learn:**
1. Server components versus client components and what crosses the boundary.
2. Why `searchParams` and `params` are promises in current Next.js.
3. Route groups and nested layouts.
4. Discriminated unions in Zod and in TypeScript.
5. `aria-pressed`, labelled groups and why a div with onClick is not a button.

**Done when:**
1. I can redraw the data flow from the wizard click to the results screen without looking.
2. I rewrote `toggleWithLimit` and the URL serialisation from scratch without AI.

**Check yourself:**
1. Why is the results page a server component while the results list is a client component?
2. What would break if wizard answers lived only in React state?
3. Why does the wizard use repeated query keys instead of comma separated values?
4. Why are exact and close matches a discriminated union and not a boolean?

### Step 1. Catalogue ingestion
**Status:** Not started

**Build:** MovieLens download script, TMDB ingestion through pg-boss jobs, films stored in Postgres.

**Learn:**
1. Relational schema design for films, people, countries and genres. Many to many tables and why genres are not a text array.
2. Prisma migrations and how to change a schema safely once data exists.
3. Background jobs: retries, backoff with jitter, dead letter handling.
4. Idempotency keys and why a retried job must not create duplicates.
5. Respecting an external rate limit with a shared limiter.
6. Structured logging with request and job ids.

**Done when:**
1. About ten thousand films are ingested.
2. Killing the worker halfway and restarting it finishes the job with no duplicates.
3. TMDB rate limits are never exceeded, verified in logs.

**Check yourself:**
1. What makes a job idempotent, concretely, in my code?
2. Why exponential backoff with jitter and not a fixed retry delay?
3. Where is the bias in this dataset and how did I counter it?

### Step 2. Embeddings and semantic search
**Status:** Not started

**Build:** embeddings for every film stored in pgvector, a search endpoint that combines hard filters with vector similarity.

**Learn:**
1. What an embedding represents and why cosine similarity works on it.
2. HNSW indexes: recall versus speed, and how filters interact with approximate search.
3. Choosing a model with a small eval instead of by popularity.
4. Resolving the open decision on query time embeddings with real numbers.

**Done when:**
1. A query with keywords and hard filters returns in under 300 ms on a warm instance.
2. The model choice and query time strategy are recorded in ARCHITECTURE.md with the numbers that justified them.

**Check yourself:**
1. Why can filtering after approximate search return fewer results than requested?
2. What would I change if the catalogue grew to a million films?

### Step 3. Authentication
**Status:** Not started

**Build:** Google sign in and magic link, sessions in httpOnly cookies, protected routes.

**Learn:**
1. OAuth2 Authorization Code with PKCE, step by step, drawn on paper.
2. What OpenID Connect adds and what is inside an ID token.
3. Cookies versus tokens in localStorage, CSRF and the SameSite attribute.
4. Rate limiting the login and magic link endpoints.

**Done when:**
1. Both login methods work in production.
2. A request without a valid session is rejected, covered by an integration test.

**Check yourself:**
1. What attack does PKCE prevent?
2. Why is a session cookie safer than a token in localStorage against XSS?

### Next steps
Added here as each step completes: mobile app with Expo reusing shared and core (only after the web app is validated), recommendation engine v1 (domain first, test driven), feedback persistence, watchlist and Lucky Drop on real data, AI explanations with evals, observability dashboard.

## Learnings log

Record what I learned and where AI was wrong. This becomes interview material.

| Step | Learned | AI got wrong |
|---|---|---|
| 0 | A monorepo with a shared Zod package gives web and API one contract | AI picked TypeScript 7 and ESLint 10 as the newest versions. Lint crashed because typescript-eslint does not support TypeScript 7. Fixed by pinning TypeScript 6 and ESLint 9 |
| 0 | A build passing is not the same as the flows working. A browser run caught what typechecking cannot | |
| 0 | Portability is a boundary you enforce, not a hope. A lint rule on the core package, proven by breaking it on purpose, keeps web only code out. A PWA gives a mobile presence for free before any native work | |
| 0 | Design tokens named by role made a full rebrand a one file change. Reduced motion needs a code path in the handler, not only CSS | AI replaced a muted text colour everywhere when only one card needed it, which made a subtitle nearly invisible. A screenshot caught it, a type check could not |
