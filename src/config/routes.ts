import type { Locale } from "../lib/i18n.ts";
import { normalizePathname, stripLocalePrefix } from "../lib/i18n.ts";

export type LocalePaths = Partial<Record<Locale, string>>;
export type RouteTable<Key extends string> = Readonly<Partial<Record<Key, LocalePaths>>>;

export type SiteRouteKey =
  "home" | "work" | "expertise" | "about" | "journal" | "contact" | "privacy" | "terms";

/** Paths backed by route files; Russian is the unprefixed default locale. */
export const siteRoutes = {
  home: { en: "/en/", ru: "/" },
  work: { en: "/en/work/", ru: "/work/" },
  expertise: { en: "/en/services/", ru: "/services/" },
  about: { en: "/en/studio/", ru: "/studio/" },
  journal: { en: "/en/journal/", ru: "/journal/" },
  contact: { en: "/en/contact/", ru: "/contact/" },
  privacy: { en: "/en/legal/privacy/" },
  terms: { en: "/en/legal/terms/" },
} satisfies RouteTable<SiteRouteKey>;

function routeIdentity(path: string): string {
  return normalizePathname(stripLocalePrefix(path)).split(/[?#]/, 1)[0];
}

function pathSuffix(path: string): string {
  const normalizedPath = normalizePathname(path);
  const suffixStart = normalizedPath.search(/[?#]/);
  return suffixStart < 0 ? "" : normalizedPath.slice(suffixStart);
}

export function routePathFor<Key extends string>(
  routes: RouteTable<Key>,
  key: Key,
  locale: Locale,
): string | undefined {
  return routes[key]?.[locale];
}

export function getLocaleSwitchHref<Key extends string>(
  routes: RouteTable<Key>,
  currentPath: string,
  currentLocale: Locale,
  targetLocale: Locale,
  homeKey: Key,
): string | undefined {
  if (currentLocale === targetLocale) return undefined;

  const routeKey = (Object.keys(routes) as Key[]).find((key) => {
    const path = routePathFor(routes, key, currentLocale);
    return path !== undefined && routeIdentity(path) === routeIdentity(currentPath);
  });
  const translatedPath = routeKey ? routePathFor(routes, routeKey, targetLocale) : undefined;
  if (!translatedPath) {
    const homePath = routePathFor(routes, homeKey, targetLocale);
    return homePath ? normalizePathname(homePath).split(/[?#]/, 1)[0] : undefined;
  }

  const translatedPathname = normalizePathname(translatedPath).split(/[?#]/, 1)[0];
  return `${translatedPathname}${pathSuffix(currentPath)}`;
}
