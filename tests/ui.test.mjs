import assert from "node:assert/strict";
import test from "node:test";
import { LOCALES } from "../src/lib/i18n.ts";
import { UI_TRANSLATIONS } from "../src/i18n/ui.ts";
import { getUiText } from "../src/i18n/utils.ts";

test("provides a complete dictionary for every configured locale", () => {
  assert.deepEqual(Object.keys(UI_TRANSLATIONS).sort(), [...LOCALES].sort());

  const englishKeys = Object.keys(UI_TRANSLATIONS.en).sort();
  for (const locale of LOCALES) {
    assert.deepEqual(Object.keys(UI_TRANSLATIONS[locale]).sort(), englishKeys);
    assert.ok(Object.values(UI_TRANSLATIONS[locale]).every((text) => text.trim().length > 0));
  }
});

test("returns the selected locale without cross-language fallback", () => {
  assert.equal(getUiText("en", "nav.work"), "Work");
  assert.equal(getUiText("ru", "nav.work"), "Кейсы");
  assert.notEqual(getUiText("en", "nav.work"), getUiText("ru", "nav.work"));
});

test("throws clearly for unknown runtime keys or locales", () => {
  assert.throws(() => getUiText("ru", "nav.__proto__"), /Unknown UI translation key/);
  assert.throws(() => getUiText("fr", "nav.work"), /Unsupported UI locale/);
});
