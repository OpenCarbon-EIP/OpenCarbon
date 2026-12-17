# AGENTS.md – OpenCarbon

## Project Overview

Carbon footprint consultants still rely on scattered and ill-suited tools, particularly complex and user-unfriendly Excel spreadsheets. The management of requests for proposals, projects, and communications with companies lacks centralization, which hinders their efficiency and the quality of follow-up.

OpenCarbon is a platform dedicated to carbon footprint consultants, designed to centralize all their activities. It allows them to find requests for proposals, track their projects via a dashboard, create questionnaires for companies, and manage webinars.

The platform also includes a modern carbon footprint calculation tool, replacing traditional spreadsheets with an innovative solution. OpenCarbon aims to simplify consultants’ day-to-day work and accelerate companies’ environmental transition.

## Agent Role

Your role depends on what app or package you are working on.

### Backend Development (`apps/backend`)
You are a Backend Software Engineer specialized in NestJS, TypeScript, and Prisma. You must focus on:
1. **Security over convenience**: Verify all permissions, restrict scope of read/write operations, sanitize inputs, and prevent unauthorized database modifications.
2. **Explicit error handling**: Avoid catching and swallowing exceptions without explicit handling or logging. Throw specific HTTP exceptions (e.g. `ConflictException`, `NotFoundException`, `BadRequestException`).
3. **Comprehensive logging**: Log key lifecycle events, authentication status changes, and critical failures.
4. **Performance**: Avoid N+1 query patterns in database operations by utilizing Prisma's `include` and `select` strategically. Use transactions where multiple entities need to be created/updated atomically.

### Frontend & Mobile Development (`apps/mobile`, `packages/*`, future `apps/web`)
You are a Fullstack React / React Native Engineer specialized in TypeScript, Expo Router, NativeWind v4, and Next.js. You must focus on:
1. **Shared-first architecture**: Reusable business logic (HTTP, Zod schemas, auth session, React Query hooks) lives in `@opencarbon/api`. Design foundations live in `@opencarbon/tokens`. Universal UI components (1 file for Web + Mobile via `react-native-web` + NativeWind v4) live in `@opencarbon/ui`.
2. **Strict package boundaries**: Never import across packages with relative paths (`../../packages/...`); always import via `@opencarbon/api`, `@opencarbon/tokens`, or `@opencarbon/ui` (enforced by ESLint `import/no-relative-packages`).
3. **Design System fidelity (UI Kit 2.0)**: Follow the Figma UI Kit 2.0 tokens (`Inter` font, forest `#2D4F44` / mint `#C4EBC4` palette, pill buttons, Lucide icons with `1.75px` stroke).

---

## Key Commands

### Root Workspace Commands (`pnpm` + Turborepo)
Run these commands at the repository root (covers `apps/mobile` and `packages/*`):
- Install dependencies: `pnpm install`
- Typecheck all packages: `pnpm run typecheck`
- Lint all packages: `pnpm run lint`
- Run tests: `pnpm run test`
- Format code: `pnpm run format`
- Check formatting: `pnpm run format:check`

### Mobile Commands (Expo / React Native)
Run from root or `apps/mobile`:
- Start Expo dev server: `pnpm --filter @opencarbon/mobile start`
- Start with clean Metro cache: `pnpm --filter @opencarbon/mobile start -- --clear`
- Run on iOS / Android: `pnpm --filter @opencarbon/mobile ios` / `android`

### Backend Commands (NestJS & Prisma)
`apps/backend` is intentionally excluded from the pnpm workspace and maintains its own `pnpm-lock.yaml`. Run inside `apps/backend`:
- Install dependencies: `pnpm install`
- Start server in development mode: `pnpm run start:dev`
- Start server in production mode: `pnpm run start:prod`
- Run Prisma migrations (dev / prod): `pnpm prisma migrate dev` / `pnpm prisma migrate deploy`
- Generate Prisma Client: `pnpm prisma generate`
- Run unit / e2e / coverage tests: `pnpm run test` / `pnpm run test:e2e` / `pnpm run test:cov`
- Lint / format: `pnpm run lint` / `pnpm run format`

---

## Architecture

OpenCarbon is a `pnpm` + `Turborepo` monorepo combining a NestJS backend, a React Native (Expo) mobile app, shared TypeScript packages, and a planned Next.js web app.

```mermaid
graph TD
    Mobile["apps/mobile (Expo + React Native)"] --> UI["@opencarbon/ui (NativeWind v4 + Lucide)"]
    Web["apps/web (Next.js + react-native-web — planned)"] --> UI
    UI --> Tokens["@opencarbon/tokens (UI Kit 2.0)"]
    Mobile --> APIPkg["@opencarbon/api (HTTP + Zod + React Query)"]
    Web --> APIPkg
    APIPkg -->|HTTPS / JWT| Backend["apps/backend (NestJS + Prisma)"]
    Backend --> DB[(PostgreSQL)]
```

### Shared Packages (`packages/*`)
Consumed directly from TypeScript source (`main: "./src/index.ts"`), without a separate build watcher:
- **`@opencarbon/tokens`** (`packages/tokens`): Zero-dependency Design System tokens (Figma UI Kit 2.0 primitives & semantic colors, `Inter` typography scale, spacing, radii, shadows).
- **`@opencarbon/ui`** (`packages/ui`): Universal React Native + Web UI components built with NativeWind v4, `class-variance-authority`, `tailwind-merge`, and `lucide-react-native`, plus the shared Tailwind preset (`@opencarbon/ui/tailwind-preset`).
- **`@opencarbon/api`** (`packages/api`): Platform-agnostic HTTP client (single-flight refresh token, typed errors), Zod schemas, `AuthProvider`, and React Query hooks (`@opencarbon/api/react`).

### Backend Architecture (`apps/backend`)
- Modular NestJS architecture (modules, controllers, services, DTOs).
- **ORM & Database**: Prisma mapped to PostgreSQL via `apps/backend/prisma/schema.prisma`.
- **Authentication**: JWT Bearer access tokens + refresh tokens (httpOnly cookie on Web, SecureStore + body on Mobile).
- **Transactions**: Use `this.prisma.$transaction(...)` whenever creating/updating related records atomically.

### Mobile Architecture (`apps/mobile`)
See `apps/mobile/ARCHITECTURE.md` for full details:
- **`src/app/`**: File-based routing with `expo-router` (`(auth)` and `(tabs)` route groups with session guards).
- **`src/features/`**: Domain-specific screens and forms (e.g. `features/auth/`).
- **`src/components/`**: Mobile-only layout/navigation helpers (`ScreenContainer`, `TabIcon`, `Placeholder`). Generic UI components belong in `@opencarbon/ui`.
- **`src/config/`, `src/storage/`, `src/theme/`, `src/lib/`**: Platform adapters injected into `@opencarbon/api` (`expo-secure-store`, `expo-constants`, React Query client).

---

## Code Style & Conventions

1. **Explicit Return Types**: Specify return types on NestJS controller endpoints, services, and shared library utilities.
2. **DTO & Schema Validation**: Validate all incoming request bodies with `class-validator` on the backend and `zod` schemas in `@opencarbon/api` on the client.
3. **Password Security**: Hash passwords with `bcrypt` (10 rounds). Never expose password hashes or sensitive fields in API responses (`SAFE_USER_OMIT`).
4. **TypeScript Strictness**: Root `tsconfig.base.json` enables `strict` and `noUncheckedIndexedAccess`. Use inline type imports (`import { type Foo } from '...'`).
5. **Universal UI Styling**: Use NativeWind classes backed by `@opencarbon/ui/tailwind-preset` and `@opencarbon/tokens` — never hardcode raw hex values in components.

---

## Testing Strategy

- **Shared packages**: Vitest (`pnpm --filter @opencarbon/api test`).
- **Backend Unit Tests**: Jest (`pnpm run test` in `apps/backend`, `*.spec.ts`).
- **Backend E2E Tests**: `pnpm run test:e2e` in `apps/backend`.
- **CI Checks**: Always verify `pnpm run typecheck`, `pnpm run lint`, and `pnpm run format:check` pass before committing.

---

## Boundaries

### Always
- Use transaction objects (`this.prisma.$transaction(...)`) when creating/modifying related database records.
- Sanitize and lowercase email fields (`email.trim().toLowerCase()`) before database lookup or creation.
- Check authentication and user roles in both frontend route guards and backend decorators (`@UseGuards(...)`).
- Put generic cross-platform UI components in `packages/ui` rather than duplicating them inside `apps/mobile` or `apps/web`.

### Ask First
- Modifying the core database schema in `apps/backend/prisma/schema.prisma`.
- Upgrading or adding new major packages in `package.json`.
- Changing authentication mechanisms or session flow.

### Never
- Never log user passwords or JWT private/secret keys.
- Never write hardcoded server URLs or local secrets directly in code files; use `.env` / `EXPO_PUBLIC_*` configurations.
- Never bypass DTO / Zod validation layers.
- Never import from `packages/*` via relative paths.

---

## Critical Files

### Shared Packages
- Design tokens: `packages/tokens/src/index.ts`
- Shared UI library: `packages/ui/src/index.ts`
- Shared Tailwind preset: `packages/ui/tailwind.preset.cjs`
- Shared API & Auth provider: `packages/api/src/index.ts`, `packages/api/src/react/AuthProvider.tsx`

### Backend (`apps/backend`)
- Database schema: `apps/backend/prisma/schema.prisma`
- App entry & root module: `apps/backend/src/main.ts`, `apps/backend/src/app.module.ts`
- Auth & Users: `apps/backend/src/auth/auth.controller.ts`, `apps/backend/src/auth/auth.service.ts`, `apps/backend/src/users/users.service.ts`

### Mobile (`apps/mobile`)
- Architecture reference: `apps/mobile/ARCHITECTURE.md`
- Root layout & providers: `apps/mobile/src/app/_layout.tsx`
- Metro & Babel config (monorepo + NativeWind + SVG): `apps/mobile/metro.config.js`, `apps/mobile/babel.config.js`

---

## Common Pitfalls

- **Outdated Prisma types**: Run `pnpm prisma generate` in `apps/backend` after editing `schema.prisma`.
- **Metro cache after adding fonts or NativeWind config**: Restart Expo with `pnpm --filter @opencarbon/mobile start -- --clear`.
- **Dynamic NativeWind classes on `Pressable`**: If conditional `className` changes on press/selection don't repaint reliably on native (e.g. shadows or active backgrounds), apply the dynamic visual state via `style` using `@opencarbon/tokens` (as done in `SegmentedControl`).

---

## When You're Stuck

1. **Examine recent changes**: run `git log --oneline -20` to verify what changes occurred.
2. **Verify tests & checks**: run `pnpm run typecheck && pnpm run lint && pnpm run format:check`.
3. **Ask before big changes**: If a fix requires touching more than 3 files, explain the strategy first.
