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
  "built feeds contain only their locale and exclude drafts",
  { skip: !existsSync("dist/rss.xml") || !existsSync("dist/en/rss.xml") },
  () => {
    const en = readFileSync("dist/en/rss.xml", "utf8");
    const ru = readFileSync("dist/rss.xml", "utf8");
    assert.match(en, /<title>Nikita Kiryasov — Insights<\/title>/);
    assert.match(ru, /<title>Никита Кирясов — Материалы<\/title>/);
    assert.match(en, /<language>en-GB<\/language>/);
    assert.match(ru, /<language>ru-RU<\/language>/);
    assert.doesNotMatch(ru, /<item>/);
    assert.doesNotMatch(en, /draft/i);
    assert.doesNotMatch(
      en,
      /what-a-good-launch-week|designing-for-motion-first|inside-a-workshop-day/,
    );
    assert.doesNotMatch(en, /<author>Nikita Kiryasov<\/author>/i);
  },
);

test(
  "built page discovery uses the matching localized feed",
  { skip: !existsSync("dist/en/journal/index.html") || !existsSync("dist/journal/index.html") },
  () => {
    const en = readFileSync("dist/en/journal/index.html", "utf8");
    const ru = readFileSync("dist/journal/index.html", "utf8");
    const enFeed = en.match(
      /<link rel="alternate" type="application\/rss\+xml"[^>]+href="([^"]+)"/,
    )?.[1];
    const ruFeed = ru.match(
      /<link rel="alternate" type="application\/rss\+xml"[^>]+href="([^"]+)"/,
    )?.[1];
    const origin = process.env.SITE_URL?.replace(/\/$/, "");
    assert.equal(enFeed, origin ? `${origin}/en/rss.xml` : "/en/rss.xml");
    assert.equal(ruFeed, origin ? `${origin}/rss.xml` : "/rss.xml");
  },
);
