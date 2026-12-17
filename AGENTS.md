<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Overview
- **Framework**: Next.js 16 (App Router) with React 19 & TypeScript (strict mode).
- **Database**: PostgreSQL with Prisma ORM v7 (`@prisma/adapter-pg` + `pg`).
- **i18n**: `next-intl` with `[locale]` dynamic routing segment.
- **Package Manager**: Yarn (do not use `npm` or `pnpm` commands; do not generate `package-lock.json` or `pnpm-lock.yaml`).
- **Directory Structure**:
  - `app/[locale]/`: Localized pages, layouts, and route handlers.
  - `components/`: Reusable UI components (mark `'use client'` only when needed).
  - `lib/`: Shared utilities, Prisma singleton (`lib/prisma.ts`), and server helpers.
  - `locales/`: `next-intl` configuration (`routing.ts`, `request.ts`, `navigation.ts`).
  - `locales/messages/`: Translation JSON files (e.g., `en.json`, `zh.json`).
  - `prisma/`: Schema (`schema.prisma`), migrations, and seed scripts.
  - `prisma.config.ts`: Prisma v7 configuration file (datasource URL, migrations path, seed command).

# Commands
- **Dev server**: `yarn dev`
- **Type check**: `yarn tsc --noEmit`
- **Build check**: `yarn build`
- **Prisma Generate**: `yarn prisma generate` (run after modifying `prisma/schema.prisma`)
- **Prisma Migrate (dev)**: `yarn prisma migrate dev --name <migration_name>`

# Next.js 16 & React Conventions
- **Async Request APIs**: `params`, `searchParams`, `cookies()`, `headers()`, and `draftMode()` are asynchronous. Always `await` them (e.g., `const { locale } = await params;`).
- **Server-First**: Default to Server Components and Server Actions for data fetching and mutations. Add `'use client'` only for browser APIs, event listeners, or React state/effects.
- **Caching**: Remember fetch requests and GET Route Handlers are uncached by default unless explicitly opted in.

# Internationalization (`next-intl`) Rules
- **Navigation**: Import `Link`, `redirect`, `useRouter`, and `usePathname` from `@/i18n/navigation` instead of `next/link` or `next/navigation`.
- **Translations**:
  - Use `getTranslations` in Server Components / Server Actions and `useTranslations` in Client Components.
  - Never hardcode user-facing strings in JSX; add keys to all files in `messages/*.json` simultaneously.
  - Call `setRequestLocale(locale)` in localized layouts/pages if static rendering is used.

# Database (`Prisma 7` + `@prisma/adapter-pg`) Rules
- **Singleton & Adapter**: Always import the shared `prisma` client from `@/lib/prisma`. Never instantiate `new PrismaClient()` directly elsewhere—Prisma 7 requires passing the `PrismaPg` adapter instance configured in `lib/prisma.ts`.
- **Configuration**: Database connection URLs for CLI/migrations are managed via `prisma.config.ts` (not `url = env("DATABASE_URL")` inside `schema.prisma`).
- **Generated Client**: Import `PrismaClient` and generated types from the custom `output` path specified in `prisma/schema.prisma` (e.g., `@/prisma/generated/client`), not `@prisma/client`, if configured that way.
- **Query Safety**:
  - Validate all inputs (e.g., with Zod) in Server Actions and Route Handlers before querying Prisma.
  - Select only required fields (`select` or scoped `include`) to avoid over-fetching sensitive columns.

# Boundaries & Safety
- Never read, modify, or commit `.env` files or database credentials.
- **Ask before**:
  - Running destructive Prisma commands (`yarn prisma migrate reset`, `yarn prisma db push --force-reset`).
  - Deleting existing migration files in `prisma/migrations/`.
  - Installing new packages with `yarn add`.
- Before finishing any task, ensure `yarn tsc --noEmit` pass with zero errors.
