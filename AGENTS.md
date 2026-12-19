# saiful-portfolio

Personal portfolio site. TanStack Start (SSR) on Cloudflare Workers, React 19, Tailwind v4, Paraglide i18n (`en`, `ar`). Package manager is **pnpm** only (`pnpm-lock.yaml`, `pnpm-workspace.yaml`).

## Commands

```bash
pnpm dev          # vite dev on :3000; regenerates paraglide/ and routeTree.gen.ts
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint (currently 2 warnings, 0 errors)
pnpm check        # prettier --check on src/**/*.{ts,tsx}
pnpm format       # prettier --write + eslint --fix
pnpm build        # vite build -> .cloudflare/output (verify routing/plugin changes)
pnpm storybook:dev # :6006, framework @storybook/tanstack-react
pnpm deploy:prod  # CLOUDFLARE_ENV=production + build + cf deploy
pnpm db:generate  # drizzle-kit generate -> migrations/*.sql
pnpm db:migrate:local  # apply migrations to .wrangler/v3
pnpm db:migrate:prod   # apply migrations to the production D1
pnpm db:seed:local     # clear + seed the local D1
pnpm db:studio:local   # Drizzle Studio for the local D1 (port 4983)
pnpm db:studio:prod    # Drizzle Studio for production D1 (port 4984)
pnpm test         # vitest (jsdom unit tests + storybook browser tests)
```

Verify with `pnpm typecheck && pnpm lint && pnpm check` before claiming work is done; add `pnpm build` when you touched routing, `vite.config.ts`, or `plugins/`.

`pnpm generate-routes` is just an alias for `vite build` — there is no separate route-generation step to run.

## Testing

- Unit tests live next to the code as `src/**/*.test.ts`; they run in the `jsdom` Vitest project (config in `vitest.config.ts`).
- `test/setup.ts` loads `@testing-library/jest-dom`; `test/cloudflare-workers.ts` stands in for `cloudflare:workers` in tests.
- The `storybook` Vitest project adds a browser smoke test from `src/components/ui/button.stories.tsx`.
- `pnpm test` needs Playwright browsers: `pnpm exec playwright install chromium`.
- Focused run: `pnpm exec vitest run <path>`.

## Gotchas

- Import aliases are `#/*` → `src/*` and `#paraglide/*` → generated i18n. There is **no `@/` alias**, despite what shadcn docs show; `components.json` uses `#/` everywhere.
- Generated, never edit: `src/routeTree.gen.ts`, `paraglide/`, `worker-configuration.d.ts` (`pnpm cf-typegen`), `.cloudflare/`.
- Pre-commit runs husky + lint-staged: prettier, then `eslint --max-warnings 0` on staged `src/**/*.{ts,tsx}`. `src/components/ui/marquee.tsx:61` and `src/components/ui/text-animate.tsx:408` already emit `no-array-index-key` warnings, so any edit to those two files blocks the commit until you fix or scope-disable them.
- Commit with `pnpm commit`; `.husky/commit-msg` enforces commitlint conventional commits.
- `VITE_SITE_URL` is required (`src/lib/env.ts` validates it as a URL). Copy `.env.example`; `SKIP_ENV_VALIDATION=true` bypasses checks.
- Tailwind is v4: no `tailwind.config.*`. Design tokens live in `@theme` / `:root` in `src/styles.css`. `.prettierrc` points `tailwindStylesheet` at `packages/ui/src/styles/globals.css`, which does not exist here, so Prettier's class sorting is not authoritative — don't churn class order for it.
- `wrangler.jsonc` is the deploy truth (`main: src/server.ts`, vars per `env.production`). `cloudflare.config.ts` is a typed duplicate of the same worker — update both when changing name, entrypoint, or compatibility settings.

## Architecture

- Requests: `src/server.ts` wraps the TanStack Start handler in `paraglideMiddleware`, so locale is resolved before routing. `src/router.tsx` rewrites URLs through `localizeUrl`/`deLocalizeUrl`.
- Routes are file-based in `src/routes`; public pages sit under `src/routes/_publicLayout/` and inherit nav, footer, scroll progress and page transition from the layout. Adding a page means adding one file.
- SEO/metadata: `plugins/metadata-plugin.ts` scans Vite's `public/` directory and exposes `virtual:metadata` (icons, manifest, OG/Twitter images, with dimensions). **Drop assets into `public/` with conventional names** rather than hand-writing tags; extend `plugins/metadata.d.ts` if you add a field. Routes call `pageMetadata({ ... })` or `globalMetadata()` from `#/lib/build-metadata`.
- i18n: every visible string is a key in both `messages/en.json` and `messages/ar.json` and is read via `msg.key()` from `#/paraglide/messages` — never hardcode copy. RTL comes from `currentDir()` / `isRtl()` in `#/lib/i18n`.
- Component folders: `ui/` (shadcn + magicui primitives), `fx/`, `motion/`, `graphics/`, `sections/`, `shared/`, `providers/`.
- Database: Cloudflare D1 binding `DB`. Drizzle schema lives in `src/db/schemas` (tables, enums, Zod schemas); the client is `createDrizzleClient(env.DB)` from `src/db/clients/drizzle-client.ts`. `pnpm db:generate` writes SQL into `migrations/`; apply it with the `db:migrate:*` scripts (Wrangler, `d1_migrations`). Local state is `.wrangler/v3` (matches `vite.config.ts` and the seed scripts). Seed data is in `src/db/seed`; `prod-seed` only ensures roles/permissions and never clears users.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:

- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
- `.graphifyignore` excludes `.cloudflare/`, `.opencode/`, and `worker-configuration.d.ts` to keep generated bundles and vendored skill docs out of the graph.
