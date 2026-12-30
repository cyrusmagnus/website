import { isLocale, type Locale } from "../lib/i18n.ts";
import { UI_TRANSLATIONS, type UiKey } from "./ui.ts";

export type { UiKey } from "./ui.ts";

export function getUiText(locale: Locale, key: UiKey): string {
  if (!isLocale(locale)) {
    throw new RangeError(`Unsupported UI locale: ${locale}`);
  }

  const dictionary = UI_TRANSLATIONS[locale];
  if (!Object.hasOwn(dictionary, key)) {
    throw new RangeError(`Unknown UI translation key: ${key}`);
  }

  return dictionary[key];
}
