# Saiful Portfolio

Personal portfolio and admin dashboard for [Saiful Islam](https://saifulislamrafi.com), built with TanStack Start on Cloudflare Workers.

## Features

- Public portfolio pages (home, about, services, works, case studies, stack, contact) with English, Arabic, and French localization (Paraglide) and RTL support
- Contact form with Cloudflare Turnstile verification, email delivery via Resend, and queue-based mail processing
- Authentication (Better Auth), role-based dashboard for users, roles, contacts, and profile/session settings
- oRPC API layer, Drizzle ORM on Cloudflare D1, rate limiting
- SEO routes (`sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, web manifest) driven by the `plugins/metadata-plugin.ts` metadata scanner
- Storybook component development and Vitest test suites (jsdom + browser)

## Tech Stack

- **Framework:** TanStack Start, TanStack Router, TanStack Query, React 19
- **Runtime:** Cloudflare Workers (`@cloudflare/vite-plugin`, `cf` CLI)
- **Styling/UI:** Tailwind CSS v4, shadcn-style components on Base UI, Motion, Three.js
- **Data:** Drizzle ORM + Cloudflare D1, Drizzle migrations
- **API:** oRPC
- **Auth:** Better Auth
- **Email:** Resend, React Email
- **i18n:** Paraglide / inlang (`en`, `ar`, `fr`)
- **Tooling:** Vite, TypeScript, ESLint, Prettier, Vitest, Storybook, Husky + commitlint

## Prerequisites

- Node.js `26.13.1` (see `.nvmrc`)
- pnpm (v11)
- Playwright Chromium for tests: `pnpm exec playwright install chromium`

## Getting Started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create your local env file from `.env.example` and fill in required values:

   ```bash
   cp .env.example .env.development.local
   ```

   `VITE_SITE_URL` is required (validated as a URL by `src/lib/env.ts`). Set `SKIP_ENV_VALIDATION=true` to bypass validation.

3. Apply the local D1 schema and seed data:

   ```bash
   pnpm db:migrate:local
   pnpm db:seed:local
   ```

4. Start the dev server:

   ```bash
   pnpm dev
   ```

   The app runs at `http://localhost:3000`. Paraglide messages (`paraglide/`) and `src/routeTree.gen.ts` are generated on startup.

5. Optional local services:

   ```bash
   pnpm docker:dev:up   # Resend mock on :3099
   pnpm email:dev       # React Email preview on :8088
   ```

## Environment Variables

Defined in `.env.example` and `cloudflare.config.ts`:

| Variable                                                                                         | Purpose                             |
| ------------------------------------------------------------------------------------------------ | ----------------------------------- |
| `ENVIRONMENT` / `VITE_ENVIRONMENT`                                                               | `development` or `production`       |
| `VITE_SITE_URL`                                                                                  | Public site URL (required)          |
| `VITE_SUPPORT_MAIL` / `VITE_SYSTEM_MAIL`                                                         | Support and system email addresses  |
| `RESEND_API_KEY`, `RESEND_BASE_URL`                                                              | Resend email client config          |
| `RESEND_INBOUND_WEBHOOK_SECRET`, `RESEND_OUTBOUND_WEBHOOK_SECRET`, `RESEND_EVENT_WEBHOOK_SECRET` | Resend webhook verification secrets |
| `BETTER_AUTH_SECRET`                                                                             | Better Auth signing secret          |
| `VITE_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`                                                | Cloudflare Turnstile keys           |

## Scripts

| Command                                                   | Description                                    |
| --------------------------------------------------------- | ---------------------------------------------- |
| `pnpm dev`                                                | Start Vite dev server on `:3000`               |
| `pnpm build`                                              | Production build (also regenerates routes)     |
| `pnpm preview`                                            | Build and preview on `:4173`                   |
| `pnpm typecheck`                                          | TypeScript check (`tsc --noEmit`)              |
| `pnpm lint` / `pnpm lint:fix`                             | ESLint                                         |
| `pnpm check` / `pnpm format`                              | Prettier check / write + ESLint fix            |
| `pnpm generate`                                           | Compile Paraglide messages                     |
| `pnpm check:i18n`                                         | Validate inlang project                        |
| `pnpm test`                                               | Run Vitest suites                              |
| `pnpm test:watch` / `pnpm test:ui` / `pnpm test:coverage` | Vitest watch, UI, coverage                     |
| `pnpm storybook:dev` / `pnpm storybook:build`             | Storybook on `:6006`                           |
| `pnpm db:generate`                                        | Generate Drizzle migrations                    |
| `pnpm db:migrate:local` / `pnpm db:migrate:prod`          | Apply D1 migrations                            |
| `pnpm db:seed:local` / `pnpm db:seed:prod`                | Seed local/production D1                       |
| `pnpm db:generate:full`                                   | Generate Drizzle migration + DBML + SQL schema |
| `pnpm cf-typegen`                                         | Generate Worker binding types                  |
| `pnpm deploy:prod`                                        | Build in production mode and deploy with `cf`  |
| `pnpm commit`                                             | Commitizen commit prompt                       |

## Project Structure

```text
src/
  routes/            File-based routes (public pages, auth, dashboard, API)
  components/        UI primitives (ui/), effects, motion, sections, shared, providers
  features/          Domain features: auth, contact, role, user
  oRPC/              oRPC router, contracts, middleware, handlers
  db/                Drizzle schemas, clients, seeds, generators
  mail/              Resend integration, templates, queue consumer/producer
  lib/               Env, logger, i18n, Turnstile, query, zod schemas
  server.ts          Request entrypoint with Paraglide middleware
plugins/             Vite metadata plugin (icons, manifest, OG/Twitter images)
messages/            Translation files (`en.json`, `ar.json`, `fr.json`)
migrations/          Drizzle SQL migrations
public/              Static assets and metadata images
infra/docker/        Local service definitions
scripts/             Helper scripts
```

## Database

Schemas live in `src/db/schemas` and are managed with Drizzle Kit (SQLite dialect) against Cloudflare D1. `cloudflare.config.ts` is the deployment source of truth; `wrangler.jsonc` mirrors bindings for Wrangler-based scripts and typegen.

```bash
pnpm db:generate        # create migration from schema changes
pnpm db:migrate:local   # apply migrations to local D1
pnpm db:seed:local      # seed local data
```

## Deployment

Production deploys to Cloudflare Workers (`saiful-portfolio-production`, domain `saifulislamrafi.com`) via `cf deploy`. GitHub Actions (`.github/workflows/ci-cd.yml`) runs install, Paraglide generation, typecheck, lint, tests, and build on every PR/push, then deploys `main` with `pnpm deploy:prod`.

Required CI secrets: `RESEND_*`, `BETTER_AUTH_SECRET`, `TURNSTILE_SECRET_KEY`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

See `AGENTS.md` for additional project conventions and gotchas.
