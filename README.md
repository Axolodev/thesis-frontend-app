Patch is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Installation

We use npm as our package manager. To install the project, you can use

```bash
npm install
```

then use either

```bash
npm run dev
```

to run the frontend, or

```bash
npm run storybook
```

to check our components built with [Storybook](https://storybook.js.org/).

## Running the tests

[![Tests](https://github.com/Axolodev/thesis-frontend-app/actions/workflows/test.yml/badge.svg)](https://github.com/Axolodev/thesis-frontend-app/actions/workflows/test.yml)

**Unit tests (Jest).** Component and logic tests (`*.spec.tsx`) run in jsdom with React Testing Library, with coverage:

```bash
npm test
```

**Storybook tests (Vitest).** Every story renders as a test in headless Chromium, with accessibility checks from the a11y addon. The first time, install the browser:

```bash
npx playwright install --with-deps chromium
npx vitest --project=storybook --run
```

CI (`.github/workflows/test.yml`) runs `npm ci`, `npm run lint` and `npm test -- --ci` on every push to `main` and on every pull request. The Storybook tests aren't part of CI yet.

## Translation Services

This project uses Tolgee as its main translation service. To download the translated content automatically from our hosted service, use

```bash
npm run get-translations
```

This will run the script within `/utils/getTranslations.ts` and download the latest version of all the translation strings in the platform.
For more information on how this works, you can check [Tolgee's exporting endpoint docs](https://docs.tolgee.io/api/export-data). Please note that only strings marked as either `REVIEWED` or `TRANSLATED` will be downloaded.

Additionally, you need to make sure that both `TOLGEE_API_KEY` and `TOLGEE_PROJECT_ID` are configured within your environment file. Otherwise, running this script will fail. If you need access to these, please ask the frontend lead (Roberto).

## Content Management (SveltiaCMS)

The `/digitalisation` content tree — tasks, level pages, tiers, and the landing page's cards/categories, all stored as `.mdx` files under `content/digitalisation/` — is editable through [Sveltia CMS](https://github.com/sveltia/sveltia-cms), a self-contained, git-backed CMS UI. It's configured in `public/admin/config.yml` and served at the `/admin` route (`public/admin/index.html` loads the CMS app straight from a CDN, so `/admin` needs internet access even when editing "locally"). If you're changing what content editors can do, `config.yml` is the single source of truth for the field schema — this section only covers how to run/use it.

### Running it locally

1. Start the local git proxy in one terminal:

   ```bash
   npm run cms:proxy
   ```

   This runs `decap-server`, which listens on port 8081 and reads/writes files directly against this checkout's working tree and local git repo.

2. Start the app in another terminal:

   ```bash
   npm run dev
   ```

3. Open `/admin` (e.g. `http://localhost:3000/admin`) and choose **"Work with Local Repository"** on the landing screen. This skips GitHub auth entirely — edits are written straight to `content/` on disk and committed to your local git repo, so you review/commit them like any other local change.

Media uploaded through the CMS (e.g. for `ImageWithAttribution`) is written to `public/digitalisation/uploads`.

### Custom components in the task editor

Each task's `Body` field is a markdown/MDX editor. In addition to standard markdown, the toolbar can insert these custom components (implemented in `src/components/Digitalisation/TaskPageView/` and wired up in `mdxComponents.tsx`):

- **`VideoPlayer`** — embeds a video. Prop: `url` (a direct video URL).
- **`KeyTakeaways`** — a titled list of bullet points summarizing the task. Props: `title`, `points` (string array).
- **`ImageWithAttribution`** — an image with a source credit line. Props: `src`, `width`, `height`, `attributionLabel`, `attributionText`, `sourceUrl`.
- **`AdditionalLinks`** — a titled list of external resource links. Props: `title`, `links` (string array of URLs).
- **`Questionnaire`** — renders the task's evaluation questionnaire. Props: `title`, `questions`.

Example, from an existing task body:

```mdx
<KeyTakeaways
  title="Key Takeaways"
  points={[
    'Match the provider to your priority: Gmail for integration, Proton Mail for strict privacy, or Mailbox.org for direct EU compliance.',
    'Always enable 2FA during setup to keep enterprise communications secure.',
  ]}
/>

<AdditionalLinks
  title="Additional Research Links"
  links={[
    'https://www.bmz.de/en/issues/digital-transformation',
    'https://digital-strategy.ec.europa.eu/en/activities/digital-programme',
  ]}
/>
```

### Remote (hosted) setup

`config.yml`'s `backend` block already points at the real GitHub repo (`Patch-Handwerk/Patch-Frontend`), so once the app is deployed, editors could in principle use the CMS against GitHub directly instead of `local_backend`. That said, **this path isn't wired up yet**:

- Sveltia's GitHub backend needs an OAuth handshake to authenticate editors — either Netlify Identity/git-gateway, or a small OAuth provider proxy (Sveltia publishes a reference implementation, [`sveltia-cms-auth`](https://github.com/sveltia/sveltia-cms-auth), typically deployed as a Cloudflare Worker). This app deploys via Docker (see `Dockerfile`), not Netlify, so the OAuth-proxy route is the applicable one here — but no such proxy, GitHub OAuth App, or related credentials exist in this repo today.
- The `config.yml` header comments this as "ready for a hosted deployment once GitHub OAuth is wired up (see project docs)" — there's no such doc in this repo currently; this section is that doc going forward.
- `backend.branch` is currently set to `main`. Double-check that's actually the branch you want the CMS to commit to before enabling remote editing — it's easy for this to drift out of sync with whatever branch is actually deployed.

Until the OAuth proxy is deployed and `config.yml`'s `backend` is confirmed against it, use the local flow above for content edits.
