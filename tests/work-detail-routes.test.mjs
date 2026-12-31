import assert from "node:assert/strict";
import test from "node:test";
import {
  buildWorkRouteManifest,
  localizedWorkReference,
  workAlternatePaths,
  normalizeWorkSlug,
  translatedWork,
  workPathFor,
} from "../src/lib/work-routes.ts";

const work = (locale, translationKey, slug, id = `${locale}-${translationKey}`, draft = false) => ({
  id,
  data: { locale, translationKey, slug, draft },
});

test("normalizes work slugs and keeps locale prefixes deterministic", () => {
  assert.equal(normalizeWorkSlug("  Case Study  "), "case-study");
  assert.equal(workPathFor(work("en", "alpha", "alpha")), "/en/work/alpha/");
  assert.equal(workPathFor(work("ru", "alpha", "keis-alpha")), "/work/keis-alpha/");
});

test("generates both locale routes for a published translation pair", () => {
  const english = work("en", "alpha", "alpha");
  const russian = work("ru", "alpha", "keis-alpha");
  const paired = buildWorkRouteManifest([english, russian]);
  assert.deepEqual(
    paired.map(({ path }) => path),
    ["/en/work/alpha/", "/work/keis-alpha/"],
  );
  assert.equal(
    translatedWork(
      english,
      paired.map(({ item }) => item),
      "ru",
    ),
    russian,
  );
});

test("rejects a published case with a missing or draft translation", () => {
  const english = work("en", "alpha", "alpha");
  assert.throws(() => buildWorkRouteManifest([english]), /missing ru/);
  assert.throws(
    () => buildWorkRouteManifest([english, work("ru", "alpha", "alfa", "ru-alpha", true)]),
    /missing ru/,
  );
  assert.equal(translatedWork(english, [english], "ru"), undefined);
});

test("links translations by stable key rather than slug", () => {
  const english = work("en", "same-project", "english-slug");
  const russian = work("ru", "same-project", "russian-slug");
  assert.equal(translatedWork(english, [english, russian], "ru"), russian);
  assert.deepEqual(workAlternatePaths(russian, [english, russian]), {
    en: "/en/work/english-slug/",
    ru: "/work/russian-slug/",
  });
});

test("does not generate alternates for missing translations or draft routes", () => {
  const english = work("en", "same-project", "english-slug");
  const russianDraft = work("ru", "same-project", "russian-slug", "ru-same-project", true);
  const englishDraft = work("en", "same-project", "english-slug", "en-same-project", true);
  assert.equal(workAlternatePaths(english, [english]), undefined);
  assert.equal(workAlternatePaths(english, [english, russianDraft]), undefined);
  assert.equal(
    workAlternatePaths(englishDraft, [englishDraft, work("ru", "same-project", "russian-slug")]),
    undefined,
  );
});

test("rejects duplicate locale routes and duplicate translation entries", () => {
  assert.throws(
    () => buildWorkRouteManifest([work("en", "alpha", "same"), work("en", "beta", "same")]),
    /Duplicate work route/,
  );
  assert.throws(
    () => buildWorkRouteManifest([work("en", "alpha", "one"), work("en", "alpha", "two")]),
    /Duplicate work translation/,
  );
});

test("resolves work references to the requested published locale", () => {
  const englishDraft = work("en", "shared-case", "en-case", "en-case", true);
  const russian = work("ru", "shared-case", "ru-case");
  assert.equal(localizedWorkReference(englishDraft, [englishDraft, russian], "ru"), russian);
  assert.equal(localizedWorkReference(russian, [englishDraft, russian], "en"), undefined);
});

test("does not expose draft fixtures", () => {
  const draft = work("ru", "draft-project", "draft-project", "ru-draft", true);
  assert.deepEqual(buildWorkRouteManifest([draft]), []);
  assert.equal(
    translatedWork(work("en", "draft-project", "draft-project"), [draft], "ru"),
    undefined,
  );
});
