import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const entries = [
  {
    file: "src/content/work/flametree/index.md",
    locale: "en",
    key: "flametree",
    route: "/en/work/flametree/",
    source: "https://pickles.team/en/cases/flametree",
    facts: [
      "83 legacy documentation URLs",
      "64 returned 404",
      "19 redirected",
      "183 documentation addresses",
      "1,275",
      "18 duplicates",
      "1,257",
      "5× AI traffic",
      "2 to 11",
      "5 of 216",
    ],
    attribution: "Nikita participated in Pickles SEO projects",
  },
  {
    file: "src/content/work/flametree-ru/index.md",
    locale: "ru",
    key: "flametree",
    route: "/work/flametree/",
    source: "https://pickles.team/cases/flametree",
    facts: [
      "83 проблемных",
      "64 возвращали 404",
      "19 перенаправлялись",
      "183 адреса документации",
      "1 275",
      "18 дублей",
      "1 257",
      "Пятикратный рост",
      "с 2 до 11",
      "5 из 216",
    ],
    attribution: "Никита участвовал в SEO-проектах Pickles",
  },
  {
    file: "src/content/work/frostix/index.mdx",
    locale: "en",
    key: "frostix",
    route: "/en/work/frostix/",
    source: "https://pickles.team/en/cases/frostix-geo",
    facts: [
      "42-point",
      "about 300",
      "About 60% AI visibility",
      "29% of 226",
      "1,962 sessions",
      "61 attributed orders",
      "341 sessions",
      "551 sessions",
    ],
    attribution: "Nikita participated in Pickles SEO projects",
  },
  {
    file: "src/content/work/frostix-ru/index.mdx",
    locale: "ru",
    key: "frostix",
    route: "/work/frostix/",
    source: "https://pickles.team/cases/frostix-geo",
    facts: [
      "42-пунктовый",
      "300",
      "Около 60% видимости",
      "29% из 226",
      "1 962 сессии",
      "61 атрибутированный заказ",
      "341 сессия",
      "551 сессия",
    ],
    attribution: "Никита участвовал в SEO-проектах Pickles",
  },
  {
    file: "src/content/work/drivo/index.md",
    locale: "en",
    key: "drivo",
    route: "/en/work/drivo/",
    source: "https://pickles.team/en/cases/drivo-geo",
    facts: [
      "25,000+ new links and mentions",
      "since 2023",
      "500 prompts",
      "50+ pages",
      "Top 5 AI recommendations",
      "About 700 AI-assistant visits/month",
      "70 in 2023",
      "1,750 in 2026",
    ],
    attribution: "Nikita participated in Pickles SEO projects",
  },
  {
    file: "src/content/work/drivo-ru/index.md",
    locale: "ru",
    key: "drivo",
    route: "/work/drivo/",
    source: "https://pickles.team/cases/drivo-geo",
    facts: [
      "25 000 новыми ссылками",
      "С 2023 года",
      "500 промптов",
      "более 50 страниц",
      "Топ-5 рекомендаций ИИ",
      "700 визитов в месяц",
      "70 в 2023 году",
      "1 750 в 2026 году",
    ],
    attribution: "Никита участвовал в SEO-проектах Pickles",
  },
];

const routeFile = (route) => path.join("dist", route.slice(1), "index.html");

test("the public content plan contains no active client-table links", () => {
  const contentPlan = readFileSync("docs/content-plan.md", "utf8");
  assert.doesNotMatch(contentPlan, /https?:\/\/docs\.google\.com\//i);
});

test("Pickles source cases are paired, cited, and kept out of production routes", () => {
  for (const entry of entries) {
    const content = readFileSync(entry.file, "utf8");
    assert.match(content, new RegExp(`^locale: ${entry.locale}$`, "m"), entry.file);
    assert.match(content, new RegExp(`^translationKey: ${entry.key}$`, "m"), entry.file);
    assert.match(content, /^draft: true$/m, `${entry.file} stays a draft`);
    assert.ok(content.includes(entry.source), `${entry.file} links to its localized source`);
    for (const fact of entry.facts)
      assert.ok(content.includes(fact), `${entry.file} retains ${fact}`);
    assert.equal(
      content.split(entry.attribution).length - 1,
      1,
      `${entry.file} attributes team work once`,
    );
    assert.equal(existsSync(routeFile(entry.route)), false, `${entry.route} is not built`);
  }
});
