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
    facts: ["1,275", "18 duplicates", "1,257", "29-topic", "5× increase", "2 to 11", "5 of 216"],
  },
  {
    file: "src/content/work/flametree-ru/index.md",
    locale: "ru",
    key: "flametree",
    route: "/work/flametree/",
    source: "https://pickles.team/cases/flametree",
    facts: ["1 275", "18 дублей", "1 257", "29 тем", "пятикратный рост", "с 2 до 11", "5 из 216"],
  },
  {
    file: "src/content/work/frostix/index.mdx",
    locale: "en",
    key: "frostix",
    route: "/en/work/frostix/",
    source: "https://pickles.team/en/cases/frostix-geo",
    facts: ["42-point", "29% of 226", "1,962", "61 orders", "341 sessions", "551 sessions"],
  },
  {
    file: "src/content/work/frostix-ru/index.mdx",
    locale: "ru",
    key: "frostix",
    route: "/work/frostix/",
    source: "https://pickles.team/cases/frostix-geo",
    facts: ["42-пунктовый", "29% из 226", "1 962", "61 заказ", "341 сессия", "551 сессия"],
  },
  {
    file: "src/content/work/drivo/index.md",
    locale: "en",
    key: "drivo",
    route: "/en/work/drivo/",
    source: "https://pickles.team/en/cases/drivo-geo",
    facts: ["2025–2026", "500 prompts", "more than 50 pages", "$5,000", "700 visits"],
  },
  {
    file: "src/content/work/drivo-ru/index.md",
    locale: "ru",
    key: "drivo",
    route: "/work/drivo/",
    source: "https://pickles.team/cases/drivo-geo",
    facts: ["2025–2026", "500 промптов", "более 50 страниц", "$5 000", "700 визитов"],
  },
];

const routeFile = (route) => path.join("dist", route.slice(1), "index.html");

test("Pickles source cases are paired, cited, and kept out of production routes", () => {
  for (const entry of entries) {
    const content = readFileSync(entry.file, "utf8");
    assert.match(content, new RegExp(`^locale: ${entry.locale}$`, "m"), entry.file);
    assert.match(content, new RegExp(`^translationKey: ${entry.key}$`, "m"), entry.file);
    assert.match(content, /^draft: true$/m, `${entry.file} stays a draft`);
    assert.ok(content.includes(entry.source), `${entry.file} links to its localized source`);
    for (const fact of entry.facts)
      assert.ok(content.includes(fact), `${entry.file} retains ${fact}`);
    assert.equal(existsSync(routeFile(entry.route)), false, `${entry.route} is not built`);
  }
});
