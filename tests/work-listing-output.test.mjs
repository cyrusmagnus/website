import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

const readPage = (path) => readFile(new URL(`../dist${path}`, import.meta.url), "utf8");

test("built EN and RU Work indexes render localized empty states without filters", async () => {
  const [english, russian] = await Promise.all([
    readPage("/en/work/index.html"),
    readPage("/work/index.html"),
  ]);

  assert.match(english, /There are no published SEO case studies yet\./);
  assert.match(russian, /Опубликованных SEO-кейсов пока нет\./);
  assert.match(english, /<html[^>]+lang="en"/);
  assert.match(russian, /<html[^>]+lang="ru"/);
  assert.doesNotMatch(english, /data-filter=|data-view=|data-work-item/);
  assert.doesNotMatch(russian, /data-filter=|data-view=|data-work-item/);
  assert.doesNotMatch(russian, /Halden|Juniper|Kiln|Kitebird|Lumio|Ostra|Tidewater|Veldt/);

  const [englishRoutes, russianRoutes] = await Promise.all([
    readdir(new URL("../dist/en/work", import.meta.url)),
    readdir(new URL("../dist/work", import.meta.url)),
  ]);
  assert.deepEqual(englishRoutes, ["index.html"]);
  assert.deepEqual(russianRoutes, ["index.html"]);
});

test("built Work indexes keep localized metadata and only their real language pair", async () => {
  const [english, russian] = await Promise.all([
    readPage("/en/work/index.html"),
    readPage("/work/index.html"),
  ]);

  assert.match(english, /<title>SEO Work \| Nikita Kiryasov<\/title>/);
  assert.match(russian, /<title>SEO-портфолио \| Никита Кирясов<\/title>/);
  assert.match(english, /Technical SEO, search analytics, and website optimization\./);
  assert.match(russian, /технического SEO, поисковой аналитики и оптимизации сайтов/);
  assert.match(english, /<meta property="og:locale" content="en_GB">/);
  assert.match(russian, /<meta property="og:locale" content="ru_RU">/);
  if (process.env.SITE_URL) {
    assert.match(english, /hreflang="en"/);
    assert.match(english, /hreflang="ru"/);
    assert.match(russian, /hreflang="en"/);
    assert.match(russian, /hreflang="ru"/);
  } else {
    assert.doesNotMatch(`${english}\n${russian}`, /hreflang=/);
  }
  assert.doesNotMatch(
    `${english}\n${russian}`,
    /lucenta\.xocoweb\.workers\.dev|example\.com|href="#"/,
  );
});
