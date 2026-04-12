# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

- **Next.js** (App Router) + **Payload CMS 3.x** — unified instance (frontend and admin in one Next.js app)
- **PostgreSQL** via `@payloadcms/db-postgres`
- **TailwindCSS** + **shadcn/ui** (Radix primitives)
- **TypeScript** throughout

## Commands

```bash
pnpm dev                    # Start dev server
pnpm build                  # Production build
pnpm start                  # Serve production build
pnpm lint                   # ESLint
pnpm generate:types         # Regenerate payload-types.ts after schema changes
pnpm generate:importmap     # Regenerate admin import map after adding components
pnpm test:int               # Vitest integration tests
pnpm test:e2e               # Playwright e2e tests
pnpm payload migrate:create # Create a new DB migration
pnpm payload migrate        # Run pending DB migrations (before pnpm start in prod)
```

TypeScript check: `tsc --noEmit`

## Project Structure

```
src/
├── app/
│   ├── (frontend)/      # Public-facing Next.js routes
│   └── (payload)/       # Payload admin panel routes
├── collections/         # Payload collection configs
├── globals/             # Header, Footer globals
├── blocks/              # Layout-builder blocks
├── fields/              # Reusable field definitions
├── hooks/               # Payload lifecycle hooks
├── access/              # Access control functions
├── components/          # Shared React components
├── plugins/             # Payload plugin setup
├── endpoints/           # Custom Payload REST endpoints
├── utilities/           # Shared utility functions
└── payload.config.ts    # Root Payload config
```

## Architecture

Same unified Payload + Next.js architecture as client projects. Frontend fetches data via Payload Local API directly (no HTTP roundtrip). Admin panel at `/admin`.

**Enforced patterns:**
- Run `generate:types` then `generate:importmap` after schema changes.
- Pass `req` to all nested Payload operations inside hooks.
- Set `overrideAccess: false` when passing `user` to Local API.
- Use `context` flags to prevent infinite hook loops.

## Environment

Requires `DATABASE_URL` (Postgres) and `PAYLOAD_SECRET` in `.env`.

## Reference Docs

- [`docs/notebook-post-patterns.md`](docs/notebook-post-patterns.md) — Patterns for the Posts collection: fields, taxonomy, self-healing slugs, and author profile separation. Reference when working on the Posts collection or blog features.
- [`docs/brand-identity.md`](docs/brand-identity.md) — **WIP** visual identity: color palette, typography, layout, photography style, decorative motifs, brand voice, team, and capabilities. Brand is not finalized — use as directional reference, not as final spec.
- [`docs/css-patterns.md`](docs/css-patterns.md) — CSS patterns: content grid (full-bleed/breakout layouts), subgrid card alignment, @layer cascade control, pseudo-private custom properties, @property typed tokens, scroll-driven animations, and container queries. Reference when writing any CSS or layout code.
