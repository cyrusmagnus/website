import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { siteRoutes } from "../src/config/routes.ts";
import { journalIndexAlternatePaths } from "../src/lib/journal-routes.ts";

test("maps the Insights index to its existing Russian counterpart", () => {
  assert.deepEqual(siteRoutes.journal, { en: "/en/journal/", ru: "/journal/" });
  assert.deepEqual(journalIndexAlternatePaths(1), siteRoutes.journal);
  assert.equal(journalIndexAlternatePaths(2), undefined);
  assert.equal(existsSync("src/pages/journal/index.astro"), true);
  assert.equal(existsSync("src/pages/en/journal/[...page].astro"), true);
});

test(
  "keeps the Russian Insights archive empty and server-rendered until translated entries exist",
  { skip: !existsSync("dist/journal/index.html") },
  () => {
    const html = readFileSync("dist/journal/index.html", "utf8");
    assert.match(html, /<html lang="ru"/);
    assert.match(html, /<title>Материалы \| Никита Кирясов<\/title>/);
    assert.match(html, /<h1\b[^>]*>[\s\S]*?Материалы[\s\S]*?<\/h1>/);
    assert.match(html, /Пока нет материалов/);
    assert.match(html, /SEO/);
    assert.match(html, /og:title/);
    assert.match(html, /og:description/);
    assert.doesNotMatch(html, /a-good-launch-week|design-for-motion-first|inside-a-workshop-day/);
    assert.doesNotMatch(html, /href="\/ru\/journal\/category\//);
    assert.equal(existsSync("dist/journal/2/index.html"), false);
  },
);

test(
  "keeps the English Insights empty state in static HTML",
  { skip: !existsSync("dist/en/journal/index.html") },
  () => {
    const html = readFileSync("dist/en/journal/index.html", "utf8");
    assert.match(html, /<html lang="en"/);
    assert.match(html, /<h1\b[^>]*>[\s\S]*?Insights[\s\S]*?<\/h1>/);
    assert.match(html, /No insights published yet\./);
  },
);

test("all six Journal demo entries remain in the collection as drafts", () => {
  const demo = [
    ["a-good-launch-week", "what-a-good-launch-week"],
    ["design-for-motion-first", "designing-for-motion-first"],
    ["inside-a-workshop-day", "inside-a-workshop-day"],
    ["kiln-one-year-on", "kiln-one-year-on"],
    ["start-with-one-colour", "why-we-start-with-one-colour"],
    ["the-brief-we-wish-we-got", "the-brief-we-wish-we-got"],
  ];
  for (const [folder, slug] of demo) {
    const source = readFileSync(`src/content/journal/${folder}/index.md`, "utf8");
    assert.match(source, /^draft: true$/m, folder);
    assert.match(source, new RegExp(`^slug: ${slug}$`, "m"), folder);
  }
});

test(
  "all six demo articles have no public routes or references",
  { skip: !existsSync("dist/journal/index.html") },
  () => {
    const slugs = [
      "what-a-good-launch-week",
      "designing-for-motion-first",
      "inside-a-workshop-day",
      "kiln-one-year-on",
      "why-we-start-with-one-colour",
      "the-brief-we-wish-we-got",
    ];
    for (const slug of slugs) {
      assert.equal(existsSync(`dist/journal/${slug}/index.html`), false, slug);
    }
    const publicFiles = readdirSync("dist", { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.(?:html|xml)$/.test(entry.name))
      .map((entry) => readFileSync(join(entry.parentPath, entry.name), "utf8"));
    for (const slug of slugs) {
      assert.equal(
        publicFiles.some((content) => content.includes(slug)),
        false,
        slug,
      );
    }
  },
);

test(
  "does not emit empty Insights categories or duplicate first pages",
  { skip: !existsSync("dist/en/journal/index.html") },
  () => {
    assert.equal(existsSync("dist/en/journal/2/index.html"), false);
    assert.equal(existsSync("dist/journal/category/process/2/index.html"), false);
    assert.equal(existsSync("dist/journal/category/craft/2/index.html"), false);
    assert.equal(existsSync("dist/journal/category/studio/2/index.html"), false);
    assert.equal(existsSync("dist/journal/2/index.html"), false);
  },
);
