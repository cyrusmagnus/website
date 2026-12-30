import assert from "node:assert/strict";
import test from "node:test";
import { routePathFor, siteRoutes } from "../src/config/routes.ts";
import {
  DEFAULT_LOCALE,
  LOCALES,
  getLocaleAlternatePath,
  isLocale,
  localeFromPathname,
  localizePath,
  normalizePathname,
  replaceLocalePrefix,
  stripLocalePrefix,
} from "../src/lib/i18n.ts";

test("supports only the configured locales without applying an implicit fallback", () => {
  assert.deepEqual(LOCALES, ["en", "ru"]);
  assert.equal(DEFAULT_LOCALE, "en");
  assert.equal(isLocale("ru"), true);
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("fr"), false);
  assert.equal(isLocale(undefined), false);

  assert.equal(localeFromPathname("/ru/"), "ru");
  assert.equal(localeFromPathname("/en/work/"), "en");
  assert.equal(localeFromPathname("/ru/work/drivo/"), "ru");
  assert.equal(localeFromPathname("/work/"), undefined);
  assert.equal(localeFromPathname("/work/ru/"), undefined);
  assert.equal(localeFromPathname("/fr/work/"), undefined);
});

test("retains legal route definitions without publishing unapproved pages", () => {
  assert.equal(routePathFor(siteRoutes, "privacy", "en"), "/legal/privacy/");
  assert.equal(routePathFor(siteRoutes, "privacy", "ru"), "/ru/legal/privacy/");
  assert.equal(routePathFor(siteRoutes, "terms", "en"), "/legal/terms/");
  assert.equal(routePathFor(siteRoutes, "terms", "ru"), "/ru/legal/terms/");
});

test("normalizes repeated slashes and preserves query and fragment", () => {
  assert.equal(normalizePathname("///work//drivo///?q=seo#results"), "/work/drivo/?q=seo#results");
  assert.equal(normalizePathname("/"), "/");
  assert.equal(normalizePathname(""), "/");
  assert.throws(() => normalizePathname("https://example.com/work/"), TypeError);
});

test("keeps English paths unprefixed and adds one Russian locale prefix", () => {
  assert.equal(localizePath("ru", "/work/"), "/ru/work/");
  assert.equal(localizePath("en", "/work/"), "/work/");
  assert.equal(localizePath("ru", "/"), "/ru/");
  assert.equal(localizePath("en", "/ru/work/"), "/work/");
  assert.equal(localizePath("en", "/fr/work/"), "/fr/work/");
  assert.equal(localizePath("ru", "/en/work/drivo/"), "/ru/work/drivo/");
  assert.equal(localizePath("en", "/ru//work//drivo/?q=seo#results"), "/work/drivo/?q=seo#results");
  assert.equal(localizePath("ru", localizePath("en", "/work/")), "/ru/work/");
});

test("strips or replaces only a recognized first-segment locale", () => {
  assert.equal(stripLocalePrefix("/ru/work/drivo/?q=1#seo"), "/work/drivo/?q=1#seo");
  assert.equal(stripLocalePrefix("/ru/"), "/");
  assert.equal(stripLocalePrefix("/fr/work/"), "/fr/work/");
  assert.equal(replaceLocalePrefix("/ru/work/", "en"), "/work/");
  assert.equal(replaceLocalePrefix("/work/", "en"), undefined);
  assert.equal(replaceLocalePrefix("/fr/work/", "en"), undefined);
});

test("requires an explicit same-slug or mapped route for a language alternative", () => {
  assert.equal(
    getLocaleAlternatePath("/ru/work/drivo/?q=seo#results", "en", "same-slug"),
    "/work/drivo/?q=seo#results",
  );
  assert.equal(getLocaleAlternatePath("/ru/?q=1#top", "en", "same-slug"), "/?q=1#top");
  assert.equal(getLocaleAlternatePath("/about/", "ru", { path: "/o-mne/" }), "/ru/o-mne/");

  const routes = {
    drivo: { ru: "/work/drivo/", en: "/work/drivo-seo/" },
    unfinished: { ru: "/work/unfinished/" },
  };
  const translatedPath = routePathFor(routes, "drivo", "en");
  assert.equal(
    getLocaleAlternatePath("/ru/work/drivo/", "en", translatedPath && { path: translatedPath }),
    "/work/drivo-seo/",
  );
  assert.equal(routePathFor(routes, "unfinished", "en"), undefined);
  assert.equal(getLocaleAlternatePath("/ru/work/drivo/", "en", undefined), undefined);
  assert.equal(getLocaleAlternatePath("/work/drivo/", "en", "same-slug"), undefined);
  assert.equal(getLocaleAlternatePath("/fr/work/", "en", "same-slug"), undefined);
  assert.equal(getLocaleAlternatePath("/en/work/", "en", "same-slug"), undefined);
});
