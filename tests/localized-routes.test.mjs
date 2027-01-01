import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { siteRoutes } from "../src/config/routes.ts";
import { profile as aboutProfile } from "../src/config/studio.ts";

const routeEntries = [
  { key: "home", locale: "ru", route: "/" },
  { key: "home", locale: "en", route: "/en/" },
  { key: "work", locale: "ru", route: "/work/" },
  { key: "work", locale: "en", route: "/en/work/" },
  { key: "expertise", locale: "ru", route: "/services/" },
  { key: "expertise", locale: "en", route: "/en/services/" },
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
  // The journal is closed: no public journal routes are generated.
  assert.equal(existsSync("dist/journal"), false);
  assert.equal(existsSync("dist/en/journal"), false);
  assert.equal(existsSync("dist/rss.xml"), false);
  assert.equal(existsSync("dist/en/rss.xml"), false);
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

test("About pages show the career chronology, specialisations, grouped tools, and safe links", () => {
  const profiles = [
    {
      locale: "ru",
      route: "/studio/",
      name: "Никита Кирясов",
      role: "SEO-специалист (Middle)",
      experience: "Карьерная хронология",
      employers: ["Команда Pickles", "SEO Team", "WebBooster", "Web2"],
      periods: [
        "Октябрь 2025 — настоящее время",
        "С августа 2026 — настоящее время",
        "Июнь — август 2026",
        "Сентябрь 2020 — сентябрь 2021",
      ],
      employment: ["Основное место работы", "Параллельная занятость", "Начало карьеры"],
      roles: [
        "Junior SEO Specialist",
        "Middle SEO Specialist",
        "Middle SEO Specialist / SEO Analyst",
        "Middle SEO Specialist (iGaming)",
      ],
      growth: "Junior SEO Specialist в Web2",
      specializations: [
        ["Техническое SEO", "/services/#technical-seo"],
        ["Поисковая аналитика", "/services/#search-analytics"],
        ["Международное SEO", "/services/#international-seo"],
        ["GEO / AEO", "/services/#geo"],
      ],
      groups: [
        "Аналитика и вебмастера",
        "Технический аудит",
        "Семантика и конкуренты",
        "Позиции и видимость",
        "Автоматизация",
      ],
      tools: [
        "Google Search Console",
        "GA4",
        "Яндекс Метрика",
        "Яндекс Вебмастер",
        "Screaming Frog",
        "Ahrefs",
        "Semrush",
        "Serpstat",
        "Topvisor",
        "Arsenkin Tools",
        "Python",
      ],
      expertise: "/services/",
      work: "/work/",
    },
    {
      locale: "en",
      route: "/en/studio/",
      name: "Nikita Kiryasov",
      role: "Middle SEO Specialist",
      experience: "Career timeline",
      employers: ["Pickles team", "SEO Team", "WebBooster", "Web2"],
      periods: [
        "October 2025 — present",
        "August 2026 — present",
        "June — August 2026",
        "September 2020 — September 2021",
      ],
      employment: ["Main role", "Parallel role", "Early career"],
      roles: [
        "Junior SEO Specialist",
        "Middle SEO Specialist",
        "Middle SEO Specialist / SEO Analyst",
        "Middle SEO Specialist (iGaming)",
      ],
      growth: "Junior SEO Specialist at Web2",
      specializations: [
        ["Technical SEO", "/en/services/#technical-seo"],
        ["Search analytics", "/en/services/#search-analytics"],
        ["International SEO", "/en/services/#international-seo"],
        ["GEO / AEO", "/en/services/#geo"],
      ],
      groups: [
        "Analytics and webmaster tools",
        "Technical audits",
        "Semantics and competitors",
        "Rankings and visibility",
        "Automation",
      ],
      tools: [
        "Google Search Console",
        "GA4",
        "Yandex Metrica",
        "Yandex Webmaster",
        "Screaming Frog",
        "Ahrefs",
        "Semrush",
        "Serpstat",
        "Topvisor",
        "Arsenkin Tools",
        "Python",
      ],
      expertise: "/en/services/",
      work: "/en/work/",
    },
  ];

  for (const expected of profiles) {
    const html = readFileSync(outputFile(expected.route), "utf8");
    const copy = aboutProfile[expected.locale];
    assert.ok(html.includes(expected.name), `${expected.route} shows the profile name`);
    assert.ok(html.includes(expected.role), `${expected.route} shows the role once in the header`);
    assert.ok(html.includes(expected.experience), `${expected.route} has an experience section`);
    assert.ok(
      html.includes(expected.growth),
      `${expected.route} shows growth from Junior to Middle`,
    );
    assert.ok(
      html.includes(
        expected.locale === "ru"
          ? "не суммируются в общий стаж"
          : "not summed into total experience",
      ),
      `${expected.route} explains that parallel periods are not summed`,
    );
    for (const company of expected.employers)
      assert.ok(html.includes(company), `${expected.route} includes ${company}`);
    for (const period of expected.periods)
      assert.ok(html.includes(period), `${expected.route} includes ${period}`);
    for (const employment of expected.employment)
      assert.ok(html.includes(employment), `${expected.route} marks ${employment}`);
    for (const role of expected.roles)
      assert.ok(html.includes(role), `${expected.route} includes role ${role}`);
    for (const [title, href] of expected.specializations) {
      assert.ok(html.includes(title), `${expected.route} lists ${title}`);
      assert.ok(html.includes(`href="${href}"`), `${expected.route} links ${title} to ${href}`);
    }
    for (const group of expected.groups)
      assert.ok(html.includes(group), `${expected.route} groups tools by ${group}`);
    for (const tool of expected.tools)
      assert.ok(html.includes(tool), `${expected.route} includes ${tool}`);
    assert.ok(
      html.includes(`href="${expected.expertise}"`),
      `${expected.route} links to expertise`,
    );
    assert.ok(html.includes(`href="${expected.work}"`), `${expected.route} links to case studies`);
    assert.doesNotMatch(html, /Drivo|Okko|Frank Media|SBG|Slabshop/);
    assert.ok(copy.intro.length > 0);
  }
});

test("legacy Russian URLs redirect directly to the published unprefixed cases", () => {
  const redirects = readFileSync("dist/_redirects", "utf8");
  for (const line of [
    "/ru/ / 301",
    "/ru/work/ /work/ 301",
    "/ru/services/ /services/ 301",
    "/ru/studio/ /studio/ 301",
    "/ru/journal/ /work/ 301",
    "/ru/journal/* /work/ 301",
    "/ru/rss.xml /work/ 301",
    "/journal/ /work/ 301",
    "/journal/* /work/ 301",
    "/en/journal/ /en/work/ 301",
    "/en/journal/* /en/work/ 301",
    "/rss.xml /work/ 301",
    "/en/rss.xml /en/work/ 301",
    ...["drivo", "flametree", "frank-media", "frostix", "okko", "sbg", "slabshop"].map(
      (slug) => `/ru/work/${slug}/ /work/${slug}/ 301`,
    ),
  ])
    assert.ok(redirects.includes(line), `Missing redirect ${line}`);
});
