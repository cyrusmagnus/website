import type { Locale } from "@/lib/i18n";

export const contactCopy = {
  en: {
    title: "Contact",
    description: "Contact Nikita Kiryasov to discuss an SEO project.",
    heading: "Contact",
    notice: "Get in touch to discuss an SEO project.",
    telegramLabel: "Message on Telegram",
    emailLabel: "Send an email",
  },
  ru: {
    title: "Контакты",
    description: "Свяжитесь с Никитой Кирясовым, чтобы обсудить SEO-проект.",
    heading: "Контакты",
    notice: "Свяжитесь со мной, чтобы обсудить SEO-проект",
    telegramLabel: "Написать в Telegram",
    emailLabel: "Написать на почту",
  },
} satisfies Record<
  Locale,
  {
    title: string;
    description: string;
    heading: string;
    notice: string;
    telegramLabel: string;
    emailLabel: string;
  }
>;
