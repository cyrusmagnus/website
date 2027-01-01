# Nikita Kiryasov — SEO Portfolio

Personal SEO portfolio for Nikita Kiryasov (Никита Кирясов), an SEO Specialist. The site is built with Astro, with Russian as the default language and English under `/en/`.

## Pages

- `/` — Russian home
- `/work/` — Russian case studies and work index
- `/services/` — Russian expertise
- `/studio/` — Russian about page
- `/journal/` — Russian articles and RSS feed at `/rss.xml`
- `/contact/` — Russian contact page
- `/en/`, `/en/work/`, `/en/services/`, `/en/studio/`, `/en/journal/`, `/en/contact/` — English pages
- `/en/rss.xml` — English RSS feed
- Former published Russian `/ru/` routes redirect permanently to the corresponding unprefixed route.

The site is statically generated at [https://portfolio.kiryasov.workers.dev](https://portfolio.kiryasov.workers.dev). Canonical URLs, absolute Open Graph URLs, and the sitemap use the production `SITE_URL`. The contact form is intentionally disabled until a real submission endpoint is provided.

## Stack

- Astro 7 with TypeScript and MDX
- Tailwind CSS 4 via the Vite plugin
- Astro content collections, RSS, and sitemap integration
- pnpm (version specified in `package.json`)

## Requirements

- Node.js 22.12.0 or newer
- pnpm

## Local development

```bash
pnpm install
pnpm run dev
```

Build and preview the static site:

```bash
pnpm run build
pnpm run preview
```

Run the test suite:

```bash
node --test tests/*.test.mjs
```

Run the release checks:

```bash
pnpm run release:check
```

Use the confirmed production origin for release checks and builds. In PowerShell, run `$env:SITE_URL = "https://portfolio.kiryasov.workers.dev"; pnpm run release:check` (in cmd.exe: `set SITE_URL=https://portfolio.kiryasov.workers.dev&& pnpm run release:check`). A build without `SITE_URL` does not generate production canonical URLs or the sitemap and must not be published as a release.

## Content and configuration

- Site identity, navigation, and contact settings: [`src/config/site.ts`](src/config/site.ts)
- Page copy and section data: [`src/config/`](src/config/)
- Work and journal entries: [`src/content/work/`](src/content/work/) and [`src/content/journal/`](src/content/journal/)
- Content schemas: [`src/content.config.ts`](src/content.config.ts)
- Routes and localization: [`src/config/routes.ts`](src/config/routes.ts), [`src/lib/i18n.ts`](src/lib/i18n.ts), and [`src/pages/en/`](src/pages/en/)

Before publishing, verify that case-study details, article authorship, and any claims in the content are approved and accurate. The production URL is `https://portfolio.kiryasov.workers.dev`; no public contact channel is configured yet.
