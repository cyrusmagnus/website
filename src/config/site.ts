import type { UiKey } from "@/i18n/utils";
import type { SiteRouteKey } from "@/config/routes";
import type { Locale } from "@/lib/i18n";
import { resolveProductionOrigin } from "./site-origin.ts";

const productionSiteUrl = resolveProductionOrigin(process.env.SITE_URL);

export const localeMetadata = {
  ru: { htmlLang: "ru", openGraphLocale: "ru_RU" },
  en: { htmlLang: "en", openGraphLocale: "en_GB" },
} satisfies Record<Locale, { htmlLang: string; openGraphLocale: string }>;

export const siteNames = {
  en: "Nikita Kiryasov",
  ru: "Никита Кирясов",
} satisfies Record<Locale, string>;

export const publicIdentity = {
  en: { name: siteNames.en, role: "Middle SEO Specialist" },
  ru: { name: siteNames.ru, role: "SEO-специалист (Middle)" },
} satisfies Record<Locale, { name: string; role: string }>;

export const siteConfig = {
  name: siteNames.en,
  /** Legal entity details have not been provided. */
  legalName: "",
  tagline: publicIdentity.en.role,
  /** Localized sentence under the logo in the footer. */
  summary: {
    en: "Personal SEO portfolio of Nikita Kiryasov, Middle SEO Specialist.",
    ru: "Личное SEO-портфолио Никиты Кирясова, SEO-специалиста (Middle).",
  } satisfies Record<Locale, string>,
  title: "Nikita Kiryasov — SEO Portfolio",
  description:
    "SEO portfolio of Nikita Kiryasov, Middle SEO Specialist: technical SEO, search analytics, international SEO, and GEO.",
  /** Approved production origin from SITE_URL; unset until the domain is selected. */
  siteUrl: productionSiteUrl,
  language: "ru" as const,
  dateLocale: "ru-RU",
  /** No approved social-card image; omit image metadata until a neutral asset is prepared. */
  socialImage: "",
  email: "kiryasovnikita0@gmail.com",
  action: { label: "Contact", href: "/contact/" },
  /** The short line beside the status dot in the header and hero. Leave empty to hide both. */
  availability: "",
  /** The contact form. It stays disabled until `enabled` is true and `action` is set. */
  contact: {
    enabled: false,
    action: "",
    method: "post",
  },
  studios: [] as {
    city: string;
    address: string[];
    phone: string;
    timeZone: string;
  }[],
  socials: [{ label: "Telegram", href: "https://t.me/nikita_kiryasov" }] as {
    label: string;
    href: string;
  }[],
};

export const siteSeoDefaults: Partial<Record<Locale, { title: string; description: string }>> = {
  en: { title: siteConfig.title, description: siteConfig.description },
  ru: {
    title: "Никита Кирясов — SEO-портфолио",
    description:
      "SEO-портфолио Никиты Кирясова, SEO-специалиста (Middle): техническое SEO, поисковая аналитика, международное SEO и GEO.",
  },
};

export interface NavLink {
  route: SiteRouteKey;
  labelKey: UiKey;
  anchor?: string;
}

export const navigation: NavLink[] = [
  { route: "work", labelKey: "nav.work" },
  { route: "expertise", labelKey: "nav.expertise" },
  { route: "about", labelKey: "nav.about" },
  { route: "contact", labelKey: "nav.contact" },
];

export interface NavColumn {
  titleKey: UiKey;
  links: NavLink[];
}

export const footerNavigation: NavColumn[] = [
  {
    titleKey: "nav.about",
    links: [
      { route: "work", labelKey: "nav.work" },
      { route: "about", labelKey: "nav.about" },
      { route: "contact", labelKey: "nav.contact" },
    ],
  },
  {
    titleKey: "nav.expertise",
    links: [{ route: "expertise", labelKey: "nav.expertise" }],
  },
];

/** The small links under the footer. */
export const legalNavigation: NavLink[] = [];
