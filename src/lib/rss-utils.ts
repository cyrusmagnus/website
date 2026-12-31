import type { Locale } from "./i18n";

export const feedPath = (locale: Locale) => (locale === "ru" ? "/rss.xml" : "/en/rss.xml");

export const feedItemUrl = (origin: string, path: string) => new URL(path, origin).toString();
