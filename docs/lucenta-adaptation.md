# Lucenta adaptation map

**Status:** implementation reference for the existing Astro site. It complements `implementation-plan.md`; it is not approval to change copy, design, content or dependencies in this first i18n slice.

## Keep and reuse

- **Static Astro architecture:** `.astro` pages/layouts, MDX collections, Tailwind CSS 4/Vite, `astro:assets` and `dist/` output. Do not add React, CMS, a database or an adapter for this work.
- **Visual system:** Epilogue/Mona Sans, tokens and typography in `src/styles/global.css`, responsive grids/cards, restrained motion in `src/scripts/motion.ts`, reduced-motion behavior and image pipeline.
- **Shared UI:** `BaseLayout.astro`, chrome (`SiteHeader`, `SiteFooter`, `MenuDialog`), `Logo`, buttons, work/journal cards and existing page templates. Keep a single shared template per page family while locale-specific data/routes are added.
- **SEO foundation:** `BaseLayout.astro` remains the shared owner of document metadata; `src/lib/schema.ts` remains the structured-data helper. Extend these later rather than adding parallel SEO utilities.

## Adapt through configuration and content

- `src/config/site.ts`: brand identity, defaults, contact/social data, locale-specific nav and metadata. Keep the current domain and personal fields until the owner confirms replacements.
- `src/config/home.ts`: later replace agency hero/manifesto/proof copy with verified personal positioning; do not change it in the first i18n task.
- `src/config/services.ts` and `src/config/work.ts`: later map real Expertise topics and case links; keep collection keys valid while the schema/content migration is pending.
- `src/config/studio.ts` and `src/config/clients.ts`: later provide the verified individual profile and remove agency-only data from visible UI.
- `src/config/journal.ts`: later rename/reframe the section as Insights and localize category labels.
- `src/config/contact.ts`: later keep only real contact methods; do not imply that a disabled form submitted data.
- `src/content/work/`, `src/content/people/`, `src/content/journal/`: preserve current schemas and IDs until a dedicated, validated locale-pair migration. Do not rewrite collections as part of the routing foundation.

## Page and layout changes planned later

- `src/pages/index.astro`, `work/**`, `services.astro`, `studio.astro`, `contact.astro`, `journal/**`, legal pages and `404.astro` migrate over multiple small tasks. English remains at unprefixed default paths; Russian routes use `src/pages/ru/`. Keep presentation shared; do not duplicate page markup per language.
- `BaseLayout.astro` reads an explicit page locale or the existing `localeFromPathname()` helper for `<html lang>`, Open Graph locale, title/description and self-canonical URL. The `alternates` prop accepts only explicit locale paths; it does not infer a translation pair. Canonical and absolute Open Graph URLs/sitemap are emitted only when the owner supplies a valid production `SITE_URL`; local development uses localhost only as its dev origin. A02 remains open until the production domain is selected. Reciprocal `hreflang` is emitted only for an existing, publishable translation pair.
- `src/pages/rss.xml.ts`, `robots.txt.ts` and the existing sitemap integration will be checked against locale-specific URLs and publication state. They are not changed in the initial config-only task.

## Template content to replace only after verification/approval

Remove or rewrite visible agency demo claims when the relevant personalization tasks are authorized: fictional testimonials and metrics; invented client/award logos; team, offices and careers copy; design-studio service claims; example email, fake availability and `#` social links; and the contact form's simulated success state. Existing demo work/journal entries must not be relabeled as real SEO work. Candidate case content remains gated by evidence, personal attribution and publication permission in `portfolio-spec.md` / `content-plan.md`.

## References

- `CUSTOMIZATION.md` for current config/content ownership.
- `AGENTS.md` for Astro 7, static output and repository constraints.
- `docs/portfolio-spec.md` and `docs/content-plan.md` for evidence, privacy and publication gates.
- `docs/implementation-plan.md` and `docs/task-backlog.md` for phases, task order and acceptance checks.
