import type { Locale } from "@/lib/i18n";

export const contactCopy = {
  en: {
    title: "Contact",
    description: "Public contact details for Nikita Kiryasov have not been provided.",
    heading: "Contact",
    notice: "A public contact channel has not been provided yet.",
    emailLabel: "Email",
  },
  ru: {
    title: "Контакты",
    description: "Публичные контактные данные Никиты Кирясова пока не указаны.",
    heading: "Контакты",
    notice: "Публичный способ связи пока не указан.",
    emailLabel: "Электронная почта",
  },
} satisfies Record<
  Locale,
  {
    title: string;
    description: string;
    heading: string;
    notice: string;
    emailLabel: string;
  }
>;
