import { siteRoutes } from "../config/routes.ts";
import { localizePath, type Locale } from "./i18n.ts";

export interface JournalRouteInput {
  id: string;
  data: {
    locale: Locale;
    translationKey: string;
    slug: string;
    draft?: boolean;
  };
}

export interface JournalRouteRecord<T extends JournalRouteInput = JournalRouteInput> {
  item: T;
  locale: Locale;
  path: string;
}

export const normalizeJournalSlug = (slug: string) => {
  const normalized = slug
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!normalized)
    throw new Error("Journal slug must contain at least one alphanumeric character.");
  return normalized;
};

export const journalSlugFor = (entry: JournalRouteInput) =>
  normalizeJournalSlug(entry.data.slug || entry.id);

export const journalPathFor = (entry: JournalRouteInput, locale: Locale = entry.data.locale) =>
  localizePath(locale, `/journal/${journalSlugFor(entry)}/`);

export const journalIndexAlternatePaths = (page: number) =>
  page === 1 ? siteRoutes.journal : undefined;

export const buildJournalRouteManifest = <T extends JournalRouteInput>(
  entries: T[],
): JournalRouteRecord<T>[] => {
  const seenPaths = new Set<string>();
  const seenPairs = new Set<string>();
  return entries
    .filter((entry) => !entry.data.draft)
    .map((entry) => {
      const pair = `${entry.data.translationKey}:${entry.data.locale}`;
      const path = journalPathFor(entry);
      if (seenPairs.has(pair)) throw new Error(`Duplicate journal translation: ${pair}`);
      if (seenPaths.has(path)) throw new Error(`Duplicate journal route: ${path}`);
      seenPairs.add(pair);
      seenPaths.add(path);
      return { item: entry, locale: entry.data.locale, path };
    });
};

export const translatedJournal = <T extends JournalRouteInput>(
  entry: T,
  allEntries: T[],
  locale: Locale,
) =>
  entry.data.draft
    ? undefined
    : allEntries.find(
        (candidate) =>
          candidate.data.translationKey === entry.data.translationKey &&
          candidate.data.locale === locale &&
          !candidate.data.draft,
      );

export const journalAlternatePaths = <T extends JournalRouteInput>(entry: T, allEntries: T[]) => {
  const translation = translatedJournal(
    entry,
    allEntries,
    entry.data.locale === "en" ? "ru" : "en",
  );
  if (!translation) return undefined;
  const pair =
    entry.data.locale === "en" ? { en: entry, ru: translation } : { en: translation, ru: entry };
  return { en: journalPathFor(pair.en, "en"), ru: journalPathFor(pair.ru, "ru") };
};

export const relatedJournalEntries = <
  T extends JournalRouteInput & { data: JournalRouteInput["data"] & { category: string } },
>(
  entry: T,
  entries: T[],
  count = 3,
) => {
  const others = entries.filter(
    (other) =>
      other.id !== entry.id && other.data.locale === entry.data.locale && !other.data.draft,
  );
  const same = others.filter((other) => other.data.category === entry.data.category);
  const rest = others.filter((other) => other.data.category !== entry.data.category);
  return [...same, ...rest].slice(0, count);
};
