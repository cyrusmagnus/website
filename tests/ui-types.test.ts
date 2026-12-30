import { getUiText, type UiKey } from "../src/i18n/utils.ts";
import type { Locale } from "../src/lib/i18n.ts";

const locale: Locale = "ru";
const key: UiKey = "nav.work";
getUiText(locale, key);

// @ts-expect-error Unknown translation keys are rejected by TypeScript.
const unknownKey: UiKey = "nav.unknown";
// @ts-expect-error The lookup API only accepts dictionary keys.
getUiText("en", "nav.unknown");
// @ts-expect-error The lookup API only accepts configured locales.
getUiText("fr", "nav.work");
void unknownKey;
