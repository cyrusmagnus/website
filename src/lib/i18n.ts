export const LOCALES = ["en", "ru"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";

export type LocaleAlternative = "same-slug" | { readonly path: string };

const PATH_BASE = "https://i18n.invalid";
const SCHEME = /^[a-z][a-z\d+.-]*:/i;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && LOCALES.includes(value as Locale);
}

function parsePathname(pathname: string): URL {
  if (SCHEME.test(pathname)) {
    throw new TypeError("Expected a local pathname, not an absolute URL");
  }

  return new URL(`/${pathname.replace(/^\/+/, "")}`, PATH_BASE);
}

function normalizedUrl(url: URL): string {
  const segments = url.pathname.split("/").filter(Boolean);
  url.pathname = segments.length ? `/${segments.join("/")}/` : "/";
  return `${url.pathname}${url.search}${url.hash}`;
}

export function normalizePathname(pathname: string): string {
  return normalizedUrl(parsePathname(pathname));
}

export function localeFromPathname(pathname: string): Locale | undefined {
  const firstSegment = parsePathname(pathname).pathname.split("/")[1];
  return isLocale(firstSegment) ? firstSegment : undefined;
}

export function stripLocalePrefix(pathname: string): string {
  const url = parsePathname(pathname);
  const segments = url.pathname.split("/").filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  url.pathname = segments.length ? `/${segments.join("/")}/` : "/";
  return `${url.pathname}${url.search}${url.hash}`;
}

export function localizePath(locale: Locale, pathname: string): string {
  const url = parsePathname(pathname);
  const segments = url.pathname.split("/").filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  url.pathname =
    locale === DEFAULT_LOCALE
      ? segments.length
        ? `/${segments.join("/")}/`
        : "/"
      : `/${[locale, ...segments].join("/")}/`;
  return `${url.pathname}${url.search}${url.hash}`;
}

export function replaceLocalePrefix(pathname: string, locale: Locale): string | undefined {
  return localeFromPathname(pathname) ? localizePath(locale, pathname) : undefined;
}

export function getLocaleAlternatePath(
  pathname: string,
  targetLocale: Locale,
  alternative: LocaleAlternative | undefined,
): string | undefined {
  const currentLocale = localeFromPathname(pathname) ?? DEFAULT_LOCALE;
  if (currentLocale === targetLocale || !alternative) return undefined;

  const currentUrl = parsePathname(pathname);
  const targetUrl = parsePathname(
    alternative === "same-slug" ? stripLocalePrefix(pathname) : alternative.path,
  );
  targetUrl.search = currentUrl.search;
  targetUrl.hash = currentUrl.hash;
  return localizePath(targetLocale, normalizedUrl(targetUrl));
}
