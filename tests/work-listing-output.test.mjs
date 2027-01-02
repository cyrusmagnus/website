import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readPage = (path) => readFile(new URL(`../dist${path}`, import.meta.url), "utf8");

test("each localized Work index renders exactly seven public project cards", async () => {
  for (const [locale, path] of [
    ["en", "/en/work/index.html"],
    ["ru", "/work/index.html"],
  ]) {
    const html = await readPage(path);
    assert.equal((html.match(/<article class="work-card group\b/g) ?? []).length, 7, path);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
    assert.match(html, new RegExp(`<html[^>]+lang="${locale}"`));
    assert.doesNotMatch(html, /Halden|Juniper|Kiln|Kitebird|Lumio|Ostra|Tidewater|Veldt/);
  }
});

test("production pages expose verification tokens and load analytics", async () => {
  const html = await readPage("/index.html");
  assert.match(
    html,
    /<meta name="google-site-verification" content="eVngml9ysNYP7FoN9i-f1QfnQe-3RSOB-oFAUuajs4o">/,
  );
  assert.match(html, /<meta name="yandex-verification" content="16df7ea0c9dd2a5c">/);
  assert.match(html, /googletagmanager\.com\/gtm\.js\?id='\+i/);
  assert.match(html, /'GTM-5JFB72RB'/);
  assert.match(html, /mc\.webvisor\.org\/metrika\/tag_ww\.js\?id=116862634/);
  assert.doesNotMatch(html, /\{`\(function/);
});

test("each localized homepage features three work cards", async () => {
  for (const path of ["/en/index.html", "/index.html"]) {
    const html = await readPage(path);
    assert.equal((html.match(/<article class="stack-card reveal\b/g) ?? []).length, 3, path);
  }
});

test("published work detail routes contain seven projects per language", async () => {
  for (const localePath of ["/en/work/", "/work/"]) {
    const slugs = ["drivo", "flametree", "frank-media", "frostix", "okko", "sbg", "slabshop"];
    for (const slug of slugs) {
      const route = `${localePath}${slug}/index.html`;
      const detail = await readPage(route);
      assert.equal((detail.match(/<h1\b/g) ?? []).length, 1, route);
      assert.doesNotMatch(detail, /<meta name="robots" content="noindex, nofollow"/);
      const hasCanonical = /<link rel="canonical"/.test(detail);
      if (hasCanonical) {
        assert.match(detail, /hreflang="en"/);
        assert.match(detail, /hreflang="ru"/);
      } else {
        assert.doesNotMatch(detail, /hreflang="(?:en|ru)"/);
      }
      assert.match(detail, /class="case-evidence reveal/, `${route} shows evidence media`);
      assert.match(detail, /class="evidence-media media/, `${route} renders the evidence image`);
      assert.match(
        detail,
        /<a[^>]*href="\/[^"]+\.webp"[^>]*target="_blank"[^>]*rel="noopener"/,
        `${route} links evidence media at full size`,
      );
      assert.match(
        detail,
        /(?:Открыть в полном размере|Open full size)/,
        `${route} shows the full-size link label`,
      );
      assert.doesNotMatch(
        detail,
        /Период моего участия|My participation period/,
        `${route} hides unconfirmed participation dates`,
      );
    }
  }
});

test("Frank Media and Okko label historical results as project results from before involvement", async () => {
  const cases = [
    {
      detail: "/work/frank-media/index.html",
      metaPhrase: "исторические результаты проекта до моего подключения",
      heading: "Исторические результаты проекта",
      resultLabel: "Исторический результат проекта до моего участия",
      cardNote: "Результаты проекта до моего участия",
    },
    {
      detail: "/en/work/frank-media/index.html",
      metaPhrase: "historical project results from before my involvement",
      heading: "Historical project results",
      resultLabel: "Historical project result before my involvement",
      cardNote: "Project results from before my involvement",
    },
    {
      detail: "/work/okko/index.html",
      metaPhrase: "исторические результаты проекта до моего подключения",
      heading: "Исторические результаты проекта",
      resultLabel: "Исторический результат проекта до моего участия",
      cardNote: "Результаты проекта до моего участия",
    },
    {
      detail: "/en/work/okko/index.html",
      metaPhrase: "historical project results from before my involvement",
      heading: "Historical project results",
      resultLabel: "Historical project result before my involvement",
      cardNote: "Project results from before my involvement",
    },
  ];
  for (const expected of cases) {
    const html = await readPage(expected.detail);
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
    assert.ok(description.includes(expected.metaPhrase), `${expected.detail} meta description`);
    const ogDescription =
      html.match(/<meta property="og:description" content="([^"]+)"/)?.[1] ?? "";
    assert.ok(ogDescription.includes(expected.metaPhrase), `${expected.detail} og:description`);
    assert.ok(html.includes(expected.heading), `${expected.detail} results heading`);
    assert.ok(html.includes(expected.resultLabel), `${expected.detail} result cards`);
  }
  for (const [path, note] of [
    ["/work/index.html", "Результаты проекта до моего участия"],
    ["/en/work/index.html", "Project results from before my involvement"],
  ]) {
    const listing = await readPage(path);
    assert.equal((listing.match(new RegExp(note, "g")) ?? []).length, 2, `${path} card notes`);
  }
});

test("project cards highlight the new measured results", async () => {
  for (const [path, phrases] of [
    [
      "/en/work/index.html",
      [
        "16 → 37 top-10 queries (×2.31)",
        "54 → 68 top-10 queries",
        "Top 5 AI recommendations for tracked rental scenarios in the New York area",
      ],
    ],
    [
      "/work/index.html",
      [
        "16 → 37 запросов в топ-10 (×2,31)",
        "54 → 68 запросов в топ-10",
        "Топ-5 рекомендаций ИИ по отслеживаемым сценариям аренды в регионе Нью-Йорка",
      ],
    ],
  ]) {
    const html = await readPage(path);
    for (const phrase of phrases) assert.ok(html.includes(phrase), `${path} shows ${phrase}`);
  }
});

test("measured results appear above the cover on Drivo, SBG and Slabshop pages", async () => {
  for (const localePath of ["/en/work/", "/work/"]) {
    for (const slug of ["drivo", "sbg", "slabshop"]) {
      const route = `${localePath}${slug}/index.html`;
      const html = await readPage(route);
      const results = html.indexOf('id="results-title"');
      const cover = html.indexOf('class="case-cover');
      assert.ok(results > 0, `${route} renders the results section`);
      assert.ok(cover > results, `${route} places results above the cover`);
    }
  }
});
