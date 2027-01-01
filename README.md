# Nikita Kiryasov — SEO Portfolio

Personal SEO portfolio for Nikita Kiryasov (Никита Кирясов), Middle SEO Specialist / SEO-специалист (Middle). The site is built with Astro, with Russian as the default language and English under `/en/`.

## Pages

- `/` — Russian home with the professional profile and selected case studies
- `/work/` — Russian case studies and work index (seven published projects)
- `/services/` — Russian expertise: technical SEO, search analytics, international SEO, website optimization, GEO & AI Search
- `/studio/` — Russian about page: career timeline, specialisations, and tools
- `/contact/` — Russian contact page (Telegram and email; the contact form is disabled)
- `/en/`, `/en/work/`, `/en/services/`, `/en/studio/`, `/en/contact/` — English pages
- Former published Russian `/ru/` routes redirect permanently to the corresponding unprefixed route.
- The public journal is closed: no articles, journal indexes, or RSS feeds are published. `/journal/`, `/journal/*`, `/ru/journal/`, `/ru/journal/*`, `/en/journal/`, `/en/journal/*`, `/rss.xml`, `/ru/rss.xml`, and `/en/rss.xml` redirect permanently to the matching case-study catalog (`/work/` or `/en/work/`), covering direct article, pagination, category, and feed URLs. Draft entries and journal components remain in the repository.

The site is statically generated at [https://portfolio.kiryasov.workers.dev](https://portfolio.kiryasov.workers.dev). Canonical URLs, absolute Open Graph URLs, and the sitemap use the production `SITE_URL`, and the sitemap excludes journal and RSS routes. The contact form is intentionally disabled until a real submission endpoint is provided; public contacts are Telegram and email.

## Stack

- Astro 7 with TypeScript and MDX
- Tailwind CSS 4 via the Vite plugin
- Astro content collections and the sitemap integration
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
- Work entries: [`src/content/work/`](src/content/work/) (seven RU/EN project pairs, each with evidence media and claims; optional `cardResult` highlights a short measured result on project cards)
- Draft journal entries (not published): [`src/content/journal/`](src/content/journal/)
- Content schemas: [`src/content.config.ts`](src/content.config.ts)
- Routes and localization: [`src/config/routes.ts`](src/config/routes.ts), [`src/lib/i18n.ts`](src/lib/i18n.ts), and [`src/pages/en/`](src/pages/en/)
- Legacy redirects: [`scripts/write-legacy-redirects.mjs`](scripts/write-legacy-redirects.mjs)

Case studies distinguish the project/results period (`period`) from the person's own participation period (`participationPeriod`, shown only when dates are confirmed). Frank Media and Okko carry `resultAttribution: project-before-participation`: their historical figures are labelled in listings, result cards, evidence tables, and metadata as project results from before Nikita's involvement, and his participation is described as a later stage of team SEO work.

Before publishing, verify that case-study details and any claims in the content are approved and accurate. The production URL is `https://portfolio.kiryasov.workers.dev`; the contact form stays disabled until a submission endpoint is configured.
