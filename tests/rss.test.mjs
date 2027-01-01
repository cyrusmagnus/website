import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { feedItemUrl, feedPath } from "../src/lib/rss-utils.ts";
import { buildJournalRouteManifest } from "../src/lib/journal-routes.ts";

test("uses independent localized feed paths", () => {
  assert.equal(feedPath("en"), "/en/rss.xml");
  assert.equal(feedPath("ru"), "/rss.xml");
});

test("a published fixture still gets a detail route and RSS item URL", () => {
  const published = {
    id: "fixture-en",
    data: {
      locale: "en",
      translationKey: "fixture-article",
      slug: "fixture-article",
      draft: false,
    },
  };
  const [route] = buildJournalRouteManifest([published]);
  assert.equal(route.path, "/en/journal/fixture-article/");
  assert.equal(
    feedItemUrl("https://portfolio.dev", route.path),
    "https://portfolio.dev/en/journal/fixture-article/",
  );
});

test("forms absolute article URLs with localized slugs", () => {
  assert.equal(
    feedItemUrl("https://portfolio.dev", "/en/journal/launch-week/"),
    "https://portfolio.dev/en/journal/launch-week/",
  );
  assert.equal(
    feedItemUrl("https://portfolio.dev", "/journal/nedelya-zapuska/"),
    "https://portfolio.dev/journal/nedelya-zapuska/",
  );
});

test(
  "the public journal is closed: no feeds or RSS discovery are published",
  { skip: !existsSync("dist/index.html") },
  () => {
    assert.equal(existsSync("dist/rss.xml"), false);
    assert.equal(existsSync("dist/en/rss.xml"), false);
    const home = readFileSync("dist/index.html", "utf8");
    assert.doesNotMatch(home, /application\/rss\+xml/);
    const en = readFileSync("dist/en/index.html", "utf8");
    assert.doesNotMatch(en, /application\/rss\+xml/);
  },
);
