import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { journalPageCopy } from "@/config/journal";
import { siteNames } from "@/config/site";
import { joinNames } from "@/lib/format";
import { authorsOf, entryHref, type Entry, journalCategoryLabel } from "@/lib/journal";
import type { Locale } from "@/lib/i18n";
import type { Person } from "@/lib/people";
import { feedItemUrl } from "./rss-utils";

const feedCopy = {
  en: {
    title: `${siteNames.en} — ${journalPageCopy.en.title}`,
    description: journalPageCopy.en.description,
    language: "en-GB",
  },
  ru: {
    title: `${siteNames.ru} — ${journalPageCopy.ru.title}`,
    description: journalPageCopy.ru.description,
    language: "ru-RU",
  },
} satisfies Record<Locale, { title: string; description: string; language: string }>;

export function feedItems(
  entries: Entry[],
  locale: Locale,
  origin: string,
  people: Map<string, Person>,
) {
  return entries.slice(0, 20).map((entry) => ({
    title: entry.data.title,
    description: entry.data.description,
    pubDate: entry.data.date,
    link: feedItemUrl(origin, entryHref(entry, locale)),
    categories: [journalCategoryLabel(entry.data.category, locale)],
    author: joinNames(authorsOf(entry, people).map((person) => person.data.name)) || undefined,
  }));
}

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/** A build without SITE_URL stays usable but cannot emit publication URLs. */
function emptyFeed(locale: Locale) {
  const copy = feedCopy[locale];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${escapeXml(copy.title)}</title><description>${escapeXml(copy.description)}</description><language>${copy.language}</language></channel></rss>`;
}

export async function createJournalFeed(
  locale: Locale,
  origin: string | undefined,
  entries: Entry[],
  people: Map<string, Person>,
) {
  if (!origin) {
    return new Response(emptyFeed(locale), {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  return rss({
    title: feedCopy[locale].title,
    description: feedCopy[locale].description,
    site: new URL(locale === "ru" ? "/ru/journal/" : "/journal/", origin).toString(),
    items: feedItems(entries, locale, origin, people),
    customData: `<language>${feedCopy[locale].language}</language>`,
  });
}

export function feedOrigin({ site, url }: Parameters<APIRoute>[0], configuredOrigin?: string) {
  return configuredOrigin ?? site?.origin ?? (import.meta.env.DEV ? url.origin : undefined);
}
