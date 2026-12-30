import { getCollection, type CollectionEntry } from "astro:content";
import { journalCategories, type JournalCategory } from "@/config/journal";
import { getUiText } from "@/i18n/utils";
import type { Person } from "@/lib/people";
import { localizePath, type Locale } from "@/lib/i18n";
import { journalPathFor, relatedJournalEntries } from "@/lib/journal-routes";
import type { Work } from "@/lib/work";
import { localizedWorkReference } from "@/lib/work-routes";

export type Entry = CollectionEntry<"journal">;

const categoryLabelKeys = {
  process: "journal.categories.process",
  craft: "journal.categories.craft",
  studio: "journal.categories.studio",
} as const;

export const entryHref = (entry: Entry, locale: Locale = entry.data.locale) =>
  journalPathFor(entry, locale);
export const journalCategoryHref = (category: JournalCategory, locale: Locale = "en") =>
  localizePath(locale, `/journal/category/${category}/`);
export const journalCategoryLabel = (category: JournalCategory, locale: Locale = "en") =>
  locale === "en"
    ? journalCategories[category].label
    : getUiText(locale, categoryLabelKeys[category]);

/** Published entries, newest first. Pages may include drafts during development; feeds never do. */
export async function getJournal(locale: Locale = "en", options: { publishedOnly?: boolean } = {}) {
  const { publishedOnly = false } = options;
  const entries = await getCollection(
    "journal",
    ({ data }) =>
      data.locale === locale && (!data.draft || (!publishedOnly && import.meta.env.DEV)),
  );
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Published entries for syndication; drafts are excluded in every environment. */
export const getPublishedJournal = (locale: Locale = "en") =>
  getJournal(locale, { publishedOnly: true });

/** The people on an entry's byline, in frontmatter order. */
export const authorsOf = (entry: Entry, people: Map<string, Person>) =>
  entry.data.authors
    .map((ref) => people.get(ref.id))
    .filter((person): person is Person => person !== undefined);

/** Same category first, then the newest of the rest. */
export const relatedEntries = (entry: Entry, entries: Entry[], count = 3) =>
  relatedJournalEntries(entry, entries, count);

/** Resolve referenced projects to the article locale without falling back across languages. */
export const relatedWork = (entry: Entry, work: Work[]) => {
  const byId = new Map(work.map((item) => [item.id, item]));
  return entry.data.work
    .map((reference) => {
      const referenced = byId.get(reference.id);
      return referenced ? localizedWorkReference(referenced, work, entry.data.locale) : undefined;
    })
    .filter((item): item is Work => item !== undefined);
};

/** Words per minute, rounded up, never below one. */
export const readingTime = (body = "") =>
  Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220));
