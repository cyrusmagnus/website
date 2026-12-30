import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { getLocaleSwitchHref, siteRoutes } from "../src/config/routes.ts";

const routeEntries = [
  { key: "home", locale: "en", route: "/" },
  { key: "home", locale: "ru", route: "/ru/" },
  { key: "work", locale: "en", route: "/work/" },
  { key: "work", locale: "ru", route: "/ru/work/" },
  { key: "expertise", locale: "en", route: "/services/" },
  { key: "expertise", locale: "ru", route: "/ru/services/" },
  { key: "journal", locale: "en", route: "/journal/" },
  { key: "journal", locale: "ru", route: "/ru/journal/" },
  { key: "about", locale: "en", route: "/studio/" },
  { key: "about", locale: "ru", route: "/ru/studio/" },
  { key: "contact", locale: "en", route: "/contact/" },
  { key: "contact", locale: "ru", route: "/ru/contact/" },
];

const pageFile = (route) => {
  const pathname = route.slice(1).replace(/\/$/, "");
  if (!pathname) return path.join("src/pages", "index.astro");
  if (pathname === "journal") return path.join("src/pages", "journal", "[...page].astro");
  const directPage = path.join("src/pages", `${pathname}.astro`);
  return existsSync(directPage) ? directPage : path.join("src/pages", pathname, "index.astro");
};
const outputFile = (route) => path.join("dist", route.slice(1), "index.html");
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");

function builtHrefs(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)].map((match) => match[1]);
}

function outputFileForHref(href) {
  const pathname = new URL(href, "https://local.invalid").pathname;
  const routeFile = outputFile(pathname.endsWith("/") ? pathname : `${pathname}/`);
  if (existsSync(routeFile)) return routeFile;
  return path.join("dist", pathname.slice(1));
}

function visibleMainText(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(main, "Contact output must contain a main landmark");
  return main
    .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(
      /<([a-z][\w:-]*)\b(?=[^>]*(?:\shidden(?:\s|=|>)|aria-hidden="true"))[^>]*>[\s\S]*?<\/\1>/gi,
      " ",
    )
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

test("maps English-default home and Work routes with Russian-prefixed alternatives", () => {
  assert.deepEqual(siteRoutes.home, { en: "/", ru: "/ru/" });
  assert.deepEqual(siteRoutes.work, { en: "/work/", ru: "/ru/work/" });
  assert.deepEqual(siteRoutes.expertise, { en: "/services/", ru: "/ru/services/" });
  assert.deepEqual(siteRoutes.about, { en: "/studio/", ru: "/ru/studio/" });
  assert.deepEqual(siteRoutes.contact, { en: "/contact/", ru: "/ru/contact/" });
  assert.deepEqual(siteRoutes.privacy, { en: "/legal/privacy/", ru: "/ru/legal/privacy/" });
  assert.deepEqual(siteRoutes.terms, { en: "/legal/terms/", ru: "/ru/legal/terms/" });
  for (const route of [
    "/legal/privacy/",
    "/ru/legal/privacy/",
    "/legal/terms/",
    "/ru/legal/terms/",
  ]) {
    assert.equal(existsSync(pageFile(route)), false, `${route} must not be published`);
  }

  for (const { route } of routeEntries) {
    assert.ok(existsSync(pageFile(route)), `Missing Astro route entry for ${route}`);
    assert.doesNotMatch(route, /^\/en\//);
  }
  assert.equal(existsSync("src/pages/en/index.astro"), false);
  assert.equal(existsSync("src/pages/en/work/index.astro"), false);
  assert.equal(existsSync("src/pages/en/contact.astro"), false);
});

test("switches between implemented home and Work translations", () => {
  assert.equal(getLocaleSwitchHref(siteRoutes, "/ru/", "ru", "en", "home"), "/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/", "en", "ru", "home"), "/ru/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/ru/work/", "ru", "en", "home"), "/work/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/work/", "en", "ru", "home"), "/ru/work/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/services/", "en", "ru", "home"), "/ru/services/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/ru/services/", "ru", "en", "home"), "/services/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/studio/", "en", "ru", "home"), "/ru/studio/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/ru/studio/", "ru", "en", "home"), "/studio/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/contact/", "en", "ru", "home"), "/ru/contact/");
  assert.equal(getLocaleSwitchHref(siteRoutes, "/ru/contact/", "ru", "en", "home"), "/contact/");
});

test(
  "generated locale pages have correct SEO and every internal link resolves",
  { skip: !routeEntries.every(({ route }) => existsSync(outputFile(route))) },
  () => {
    const siteUrl = process.env.SITE_URL?.replace(/\/$/, "");
    const pageTitles = [];
    const pageDescriptions = [];
    for (const { key, locale, route } of routeEntries) {
      const html = readFileSync(outputFile(route), "utf8");
      assert.match(html, new RegExp(`<html lang="${locale}"`));
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${route} should have one h1`);
      const titles = [...html.matchAll(/<title>([^<]+)<\/title>/g)].map(([, value]) => value);
      const descriptions = [...html.matchAll(/<meta name="description" content="([^"]+)"/g)].map(
        ([, value]) => value,
      );
      assert.equal(titles.length, 1, `${route} has one title`);
      assert.equal(descriptions.length, 1, `${route} has one description`);
      pageTitles.push(titles[0]);
      pageDescriptions.push(descriptions[0]);
      const ogTitles = [...html.matchAll(/<meta property="og:title" content="([^"]+)"/g)].map(
        ([, value]) => value,
      );
      const ogDescriptions = [
        ...html.matchAll(/<meta property="og:description" content="([^"]+)"/g),
      ].map(([, value]) => value);
      const twitterTitles = [...html.matchAll(/<meta name="twitter:title" content="([^"]+)"/g)].map(
        ([, value]) => value,
      );
      const twitterDescriptions = [
        ...html.matchAll(/<meta name="twitter:description" content="([^"]+)"/g),
      ].map(([, value]) => value);
      assert.equal(ogTitles.length, 1);
      assert.equal(ogDescriptions.length, 1);
      assert.equal(twitterTitles.length, 1);
      assert.equal(twitterDescriptions.length, 1);
      assert.equal(ogTitles[0], titles[0]);
      assert.equal(ogDescriptions[0], descriptions[0]);
      assert.equal(twitterTitles[0], titles[0]);
      assert.equal(twitterDescriptions[0], descriptions[0]);
      assert.match(
        html,
        new RegExp(`<meta property="og:locale" content="${locale === "ru" ? "ru_RU" : "en_GB"}"`),
      );
      assert.doesNotMatch(html, /<meta name="author"|"@type":"Organization"|Lucenta/i);
      assert.doesNotMatch(html, /href="\/en(?:\/|")/);
      assert.doesNotMatch(html, /<meta name="robots" content="noindex, nofollow"/);
      if (locale === "ru") assert.match(html, /href="\/ru\/contact\/"/);
      if (route === "/services/" || route === "/ru/services/") {
        const expected =
          locale === "ru"
            ? [
                "SEO-компетенции",
                "Техническое SEO",
                "Поисковая аналитика",
                "Оптимизация сайтов",
                "Семантическое ядро",
              ]
            : [
                "SEO Expertise",
                "Technical SEO",
                "Search Analytics",
                "Website Optimization",
                "semantic core",
              ];
        for (const text of expected) assert.ok(html.includes(text), `${route} is missing ${text}`);
        assert.doesNotMatch(
          html,
          /Lucenta|Brand identity|Packaging|Campaign|Spatial|Фирменная айдентика|Упаковка|Кампании|Пространства|href="\/work\/[^"]+"/,
        );
        assert.doesNotMatch(html, /href="#"/);
      }
      if (route === "/studio/" || route === "/ru/studio/") {
        const russian = route.startsWith("/ru/");
        assert.match(
          html,
          new RegExp(`<h1\\b[^>]*>[\\s\\S]*?${russian ? "Обо мне" : "About"}[\\s\\S]*?<\\/h1>`),
        );
        assert.match(
          html,
          new RegExp(
            `<title>${russian ? "Обо мне \\| Никита Кирясов" : "About \\| Nikita Kiryasov"}<\\/title>`,
          ),
        );
        assert.match(
          html,
          new RegExp(`<meta property="og:locale" content="${russian ? "ru_RU" : "en_GB"}"`),
        );
        assert.match(html, new RegExp(russian ? "Никита Кирясов" : "Nikita Kiryasov"));
        assert.match(html, new RegExp(russian ? "SEO-специалист" : "SEO Specialist"));
        for (const text of russian
          ? [
              "Техническое SEO",
              "Поисковая аналитика",
              "Оптимизация сайтов",
              "технический аудит",
              "проверка изменений",
            ]
          : [
              "Technical SEO",
              "Search analytics",
              "Website optimization",
              "technical audits",
              "checking changes",
            ]) {
          assert.ok(html.includes(text), `${route} is missing ${text}`);
        }
        assert.match(html, new RegExp(`href="${russian ? "/ru/" : "/"}services/"`));
        assert.match(html, new RegExp(`href="${russian ? "/ru/" : "/"}work/"`));
        assert.doesNotMatch(
          html,
          /Lucenta|Mira|Jonah|Lena|Мира|Джона|Лена|Lisbon|New York|Лиссабон|Нью-Йорк|2014|Awwwards|Recognition|careers|testimonial|href="\/journal\/[^\"]+\/[^\"]+"/,
        );
        assert.doesNotMatch(html, /<img\b|<picture\b|href="#"|"@type":"Organization"/);
      }
      if (route === "/contact/" || route === "/ru/contact/") {
        assert.doesNotMatch(html, /<form\b|data-success|Thank you\. We have your message/);
        assert.doesNotMatch(
          html,
          /example\.com|mailto:|Good to&nbsp;know|Давайте обсудим ваш проект|Демонстрационная форма/,
        );
        assert.match(
          html,
          /Публичный способ связи пока не указан\.|A public contact channel has not been provided yet\./,
        );
        assert.match(html, /<h1\b[^>]*>[\s\S]*?(?:Contact|Контакты)[\s\S]*?<\/h1>/);
        assert.doesNotMatch(html, /"@type":"Organization"/);
      }

      const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(
        ([, href]) => href,
      );
      const alternates = [
        ...html.matchAll(/<link rel="alternate" hreflang="(ru|en)" href="([^"]+)"/g),
      ];
      const routePaths = siteRoutes[key];
      assert.doesNotMatch(html, /hreflang="x-default"/);
      assert.doesNotMatch(html, /href="(?:https?:\/\/[^\"]+)?\/en(?:\/|\")/);
      if (siteUrl) {
        assert.deepEqual(canonicals, [new URL(route, siteUrl).href]);
        assert.equal(alternates.length, 2, `${route} has exactly one alternate per locale`);
        assert.equal(new Set(alternates.map(([, lang]) => lang)).size, 2);
        assert.equal(new Set(alternates.map(([, , href]) => href)).size, 2);
        assert.deepEqual(
          Object.fromEntries(alternates.map(([, lang, href]) => [lang, href])),
          Object.fromEntries(
            ["en", "ru"].map((lang) => [lang, new URL(routePaths[lang], siteUrl).href]),
          ),
        );
      } else {
        assert.deepEqual(canonicals, []);
        assert.equal(alternates.length, 0);
      }

      const targetLocale = locale === "ru" ? "en" : "ru";
      assert.match(html, new RegExp(`<span[^>]*lang="${locale}"[^>]*aria-current="page"`));
      assert.match(
        html,
        new RegExp(
          `<a[^>]*href="${escapeRegExp(routePaths[targetLocale])}"[^>]*lang="${targetLocale}"`,
        ),
      );

      for (const href of builtHrefs(html)) {
        if (!href.startsWith("/") || href.startsWith("//")) continue;
        assert.ok(
          existsSync(outputFileForHref(href)),
          `${route} contains a broken internal link: ${href}`,
        );
      }
    }

    assert.equal(
      new Set(pageTitles).size,
      pageTitles.length,
      "indexable routes have unique titles",
    );
    assert.equal(
      new Set(pageDescriptions).size,
      pageDescriptions.length,
      "indexable routes have unique descriptions",
    );
    assert.equal(existsSync(path.join("dist", "en", "index.html")), false);
    assert.equal(existsSync(path.join("dist", "en", "work", "index.html")), false);
    assert.equal(existsSync(path.join("dist", "en", "contact", "index.html")), false);

    const notFound = readFileSync(path.join("dist", "404.html"), "utf8");
    assert.match(notFound, /<meta name="robots" content="noindex, nofollow"/);
    assert.equal((notFound.match(/<link rel="canonical"/g) ?? []).length, 0);
    assert.equal((notFound.match(/hreflang=/g) ?? []).length, 0);

    if (siteUrl) {
      const xmlFiles = [];
      const walk = (directory) => {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
          const filename = path.join(directory, entry.name);
          if (entry.isDirectory()) walk(filename);
          else if (filename.endsWith(".xml")) xmlFiles.push(filename);
        }
      };
      walk("dist");
      const sitemap = xmlFiles
        .map((filename) => readFileSync(filename, "utf8"))
        .filter((xml) => xml.includes("<urlset"))
        .join("\n");
      const sitemapUrls = new Set(
        [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url),
      );
      for (const { route } of routeEntries) {
        assert.ok(sitemapUrls.has(new URL(route, siteUrl).href), `${route} missing from sitemap`);
      }
      assert.ok(!sitemapUrls.has(new URL("/en/", siteUrl).href));
      assert.ok(!sitemapUrls.has(new URL("/en/work/", siteUrl).href));
    }
  },
);

test(
  "built Contact pages show the approved name and role in visible main content",
  { skip: !existsSync(outputFile("/contact/")) || !existsSync(outputFile("/ru/contact/")) },
  () => {
    for (const [route, name, role] of [
      ["/contact/", "Nikita Kiryasov", "SEO Specialist"],
      ["/ru/contact/", "Никита Кирясов", "SEO-специалист"],
    ]) {
      const html = readFileSync(outputFile(route), "utf8");
      const visibleText = visibleMainText(html);
      assert.ok(visibleText.includes(name), `${route} must show ${name} in main content`);
      assert.ok(visibleText.includes(role), `${route} must show ${role} in main content`);
    }
  },
);
