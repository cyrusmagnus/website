# Nikita Kiryasov — SEO Portfolio

Personal SEO portfolio for Nikita Kiryasov (Никита Кирясов), an SEO Specialist. The site is built with Astro and has English pages at the root and Russian pages under `/ru/`.

## Pages

- `/` — home
- `/work/` — case studies and work index
- `/services/` — expertise
- `/studio/` — about
- `/journal/` — articles and RSS feed at `/rss.xml`
- `/contact/` — contact page
- `/ru/` — Russian-language versions, including `/ru/rss.xml`

The site is statically generated. Canonical URLs, absolute Open Graph URLs, and the sitemap are enabled when a valid production `SITE_URL` is configured. The contact form is intentionally disabled until a real submission endpoint is provided.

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
node --test
```

Run the release checks:

```bash
pnpm run release:check
```

The release check requires `SITE_URL` to be set to the confirmed production HTTPS origin. Do not use a preview URL or localhost as the production origin. Without `SITE_URL`, a local build can still run, but it does not generate a sitemap or production canonical URLs and must not be published as a release.

## Content and configuration

- Site identity, navigation, and contact settings: [`src/config/site.ts`](src/config/site.ts)
- Page copy and section data: [`src/config/`](src/config/)
- Work and journal entries: [`src/content/work/`](src/content/work/) and [`src/content/journal/`](src/content/journal/)
- Content schemas: [`src/content.config.ts`](src/content.config.ts)
- Routes and localization: [`src/config/routes.ts`](src/config/routes.ts), [`src/i18n/`](src/i18n/), and [`src/pages/ru/`](src/pages/ru/)

Before publishing, verify that case-study details, article authorship, and any claims in the content are approved and accurate. No production domain or public contact channel is configured yet.
