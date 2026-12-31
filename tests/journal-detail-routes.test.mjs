import assert from "node:assert/strict";
import test from "node:test";
import {
  buildJournalRouteManifest,
  journalAlternatePaths,
  journalPathFor,
  translatedJournal,
  relatedJournalEntries,
} from "../src/lib/journal-routes.ts";

const entry = (
  locale,
  translationKey,
  slug,
  id = `${locale}-${translationKey}`,
  draft = false,
  category = "process",
) => ({
  id,
  data: { locale, translationKey, slug, draft, category },
});

test("generates localized Journal detail routes with English under /en/", () => {
  const english = entry("en", "launch-week", "launch-week");
  const russian = entry("ru", "launch-week", "nedelya-zapuska");
  assert.equal(journalPathFor(english), "/en/journal/launch-week/");
  assert.equal(journalPathFor(russian), "/journal/nedelya-zapuska/");
  assert.deepEqual(
    buildJournalRouteManifest([english, russian]).map(({ path }) => path),
    ["/en/journal/launch-week/", "/journal/nedelya-zapuska/"],
  );
});

test("pairs translations by translationKey, not matching slugs", () => {
  const english = entry("en", "launch-week", "launch-week");
  const russian = entry("ru", "launch-week", "nedelya-zapuska");
  assert.equal(translatedJournal(english, [english, russian], "ru"), russian);
  assert.equal(translatedJournal(english, [english], "ru"), undefined);
  assert.deepEqual(journalAlternatePaths(russian, [english, russian]), {
    en: "/en/journal/launch-week/",
    ru: "/journal/nedelya-zapuska/",
  });
});

test("rejects duplicate locale keys and URL collisions", () => {
  assert.throws(
    () => buildJournalRouteManifest([entry("en", "one", "same"), entry("en", "two", "same")]),
    /Duplicate journal route/,
  );
  assert.throws(
    () => buildJournalRouteManifest([entry("en", "one", "one"), entry("en", "one", "two")]),
    /Duplicate journal translation/,
  );
});

test("excludes drafts and missing translations", () => {
  const english = entry("en", "launch-week", "launch-week");
  const draftRussian = entry("ru", "launch-week", "nedelya-zapuska", "ru-draft", true);
  assert.deepEqual(
    buildJournalRouteManifest([english, draftRussian]).map(({ path }) => path),
    ["/en/journal/launch-week/"],
  );
  assert.equal(translatedJournal(english, [english, draftRussian], "ru"), undefined);
  assert.equal(journalAlternatePaths(english, [english, draftRussian]), undefined);
  const draftEnglish = entry("en", "launch-week", "launch-week", "en-draft", true);
  assert.equal(
    journalAlternatePaths(draftEnglish, [
      draftEnglish,
      entry("ru", "launch-week", "nedelya-zapuska"),
    ]),
    undefined,
  );
});

test("related entries stay in the current locale and exclude the current article", () => {
  const current = entry("ru", "current", "tekushaya", "ru-current", false, "craft");
  const sameLocale = entry("ru", "other", "drugaya", "ru-other", false, "craft");
  const english = entry("en", "english", "english", "en-english", false, "craft");
  const draft = entry("ru", "draft", "draft", "ru-draft", true, "craft");
  assert.deepEqual(relatedJournalEntries(current, [current, sameLocale, english, draft]), [
    sameLocale,
  ]);
});
