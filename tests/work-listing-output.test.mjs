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
      assert.match(detail, /<link rel="canonical"/);
      assert.match(detail, /hreflang="en"/);
      assert.match(detail, /hreflang="ru"/);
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
