# Cinemapick

A film discovery app for people who are starting to fall in love with cinema and want to get past the obvious picks. It recommends films from other countries, decades, styles and directors, explains why each film was picked, and lets the user decide how far outside their comfort zone to go.

Cinemapick is not a film diary or a social network. There is no feed, no likes and no follower count. It exists to help you choose the next film, then get out of the way.

> **Status:** in development, Phase 1 of 3 build phases (see [Roadmap](#roadmap)). The web interface is a clickable prototype on sample data. The product rules behind it already run for real in a framework free package with unit tests. No backend exists yet, so nothing is personalised.

## At a glance

- [Why it exists](#why-it-exists) and [Features](#features): what the product does and the idea behind it
- `packages/core`: the filter rules, comfort labels and the country rule, with their tests
- [ARCHITECTURE.md](./ARCHITECTURE.md): every decision, what it does here and why it beat the alternatives

## Screenshots

Running on sample data. Home, the Find my film wizard, Spin and the Watchlist with Lucky Drop.

|                                                                                                        |                                                                                             |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| ![Home with the Find my film entry point, Explore the world and Lucky Drop](docs/screenshots/home.png) | ![Find my film wizard, step 1 of 5, genre picker](docs/screenshots/wizard.png)              |
| ![Spin, country and decade reels with lock buttons](docs/screenshots/spin.png)                         | ![Watchlist with genre, country, decade and length filters](docs/screenshots/watchlist.png) |
| ![Your picks results](docs/screenshots/yourpicks.png) s                                                |

## Why it exists

Most recommendation systems optimise for engagement and keep users inside a bubble of popular, familiar content. Cinemapick tests the opposite idea: a recommender that is transparent, user controlled and measured on how much it widens taste, not on time spent in the app.

## Features

**Prototype** means the interface works on sample data. **Shipped** means it works end to end. **Planned** and **Later** mean no code yet.

| Feature                         | Why it matters                                                                                                                                                   | Status    |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Top 10 onboarding               | Solves cold start with a few intentional choices instead of dozens of ratings                                                                                    | Prototype |
| Find my film wizard             | Hard filters (genre, decade, country, director, actor) keep results exact. Keywords and similar films only change the ranking, so results never collapse to zero | Prototype |
| Explainable picks               | Every recommendation says why it was chosen, so the user can trust or correct it                                                                                 | Prototype |
| Comfort labels                  | Familiar, One step further, Leap. Makes "getting out of the bubble" a setting the user controls                                                                  | Prototype |
| Exact and close matches         | Close matches are labelled with the filter they break, so filters are never relaxed silently                                                                     | Prototype |
| Explore the world               | A strict country filter. Pick Brazil and every result is Brazilian. Taste only decides the order inside the country                                              | Prototype |
| Two stage feedback              | Before watching: want, not interested, seen. After: didn't like, liked, Absolute Cinema                                                                          | Prototype |
| Watchlist and Lucky Drop        | Filter by genre, country, decade and length, then let chance pick from what is left                                                                              | Prototype |
| Spin                            | Two reels, country and decade, that only land on pairs that exist. Lock one reel and spin the other                                                              | Prototype |
| Your bubble and blind spots     | Shows users their own viewing patterns so they can choose to break them                                                                                          | Prototype |
| Top films and banners           | Five top films with a tile that opens positions six to ten, and a banner from a curated library instead of uploads                                               | Prototype |
| Responsive, installable web app | Bottom bar on phones, side bar on laptops. Add to home screen as a PWA from the same codebase                                                                    | Prototype |
| Recommendation engine           | Ranking, diversity and filter logic behind every screen above                                                                                                    | Planned   |
| Authentication                  | Google and email magic link, no passwords                                                                                                                        | Planned   |
| Pick for us                     | Temporary shared sessions for couples and friends. Blends tastes so nobody gets a film they would hate, with no permanent social graph                           | Planned   |
| Private film clubs              | Small invite only clubs with suggestions, polls, a season cycle and a spoiler safe forum. No chat, no private messages                                           | Later     |
| Public clubs                    | Discoverable clubs, only after report, block and rate limits exist                                                                                               | Later     |
| Native mobile app               | Expo and React Native, reusing the shared contracts and core rules                                                                                               | Later     |
| Letterboxd CSV import           | Users bring their own exported history, because the official API is not available for this use case                                                              | Later     |

## Product principles

1. **Calm by design.** No feed, likes, streaks, daily nudges or popularity rankings. Notifications are limited to a few club events and every one can be switched off.
2. **Filters are a promise.** A hard filter is never loosened without saying so, and the country filter is never loosened at all.
3. **Explain or do not show.** Explanations start as templates filled from the real ranking signals, so they cannot invent a reason. An LLM is added only where it clearly improves the text.
4. **Less data, less risk.** Curated banners instead of image uploads, temporary sessions instead of friendships, and full export and delete of user data.

## Film clubs: community without social media

Clubs are where Cinemapick becomes shared, without turning into another feed. A club is a small group that watches together in seasons:

1. **Suggest.** Members propose films with a short pitch. Admins curate the shortlist, helped by a ranking tray that uses the group's taste data. Members never see an algorithm.
2. **Vote.** A poll picks the film.
3. **Watch.** The club gets a watch window.
4. **Discuss.** A forum scoped to the club, with a thread before watching and a spoiler safe thread after. The after thread opens only for members who marked the film as seen.
5. **Look back.** Season stats show what the club explored, only above a minimum member count and with opt in.

What makes it different from social media is what it leaves out. There is no chat, no direct messages, no likes, no followers and no public profile to perform for. Notifications cover only a new forum message, a chosen film and a poll opening, and each can be switched off.

Private invite only clubs come first. Public clubs ship only together with moderation tools (report, hide, ban, rate limits, no links or images at first). Those tools are needed for App Store review and the Australian Online Safety Act anyway.

Features deliberately not built, and why, are listed in [ARCHITECTURE.md](./ARCHITECTURE.md#deliberately-not-built).

## Roadmap

Phases end when their gate is met, not on a fixed date. Each gate is something that can be demonstrated, not a feeling of being done.

| Phase                                | What ships                                                                                                                  | Gate                                                                               |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **1. Understand and ship** (current) | Prototype reviewed file by file, CI with GitHub Actions, NestJS health endpoint, first security pass                        | Web app and API are both live                                                      |
| **2. Real data and back end**        | TMDB catalogue ingestion with pg-boss and Prisma, Google and magic link login, integration tests on a real Postgres, Docker | A killed worker resumes with no duplicate records, and login works in production   |
| **3. The recommender**               | Embeddings in pgvector (search under 300 ms warm), engine v1 built test first, Pick for us, Redis cache, OpenTelemetry      | A published case study explaining how the algorithm works and where it falls short |

Every phase ends with a security pass against the OWASP Top 10. From Phase 2, the app is also tested with Burp Suite.

## Stack

| Layer                   | Choice                                                                                              |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| Web                     | Next.js 16 (App Router), React 19, TypeScript 6, Tailwind CSS 4, self hosted Inter and Montserrat   |
| API                     | NestJS on the Fastify adapter, TypeScript (planned)                                                 |
| API style               | REST with an OpenAPI spec generated from the shared schemas                                         |
| Shared contracts        | Zod schemas in a shared package, already imported by the web app                                    |
| Database                | PostgreSQL with pgvector (Neon), Prisma for migrations                                              |
| Jobs                    | pg-boss (queues inside Postgres)                                                                    |
| Cache and rate limiting | Redis (Upstash)                                                                                     |
| Auth                    | Google and email magic link via an open source auth library                                         |
| AI                      | Embeddings for semantic search, LLM with tool calling for natural language queries and explanations |
| Testing                 | Vitest (core rules tested today), integration tests against a real Postgres, Playwright E2E         |
| Observability           | OpenTelemetry traces, structured logs, LLM cost and latency metrics                                 |
| Security                | OWASP Top 10 pass every phase, Burp Suite from Phase 2                                              |
| Monorepo                | pnpm workspaces and Turborepo                                                                       |
| Delivery                | Docker, GitHub Actions, infrastructure as code                                                      |

Production runs entirely on free tiers so the project stays online for months at no cost. AWS is practised separately in one lab with the same Docker image, documented and then torn down. See [ARCHITECTURE.md](./ARCHITECTURE.md) for why each choice was made.

## Repository layout

```
apps/web          Next.js application, installable as a PWA
packages/shared   Zod schemas and types shared by web and API
packages/core     Framework free product rules shared by web and a future mobile app
```

A lint rule rejects React, Next.js, React Native, Expo and browser globals inside `packages/core`, so the rules stay portable to a mobile app. `apps/api` arrives in Phase 1 and `apps/mobile` comes after the web app is validated.

## Running locally

Requires Node 22 or newer and pnpm 10.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. Every screen runs on sample data, and screens that show invented numbers say so.

Quality checks:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Data

Film metadata will come from the TMDB API. Offline evaluation will use the MovieLens dataset from GroupLens. MovieLens files are never committed because their licence forbids redistribution. A script will download them.

This product uses the TMDB API but is not endorsed or certified by TMDB.

## What this project demonstrates

1. Designing a recommendation engine with measurable tradeoffs between relevance and diversity.
2. Applied AI under real constraints: retrieval, tool calling, evals in CI, cost control and graceful fallback.
3. Backend reliability: idempotent background jobs, retries, rate limited external APIs and caching.
4. Selective use of hexagonal architecture inside a modular monolith, with boundaries enforced by lint rather than discipline.
5. Observability and security treated as recurring work, not a final step.
6. Product judgement: features deliberately not built, documented as decisions.
7. An accessible, mobile first interface built on server components, with state kept in the URL so results are shareable.

## How I used AI

AI is a tool on this project, not the author. The rule is simple: nothing is merged that I cannot explain line by line.

| Area                          | Who writes                                                   | Why                                                                |
| ----------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------ |
| UI, styling, config           | AI drafts, I review                                          | Front end is where I already have years of professional experience |
| First endpoint of each module | I write it by hand                                           | I learn the pattern once before delegating it                      |
| Remaining CRUD                | Claude Code from my written design note, I review every diff | Speed, with ownership                                              |
| SQL, pgvector, ranking logic  | I write, AI reviews                                          | These are the parts I am here to learn                             |
| Tests                         | I define the cases, AI implements                            | I own the behaviour                                                |

Every feature starts with a design note in ARCHITECTURE.md covering what it does, the data, the edge cases and how it will be tested. Once a week I rewrite one important piece from scratch without AI. This section will grow with concrete cases of where AI was wrong and how I caught it.
