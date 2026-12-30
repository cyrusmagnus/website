# RU/EN i18n architecture

**Status:** implementation note for the current Astro site; route/content migration is incremental. This records the user's clarified URL requirement and supersedes the earlier plan's suggestion to leave Russian URLs unprefixed. It does not replace `implementation-plan.md` or authorize migrating all pages at once.

## Current baseline

- Astro `7.4.1`, static output, `trailingSlash: "always"`, MDX and `@astrojs/sitemap` are configured in `astro.config.mjs`. The production `site` origin comes only from the optional `SITE_URL` environment variable.
- English is the default language and uses unprefixed routes. `src/pages/` contains the English home and Work index; I06 adds native `ru/` route folders for their Russian counterparts. `src/layouts/BaseLayout.astro` resolves locale from an explicit prop or `localeFromPathname()` and uses English for unprefixed routes. HTML language and Open Graph locale use locale-specific metadata, and page titles/descriptions must be supplied for that locale rather than borrowed across locales.
- Work and journal entries use top-level per-entry folders and `src/content.config.ts`; references use current entry IDs. Work and Journal entries carry `locale`, stable `translationKey`, and language-specific `slug`; Journal detail routes pair translations explicitly and remain absent for missing or draft Russian entries.

## URL and Astro routing

English is the default locale and remains unprefixed; Russian uses a `/ru/` prefix:

- English: `/`, `/work/…/`, `/journal/…/`.
- Russian: `/ru/`, `/ru/work/…/`, `/ru/journal/…/`.
- Keep existing section slugs initially; localized slugs and redirects are separate decisions. Preserve trailing slashes.

Use Astro's built-in `i18n` routing only:

```js
i18n: {
  locales: ["en", "ru"],
  defaultLocale: "en",
  routing: { prefixDefaultLocale: false },
}
```

This config declares routing policy; it does **not** create localized copies of existing pages. Default-English page files stay at the root; non-default Russian routes live under `src/pages/ru/`. I06 pairs `/` with `/ru/` and `/work/` with `/ru/work/`; I07 pairs `/services/` with `/ru/services/` and `/studio/` with `/ru/studio/`; I08 pairs `/contact/` with `/ru/contact/`. `/en/` and other English-prefixed duplicates are not routes. Other page families remain at their existing English paths until migrated. Do not add an i18n package or SSR adapter.

For shared path handling, `src/lib/i18n.ts` exports `LOCALES`, `Locale`, `DEFAULT_LOCALE`, `isLocale`, `localeFromPathname`, `normalizePathname`, `localizePath`, `stripLocalePrefix`, `replaceLocalePrefix` and `getLocaleAlternatePath`. `localeFromPathname()` returns `undefined` when the first segment is absent or unsupported; `DEFAULT_LOCALE` is not an implicit fallback for an unprefixed path. Path helpers normalize to one leading and one trailing slash and preserve query/hash; they accept local paths, not absolute external URLs. `localizePath()` leaves the default English path unprefixed and adds/replaces the first locale segment for Russian; `replaceLocalePrefix()` returns `undefined` if no supported prefix exists.

`src/config/routes.ts` defines typed `LocalePaths`/`RouteTable` shapes and `routePathFor()` for looking up a locale path by a semantic key (for example a content `translationKey`). `siteRoutes` records the real home and Work paths as EN `/` and `/work/`, paired with RU `/ru/` and `/ru/work/`; other entries remain only at their existing English paths until their own migration. `getLocaleSwitchHref()` resolves a paired path by route-table identity, falls back only to a mapped target home, and otherwise returns no link. It preserves query/hash only for an explicitly paired route. `getLocaleAlternatePath()` requires an explicit alternative: pass `"same-slug"` only for a route known to exist with the same slug in both locales, or `{ path }` with the target-locale path resolved through `routePathFor()` or an equivalent content lookup. Pass `undefined` when the translation is missing; the helper then emits no link. It does not look up content or guess translated slugs. Astro `astro:i18n` URL helpers such as `getRelativeLocaleUrl()` remain appropriate for known locale routes after those files exist. For pages, use `localeFromPathname(Astro.url.pathname)` for prefixed non-default routes; it returns `undefined` for the unprefixed English default. `Astro.currentLocale` may resolve that configured default for root routes. Do not hand-concatenate prefixes throughout components.

The small Node built-in test suite is `tests/i18n.test.mjs`; run it with `pnpm exec node --experimental-strip-types --test tests/i18n.test.mjs`. It imports the TypeScript helper using Node's built-in type stripping, so no test framework or TypeScript configuration change is needed.

## UI translations and language pairs

I03 keeps the reusable UI dictionary in `src/i18n/ui.ts` and the lookup API in `src/i18n/utils.ts`. The dictionary imports the existing `Locale` type from `src/lib/i18n.ts`; English keys define the `UiKey` union and the Russian dictionary must satisfy the same key shape. `getUiText(locale, key)` is the future component API, for example `getUiText(locale, "nav.work")`. Unknown keys/locales throw a clear `RangeError`; there is no cross-language fallback.

The initial UI inventory covers navigation and CTA labels, shared accessibility names, work filters/layout and short discipline labels, journal category tabs/pagination/empty states, share-dialog controls and feedback, contact field labels/validation/demo notice, and a generic not-found label. Short category/discipline labels are UI taxonomy; their descriptions remain content. Social platform names remain proper names. Page headings and prose, contact FAQ, service descriptions, case/article/person content and SEO metadata stay in their existing config, collections and layout. Contact interest/budget/timing options remain form data pending content/market review. The fake `contact.success` message is deliberately excluded: the current disabled demo form must not claim a message was received. The creative 404 heading/body also remain page copy; only the generic error label and reusable actions belong in this dictionary.

The shared `LocaleSwitcher` uses only routes explicitly present in `src/config/routes.ts`: it links to a paired semantic route when mapped, falls back to the target locale home only when that path is mapped, and is omitted when neither destination exists. Home, Work, Services, Studio and Contact have real EN/RU pairs, so their switch links resolve directly; other English-only routes fall back only to the actual RU home.

## I06 route and content status

- `/` and `/work/` are the primary, indexable English routes; they are not legacy aliases and remain in the sitemap when `SITE_URL` is configured. Do not create duplicate `/en/` or `/en/work/` routes. Other unprefixed routes remain English until their own migration.
- `/ru/` and `/ru/work/` use short, truthful Russian copy. The Russian Work index does not show English demo cards as translated content; case translations remain for a later task. The English root pages reuse the existing source and content without adding new case data.
- Two thin Russian route entries share the English page templates, matching I06's two-entry-file scope and Astro's locale-folder routing.

## I07 Services and Studio route status

- English remains at `/services/` and `/studio/`; Russian pairs are `/ru/services/` and `/ru/studio/`. The route table, header/menu/footer links and page switchers use these actual files; no `/en/` aliases are added.
- Both pairs share their English page templates and visual styles while supplying localized Russian page copy and SEO metadata. Russian Services omits English-only Work examples because I11 has not created matching case routes. Russian Studio uses translated source copy for its visible prose and labels; it does not add case content.

## I08 Contact route status

- English remains at `/contact/`; Russian is available at `/ru/contact/`. Both paths are explicit in the route table and share one contact-page template.
- The current form has no endpoint. Its submit control stays disabled and no success message is rendered; no backend or dependency is added. Russian form labels, options, validation errors and page metadata are localized.
- Russian Contact omits unconfirmed office/contact details and the agency-template FAQ, and displays a clear note instead of inventing personal information.

## Content Collections

Migrate gradually, preserving current loaders and IDs/references until a content slice needs pairing. Work and Journal entries use the following fields; people remain shared references. For localized work/journal entries, add:

- `locale: "ru" | "en"`;
- a stable `translationKey` shared by the pair;
- optional per-locale slug only if localized slugs are approved;
- existing draft/publication state, required metadata and image fields.

Keep each entry ID unique for current Astro references. Resolve the matching translation by `(translationKey, locale)` in one helper; do not assume two localized IDs are identical or point an RU page at an EN reference. Validate that a pair has at most one entry per locale and that locale-specific slugs do not collide. An incomplete pair can exist as draft/content-in-progress but must not be advertised as a translation or receive `hreflang`. Journal authors remain references to existing people entries; without author profile routes they render as metadata, not guessed links. Related journal entries and referenced work are filtered to the current locale and published state.

## Canonical, hreflang and sitemap

- With an approved `SITE_URL`, every indexable page has a self-referencing absolute canonical URL and trailing slash. English default routes are unprefixed; Russian routes include `/ru/`. Without `SITE_URL`, canonical and `og:url` are omitted rather than pointing to a preview or localhost. A translation is **not** the canonical of the other language.
- `BaseLayout` accepts explicit locale-to-path alternates and absolutizes them only when an origin is configured; it never infers translation pairs. For a complete pair, emit reciprocal `hreflang="ru"` and `hreflang="en"` references; emit no alternate for a missing/draft counterpart. Decide any `x-default` separately when the root/locale-selector behavior is known.
- Keep page metadata in the existing `BaseLayout`; derive `html lang`, Open Graph locale, title/description, canonical and alternates from the current route/content locale. Do not create a second SEO metadata mechanism.
- Inspect generated XML for both the unprefixed English defaults and `/ru/` routes. Sitemap `i18n` alternate generation remains a separate verification; do not assume that declaring Astro locales alone adds sitemap alternates.
- `SITE_URL` is the single source for the approved production origin and Astro `site`; it is unset until the owner selects a domain. Local `astro dev` uses the request origin (localhost by default). Without `SITE_URL`, static builds omit canonical and absolute Open Graph URLs and do not include the sitemap integration/output; non-release feed/share links may use localhost and must not be published. `pnpm run release:check` requires a valid HTTPS production origin and rejects localhost, reserved placeholder domains, and the current Lucenta preview host.

## Missing translations and migration

Do not enable a global content fallback that serves another language under the requested locale. Until a matching page/entry exists, keep its route absent or use a transparent locale-index fallback; omit `hreflang` and cross-language switch links. Verify route manifests, canonical/alternate tags and sitemap after every route-family migration.

## References

- Astro 7 i18n routing: https://docs.astro.build/en/guides/internationalization/
- Astro content collections and references: https://docs.astro.build/en/guides/content-collections/
- `@astrojs/sitemap` i18n configuration: https://docs.astro.build/en/guides/integrations-guide/sitemap/
