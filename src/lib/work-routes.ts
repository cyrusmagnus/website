import { localizePath, type Locale } from "./i18n.ts";

export interface WorkRouteInput {
  id: string;
  data: {
    locale: Locale;
    translationKey: string;
    slug: string;
    draft?: boolean;
  };
}

export interface WorkRouteRecord<T extends WorkRouteInput = WorkRouteInput> {
  item: T;
  locale: Locale;
  path: string;
}

export const normalizeWorkSlug = (slug: string) => {
  const normalized = slug
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!normalized) throw new Error("Work slug must contain at least one alphanumeric character.");
  return normalized;
};

export const workSlugFor = (work: WorkRouteInput) => normalizeWorkSlug(work.data.slug || work.id);
export const workPathFor = (work: WorkRouteInput, locale: Locale = work.data.locale) =>
  localizePath(locale, `/work/${workSlugFor(work)}/`);

export const buildWorkRouteManifest = <T extends WorkRouteInput>(
  work: T[],
): WorkRouteRecord<T>[] => {
  const seenPaths = new Set<string>();
  const seenPairs = new Set<string>();
  const localesByTranslation = new Map<string, Set<Locale>>();
  const routes = work
    .filter((item) => !item.data.draft)
    .map((item) => {
      const pair = `${item.data.translationKey}:${item.data.locale}`;
      const path = workPathFor(item);
      if (seenPairs.has(pair)) throw new Error(`Duplicate work translation: ${pair}`);
      if (seenPaths.has(path)) throw new Error(`Duplicate work route: ${path}`);
      seenPairs.add(pair);
      seenPaths.add(path);
      const locales = localesByTranslation.get(item.data.translationKey) ?? new Set<Locale>();
      locales.add(item.data.locale);
      localesByTranslation.set(item.data.translationKey, locales);
      return { item, locale: item.data.locale, path };
    });

  for (const [translationKey, locales] of localesByTranslation) {
    const missingLocale = (["en", "ru"] as const).find((locale) => !locales.has(locale));
    if (missingLocale) {
      throw new Error(
        `Incomplete published work translation: ${translationKey} is missing ${missingLocale}.`,
      );
    }
  }

  return routes;
};

export const translatedWork = <T extends WorkRouteInput>(work: T, allWork: T[], locale: Locale) =>
  work.data.draft
    ? undefined
    : allWork.find(
        (candidate) =>
          candidate.data.translationKey === work.data.translationKey &&
          candidate.data.locale === locale &&
          !candidate.data.draft,
      );

export const workAlternatePaths = <T extends WorkRouteInput>(work: T, allWork: T[]) => {
  const translation = translatedWork(work, allWork, work.data.locale === "en" ? "ru" : "en");
  if (!translation) return undefined;
  const pair =
    work.data.locale === "en" ? { en: work, ru: translation } : { en: translation, ru: work };
  return { en: workPathFor(pair.en, "en"), ru: workPathFor(pair.ru, "ru") };
};

/** Resolve an explicit work reference to a published entry in the requested locale. */
export const localizedWorkReference = <T extends WorkRouteInput>(
  reference: T,
  allWork: T[],
  locale: Locale,
) => {
  const localized =
    reference.data.locale === locale
      ? reference
      : allWork.find(
          (candidate) =>
            candidate.data.translationKey === reference.data.translationKey &&
            candidate.data.locale === locale,
        );
  return localized && !localized.data.draft ? localized : undefined;
};
