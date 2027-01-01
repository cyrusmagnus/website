import type { Locale } from "@/lib/i18n";

export const contactCopy = {
  en: {
    title: "Contact",
    description: "Get in touch with Nikita Kiryasov.",
    heading: "Contact",
    notice: "Get in touch.",
    telegramLabel: "Message on Telegram",
    emailLabel: "Send an email",
  },
  ru: {
    title: "Контакты",
    description: "Свяжитесь с Никитой Кирясовым.",
    heading: "Контакты",
    notice: "Связаться со мной",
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
