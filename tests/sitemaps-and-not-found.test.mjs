import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const read = (file) => readFileSync(file, "utf8");

test("builds localized 404 pages with the correct interface language and no indexing links", () => {
  const pages = [
    {
      file: "dist/404.html",
      locale: "ru",
      title: "404 — Страница не найдена",
      description:
        "Возможно, страница была перемещена или удалена. Вернитесь на главную или посмотрите мои кейсы.",
      links: ["/", "/work/"],
    },
    {
      file: "dist/en/404.html",
      locale: "en",
      title: "404 — Page not found",
      description:
        "This page may have been moved or removed. Return to the homepage or explore my case studies.",
      links: ["/en/", "/en/work/"],
    },
  ];

  for (const page of pages) {
    assert.ok(existsSync(page.file), `Missing ${page.file}`);
    const html = read(page.file);
    assert.match(html, new RegExp(`<html lang="${page.locale}"`));
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.ok(html.includes(page.title));
    assert.ok(html.includes(page.description));
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
    assert.doesNotMatch(html, /<link rel="canonical"|hreflang=/);
    for (const href of page.links)
      assert.ok(html.includes(`href="${href}"`), `${page.file}: ${href}`);
  }
  assert.equal(existsSync("dist/en/404/index.html"), false);
});

test("publishes every page in /sitemap.xml and retains legacy sitemap URLs", () => {
  const sitemap = read("dist/sitemap.xml");
  const index = read("dist/sitemap-index.xml");
  assert.match(index, /<sitemapindex\b[\s\S]*<\/sitemapindex>\s*$/);
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset\b[\s\S]*<\/urlset>\s*$/);

  const urls = [...sitemap.matchAll(/<url>\s*<loc>(https?:\/\/[^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  );
  assert.equal(urls.length, 24);
  assert.ok(urls.includes("/"));
  assert.ok(urls.includes("/en/"));
  assert.ok(urls.every((url) => !/(^|\/)(journal|rss\.xml|404)(\/|$)/.test(url)));
  assert.ok(existsSync("dist/sitemap-index.xml"));
  assert.ok(existsSync("dist/sitemap-0.xml"));

  const robots = read("dist/robots.txt");
  assert.match(robots, /Sitemap: https:\/\/portfolio\.kiryasov\.workers\.dev\/sitemap\.xml/);
});
