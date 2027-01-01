import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { siteRoutes } from "../src/config/routes.ts";
import { journalIndexAlternatePaths } from "../src/lib/journal-routes.ts";

test("keeps the journal route table for preserved components while the public journal is closed", () => {
  assert.deepEqual(siteRoutes.journal, { en: "/en/journal/", ru: "/journal/" });
  assert.deepEqual(journalIndexAlternatePaths(1), siteRoutes.journal);
  assert.equal(journalIndexAlternatePaths(2), undefined);
  assert.equal(existsSync("src/pages/journal"), false);
  assert.equal(existsSync("src/pages/en/journal"), false);
  assert.equal(existsSync("src/pages/rss.xml.ts"), false);
  assert.equal(existsSync("src/pages/en/rss.xml.ts"), false);
});

test("redirects every public journal index and nested route to the work catalog", () => {
  const redirects = readFileSync("dist/_redirects", "utf8");
  for (const line of [
    "/journal/ /work/ 301",
    "/journal/* /work/ 301",
    "/en/journal/ /en/work/ 301",
    "/en/journal/* /en/work/ 301",
    "/ru/journal/ /work/ 301",
    "/ru/journal/* /work/ 301",
    "/rss.xml /work/ 301",
    "/en/rss.xml /en/work/ 301",
  ]) {
    assert.ok(redirects.includes(line), `Missing redirect ${line}`);
  }
});

const matchesRule = (pathname, rule) => {
  if (rule === pathname) return true;
  if (!rule.endsWith("/*")) return false;
  const prefix = rule.slice(0, -1);
  return pathname.startsWith(prefix) && pathname.length > prefix.length;
};

test("direct article, pagination, category, legacy and feed URLs are redirected", () => {
  const rules = readFileSync("dist/_redirects", "utf8")
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.split(" "));
  const targetFor = (pathname) => rules.find(([from]) => matchesRule(pathname, from))?.[1];
  const expected = {
    "/journal/": "/work/",
    "/journal/nedelya-zapuska/": "/work/",
    "/journal/2/": "/work/",
    "/journal/category/process/2/": "/work/",
    "/journal/rss.xml": "/work/",
    "/ru/journal/": "/work/",
    "/ru/journal/nedelya-zapuska/": "/work/",
    "/ru/journal/rss.xml": "/work/",
    "/en/journal/": "/en/work/",
    "/en/journal/what-a-good-launch-week/": "/en/work/",
    "/en/journal/2/": "/en/work/",
    "/en/journal/category/process/": "/en/work/",
    "/en/journal/rss.xml": "/en/work/",
    "/rss.xml": "/work/",
    "/ru/rss.xml": "/work/",
    "/en/rss.xml": "/en/work/",
  };
  for (const [pathname, target] of Object.entries(expected))
    assert.equal(targetFor(pathname), target, pathname);
});

test("no public journal pages are built", () => {
  assert.equal(existsSync("dist/journal"), false);
  assert.equal(existsSync("dist/en/journal"), false);
  assert.equal(existsSync("dist/rss.xml"), false);
  assert.equal(existsSync("dist/en/rss.xml"), false);
});

test(
  "the sitemap excludes the journal and RSS routes",
  { skip: !existsSync("dist/sitemap-0.xml") },
  () => {
    const sitemap = readFileSync("dist/sitemap-0.xml", "utf8");
    assert.doesNotMatch(sitemap, /\/(?:en\/)?journal\//);
    assert.doesNotMatch(sitemap, /rss\.xml/);
    assert.match(sitemap, /\/work\//);
    assert.match(sitemap, /\/en\/work\//);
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
  { skip: !existsSync("dist/index.html") },
  () => {
    const slugs = [
      "what-a-good-launch-week",
      "designing-for-motion-first",
      "inside-a-workshop-day",
      "kiln-one-year-on",
      "why-we-start-with-one-colour",
      "the-brief-we-wish-we-got",
    ];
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
  "no built page links to the journal or exposes an RSS discovery link",
  { skip: !existsSync("dist/index.html") },
  () => {
    const pages = readdirSync("dist", { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
      .map((entry) => join(entry.parentPath, entry.name));
    for (const page of pages) {
      const html = readFileSync(page, "utf8");
      assert.doesNotMatch(html, /href="[^"]*\/journal\//, `${page} links to the journal`);
      assert.doesNotMatch(html, /application\/rss\+xml/, `${page} has RSS discovery`);
    }
  },
);
