import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { siteRoutes } from "../src/config/routes.ts";

const routeEntries = [
  { key: "home", locale: "ru", route: "/" },
  { key: "home", locale: "en", route: "/en/" },
  { key: "work", locale: "ru", route: "/work/" },
  { key: "work", locale: "en", route: "/en/work/" },
  { key: "expertise", locale: "ru", route: "/services/" },
  { key: "expertise", locale: "en", route: "/en/services/" },
  { key: "journal", locale: "ru", route: "/journal/" },
  { key: "journal", locale: "en", route: "/en/journal/" },
  { key: "about", locale: "ru", route: "/studio/" },
  { key: "about", locale: "en", route: "/en/studio/" },
  { key: "contact", locale: "ru", route: "/contact/" },
  { key: "contact", locale: "en", route: "/en/contact/" },
];

const outputFile = (route) => path.join("dist", route.slice(1), "index.html");
const builtHrefs = (html) =>
  [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)].map((match) => match[1]);
const outputFileForHref = (href) => {
  const pathname = new URL(href, "https://local.invalid").pathname;
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const routeFile = outputFile(normalized);
  return existsSync(routeFile) ? routeFile : path.join("dist", pathname.slice(1));
};

test("maps the Russian default and English-prefixed public routes", () => {
  assert.deepEqual(siteRoutes.home, { en: "/en/", ru: "/" });
  assert.deepEqual(siteRoutes.work, { en: "/en/work/", ru: "/work/" });
  assert.deepEqual(siteRoutes.expertise, { en: "/en/services/", ru: "/services/" });
  assert.deepEqual(siteRoutes.about, { en: "/en/studio/", ru: "/studio/" });
  assert.deepEqual(siteRoutes.contact, { en: "/en/contact/", ru: "/contact/" });
  for (const { route } of routeEntries)
    assert.ok(existsSync(outputFile(route)), `Missing ${route}`);
  assert.equal(existsSync("src/pages/ru"), false);
});

test("built locale pages expose localized metadata, links and reciprocal alternates", () => {
  const siteUrl = process.env.SITE_URL?.replace(/\/$/, "");
  for (const { key, locale, route } of routeEntries) {
    const html = readFileSync(outputFile(route), "utf8");
    assert.match(html, new RegExp(`<html lang="${locale}"`), route);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${route} has one h1`);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(
      html,
      new RegExp(`<meta property="og:locale" content="${locale === "ru" ? "ru_RU" : "en_GB"}"`),
    );
    assert.doesNotMatch(html, /<meta name="robots" content="noindex, nofollow"/);
    assert.doesNotMatch(html, /href="\/ru\//);

    const paths = siteRoutes[key];
    const otherLocale = locale === "ru" ? "en" : "ru";
    assert.match(html, new RegExp(`<span[^>]*lang="${locale}"[^>]*aria-current="page"`));
    assert.match(html, new RegExp(`<a[^>]*href="${paths[otherLocale]}"[^>]*lang="${otherLocale}"`));
    if (siteUrl) {
      assert.match(
        html,
        new RegExp(`<link rel="canonical" href="${new URL(route, siteUrl).href}"`),
      );
      assert.match(html, new RegExp(`hreflang="${locale}"`));
      assert.match(html, new RegExp(`hreflang="${otherLocale}"`));
      assert.match(
        html,
        new RegExp(`hreflang="x-default" href="${new URL(paths.ru, siteUrl).href}"`),
      );
    }

    for (const href of builtHrefs(html)) {
      if (!href.startsWith("/") || href.startsWith("//") || href.startsWith("/#")) continue;
      assert.ok(existsSync(outputFileForHref(href)), `${route} has broken internal link ${href}`);
    }
  }
});

test("About pages show localized SEO experience, tools, and safe links", () => {
  const profiles = [
    {
      route: "/studio/",
      name: "Я Никита Кирясов",
      experience: "Профессиональный опыт",
      tasks: "Практические задачи",
      tools: ["Google Search Console", "GA4", "Яндекс Метрика", "SEO-краулеры"],
      expertise: "/services/",
      work: "/work/",
    },
    {
      route: "/en/studio/",
      name: "Nikita Kiryasov",
      experience: "Professional experience",
      tasks: "Practical work",
      tools: ["Google Search Console", "GA4", "Yandex Metrica", "SEO crawlers"],
      expertise: "/en/services/",
      work: "/en/work/",
    },
  ];

  for (const profile of profiles) {
    const html = readFileSync(outputFile(profile.route), "utf8");
    assert.ok(html.includes(profile.name), `${profile.route} has a first-person introduction`);
    assert.ok(html.includes("Pickles"), `${profile.route} mentions current team context`);
    assert.ok(html.includes(profile.experience), `${profile.route} has an experience section`);
    assert.ok(html.includes(profile.tasks), `${profile.route} has practical tasks`);
    for (const tool of profile.tools)
      assert.ok(html.includes(tool), `${profile.route} includes ${tool}`);
    assert.ok(html.includes(`href="${profile.expertise}"`), `${profile.route} links to expertise`);
    assert.ok(html.includes(`href="${profile.work}"`), `${profile.route} links to case studies`);
    assert.doesNotMatch(html, /Drivo|Okko|Frank Media|SBG|Slabshop/);
  }
});

test("legacy Russian URLs are direct permanent redirects and drafts stay out", () => {
  const redirects = readFileSync("dist/_redirects", "utf8");
  for (const line of [
    "/ru/ / 301",
    "/ru/work/ /work/ 301",
    "/ru/services/ /services/ 301",
    "/ru/studio/ /studio/ 301",
    "/ru/journal/ /journal/ 301",
    "/ru/rss.xml /rss.xml 301",
  ])
    assert.ok(redirects.includes(line), `Missing redirect ${line}`);
  assert.doesNotMatch(redirects, /drivo|okko|frank-media|sbg|slabshop/);
});
