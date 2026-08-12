# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev                      # Start dev server (Turbopack)
npm run build                    # Production build (standalone output)
npm run lint                     # ESLint
npm run prettier                 # Format entire codebase
npm run test                     # Run Jest tests
npm run test:coverage            # Run tests with coverage
npm run storybook                # Component dev server at localhost:6006
npm run get-translations         # Fetch translations from Tolgee service
npm run generate:api-schema      # Regenerate TypeScript types from remote backend OpenAPI schema
npm run generate:api-schema-local # Regenerate types from local backend
```

## Architecture Overview

**Next.js 15 App Router** with TypeScript strict mode. Path alias `@/` maps to `src/`.

### Route Groups

- `src/app/(auth)/` — Login/signup pages (unauthenticated)
- `src/app/(dashboard)/` — Protected main app (Sidebar + Navbar layout)
- `src/app/onboarding/` — Post-signup onboarding flow
- `src/app/(test)/` — Development/testing pages
- `src/app/api/auth/[...nextauth]/` — NextAuth API route

### Authentication

NextAuth v4 with JWT sessions (30-day max age). Credentials provider posts to `${BACKEND_URL}auth/login`. Session payload includes user data + `accessToken` + `refreshToken`. Route protection is via `src/middleware.ts` (NextAuth matcher), not component-level guards.

Redirect logic: authenticated users without `role` → `/onboarding/welcome`; with `role` → `/dashboard`.

### API Layer

Typed API client using `openapi-fetch` + `openapi-react-query`. Types are auto-generated from the OpenAPI schema.

```tsx
import { $api } from '@/api/client';

const { data, isLoading } = $api.useQuery('get', '/api/endpoint');
const mutation = $api.useMutation('post', '/api/endpoint');
```

After backend schema changes, run `npm run generate:api-schema` to regenerate `src/api/schemas/patch-backend.d.ts`.

### State Management

TanStack React Query v5 (60s stale time, no refetch on window focus). Query client is a browser singleton; server creates a new instance per request. Providers are in `src/components/Providers/`.

### Internationalization

`next-intl` with Tolgee backend. Supported locales: `en` (dev default), `de` (prod default). Locale stored in `patch_app_locale` cookie. Translation files at `src/i18n/content/{en,de}.json` (and `errors.{en,de}.json`).

```tsx
import { useTranslations } from 'next-intl';

const t = useTranslations('dashboard'); // namespace from en.json
```

**All user-visible text must have translations in both `en.json` and `de.json`.**

### UI Conventions

**Typography** — Never use raw MUI `<Typography>`. Always use:

- `TitleTypography` (Lato font) — headings and titles
- `ContentTypography` (Inter font) — body text and labels

Both from `@/components/Basic`.

**Cards** — Use `CardLayout` from `@/components/Shared/CardLayout` for consistent card styling.

**Colors** — Reference theme palette shades (defined in `src/theme.ts`):

- `primary.50` – `primary.950`, `primary.main`
- `greyscale.50` – `greyscale.950`
- `error.main`, `success.main`, `neutral` (for buttons)

**Icons** — Use Lucide React (`import { Calendar } from 'lucide-react'`).

### Component Structure

Each component folder typically contains:

- `ComponentName.tsx` — component
- `ComponentName.stories.tsx` — Storybook story
- `index.ts` — re-export

**One component per file.** Each `.tsx` file must export exactly one React component. If a component needs a helper subcomponent (e.g. a row/item renderer used only by a list), give that subcomponent its own file and, if it's local to a single parent, its own folder alongside it (e.g. `TableOfContents/TableOfContents.tsx` + `TableOfContents/TaskListRow.tsx` + `TableOfContents/index.ts`).

### Testing

Jest + React Testing Library. Use `setupTests()` from `@/lib/testing/setup`. A `next-intl` mock is available at `__mocks__/next-intl/index.ts` — no manual mocking needed.

```tsx
import setupTests from '@/lib/testing/setup';

describe('ComponentName', () => {
  it('should render', () => {
    const { user } = setupTests(<ComponentName />);
  });
});
```

### Environment Variables

See `template.env.local` for the full list. Key variables:

- `NEXT_PUBLIC_API_BASE_URL` — backend API base URL (public)
- `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` — app base URL for NextAuth callbacks
- `BACKEND_URL` — server-side auth API URL (defaults to `NEXT_PUBLIC_API_BASE_URL`)
- `TOLGEE_API_KEY` / `TOLGEE_PROJECT_ID` — for fetching translations
