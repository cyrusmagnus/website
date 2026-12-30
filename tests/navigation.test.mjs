import assert from "node:assert/strict";
import test from "node:test";
import { getLocaleSwitchHref, siteRoutes } from "../src/config/routes.ts";

test("maps a language switch to the paired route even when slugs differ", () => {
  const routes = {
    home: { en: "/", ru: "/ru/" },
    article: { ru: "/ru/journal/poiskovaya-optimizatsiya/", en: "/journal/seo-basics/" },
  };

  assert.equal(
    getLocaleSwitchHref(routes, "/journal/seo-basics/?topic=seo#examples", "en", "ru", "home"),
    "/ru/journal/poiskovaya-optimizatsiya/?topic=seo#examples",
  );
});

test("falls back to the target locale index only when that route exists", () => {
  const routes = {
    home: { en: "/", ru: "/ru/" },
    article: { en: "/journal/seo-basics/" },
  };

  assert.equal(
    getLocaleSwitchHref(routes, "/journal/seo-basics/?page=2#top", "en", "ru", "home"),
    "/ru/",
  );
  assert.equal(
    getLocaleSwitchHref(
      { article: { en: "/journal/seo-basics/" } },
      "/journal/seo-basics/",
      "en",
      "ru",
      "home",
    ),
    undefined,
  );
});

test("maps the English-default home and Work routes to their Russian pairs", () => {
  assert.equal(getLocaleSwitchHref(siteRoutes, "/", "en", "ru", "home"), "/ru/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/ru/", "ru", "en", "home"), "/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/work/", "en", "ru", "home"), "/ru/work/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/ru/work/", "ru", "en", "home"), "/work/");
});

test("returns no link for the current locale", () => {
  assert.equal(getLocaleSwitchHref(siteRoutes, "/", "en", "en", "home"), undefined);
});
