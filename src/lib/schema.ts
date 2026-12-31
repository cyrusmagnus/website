import { siteSeoDefaults } from "@/config/site";
import { getUiText } from "@/i18n/utils";
import { localizePath, type Locale } from "@/lib/i18n";
import { entryHref, type Entry } from "@/lib/journal";
import type { Person } from "@/lib/people";
import { workHref, type Work } from "@/lib/work";

const absolute = (path: string, origin: string) => new URL(path, origin).toString();

const breadcrumbs = (items: { name: string; path: string }[], locale: Locale, origin: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { name: getUiText(locale, "nav.home"), path: localizePath(locale, "/") },
    ...items,
  ].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path, origin),
  })),
});

export const websiteSchema = (locale: Locale, origin?: string) => {
  if (!origin) return undefined;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absolute(`${localizePath(locale, "/")}#website`, origin),
    name: siteSeoDefaults[locale]?.title,
    url: absolute(localizePath(locale, "/"), origin),
    description: siteSeoDefaults[locale]?.description,
    inLanguage: locale,
  };
};

export const workSchema = (
  work: Work,
  image: string,
  locale: Locale,
  origin?: string,
  path = workHref(work, locale),
) => {
  if (!origin) return undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${work.data.title}: ${work.data.headline}`,
        description: work.data.summary,
        image: absolute(image, origin),
        dateCreated: String(work.data.year),
        url: absolute(path, origin),
        inLanguage: locale,
      },
      breadcrumbs(
        [
          { name: getUiText(locale, "nav.work"), path: localizePath(locale, "/work/") },
          { name: work.data.title, path },
        ],
        locale,
        origin,
      ),
    ],
  };
};

export const articleSchema = (
  entry: Entry,
  _authors: Person[],
  image: string | undefined,
  locale: Locale,
  origin?: string,
) => {
  if (!origin) return undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: entry.data.title,
        description: entry.data.description,
        image: image ? absolute(image, origin) : undefined,
        datePublished: entry.data.date.toISOString(),
        dateModified: (entry.data.updated ?? entry.data.date).toISOString(),
        mainEntityOfPage: absolute(entryHref(entry, locale), origin),
        inLanguage: locale,
      },
      breadcrumbs(
        [
          { name: getUiText(locale, "nav.journal"), path: localizePath(locale, "/journal/") },
          { name: entry.data.title, path: entryHref(entry, locale) },
        ],
        locale,
        origin,
      ),
    ],
  };
};
