import { getCollection, type CollectionEntry } from "astro:content";
import { disciplineKeys, disciplines, type Discipline } from "@/config/work";
import { type Locale } from "@/lib/i18n";
import {
  buildWorkRouteManifest,
  normalizeWorkSlug,
  translatedWork,
  workPathFor,
  type WorkRouteRecord,
} from "@/lib/work-routes";

export type Work = CollectionEntry<"work">;
export type { WorkRouteRecord } from "@/lib/work-routes";
export { normalizeWorkSlug } from "@/lib/work-routes";

export const workSlug = (work: Work) => normalizeWorkSlug(work.data.slug || work.id);
export const workHref = (work: Work, locale: Locale = work.data.locale) =>
  workPathFor(work, locale);
export const disciplineLabel = (key: Discipline) => disciplines[key].label;

export type WorkClaimStatus = Work["data"]["claims"][number]["status"];

const workClaimLabels: Record<Locale, Record<WorkClaimStatus, string>> = {
  en: {
    "audit-finding": "Audit finding",
    recommendation: "Recommended",
    prepared: "Prepared for implementation",
    "test-verified": "Verified on test",
    "production-verified": "Verified in production",
    "measured-seo-result": "Measured SEO result",
  },
  ru: {
    "audit-finding": "Выявлено в ходе аудита",
    recommendation: "Рекомендовано исправить",
    prepared: "Подготовлено к внедрению",
    "test-verified": "Проверено на тестовой версии",
    "production-verified": "Проверено на основном сайте",
    "measured-seo-result": "Измеренный SEO-результат",
  },
};

export const workClaimLabel = (locale: Locale, status: WorkClaimStatus) =>
  workClaimLabels[locale][status];

/** Localized projects; drafts are included only in development. */
export async function getWork(locale: Locale = "en") {
  const demoKeys = new Set([
    "halden",
    "juniper",
    "kiln",
    "kitebird",
    "lumio",
    "ostra",
    "tidewater",
    "veldt",
  ]);
  const entries = await getCollection("work", ({ data }) => import.meta.env.DEV || !data.draft);
  const available = entries.filter((item) => !demoKeys.has(item.data.translationKey));
  workRouteManifest(available);
  return available
    .filter((item) => item.data.locale === locale)
    .sort(
      (a, b) =>
        b.data.year - a.data.year ||
        a.data.order - b.data.order ||
        a.data.translationKey.localeCompare(b.data.translationKey),
    );
}

export const featuredWork = (work: Work[]) =>
  work
    .filter((item) => item.data.featured)
    .sort(
      (a, b) =>
        a.data.order - b.data.order || a.data.translationKey.localeCompare(b.data.translationKey),
    );

/** Build and validate every published locale/slug route. */
export const workRouteManifest = (work: Work[]): WorkRouteRecord[] => buildWorkRouteManifest(work);
export const workTranslation = (work: Work, allWork: Work[], locale: Locale) =>
  translatedWork(work, allWork, locale);

export const disciplineCounts = (work: Work[]) =>
  disciplineKeys
    .map((key) => ({
      key,
      count: work.filter((item) => item.data.disciplines.includes(key)).length,
    }))
    .filter((row) => row.count > 0);

/** The next project in order, wrapping round, for the link at the foot of a case study. */
export const nextWork = (work: Work[], current: Work) => {
  if (work.length < 2) return current;
  const index = work.findIndex((item) => item.id === current.id);
  return work[(index + 1) % work.length];
};

/** A unique name per project, shared by its card image and its case study cover. */
export const transitionName = (work: Work) =>
  `work-${work.data.translationKey}-${work.data.locale}`;
