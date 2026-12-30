import type { Locale } from "@/lib/i18n";

export const approach = [
  {
    title: "Listen",
    text: "A week with your team, your customers and your competitors. We leave with one sentence everyone agrees on.",
  },
  {
    title: "Distil",
    text: "Strategy, name and narrative on two pages. If it needs a deck to explain, it is not ready yet.",
  },
  {
    title: "Make",
    text: "Identity, digital, packaging and campaign, designed together so every touchpoint sounds like the same voice.",
  },
  {
    title: "Launch",
    text: "We ship it, show up for it and stay on for ninety days to fix what real customers find.",
  },
];

export const profile = {
  en: {
    name: "Nikita Kiryasov",
    role: "SEO Specialist",
    title: "About",
    description:
      "Nikita Kiryasov is an SEO Specialist focused on technical SEO, search analytics, and website optimization.",
    heading: "About",
    label: "Personal SEO portfolio",
    areasTitle: "Areas of work",
    areas: ["Technical SEO", "Search analytics", "Website optimization"],
    approachTitle: "Approach",
    approach:
      "A practical focus on technical audits, search data analysis, prioritizing issues, and checking changes.",
    expertiseLink: "Explore expertise",
    workLink: "View work",
  },
  ru: {
    name: "Никита Кирясов",
    role: "SEO-специалист",
    title: "Обо мне",
    description:
      "Никита Кирясов — SEO-специалист. Основные направления: техническое SEO, поисковая аналитика и оптимизация сайтов.",
    heading: "Обо мне",
    label: "Личное SEO-портфолио",
    areasTitle: "Направления работы",
    areas: ["Техническое SEO", "Поисковая аналитика", "Оптимизация сайтов"],
    approachTitle: "Подход к SEO",
    approach:
      "Практический фокус: технический аудит, анализ поисковых данных, определение приоритетов и проверка изменений.",
    expertiseLink: "Посмотреть экспертизу",
    workLink: "Смотреть проекты",
  },
} satisfies Record<
  Locale,
  {
    name: string;
    role: string;
    title: string;
    description: string;
    heading: string;
    label: string;
    areasTitle: string;
    areas: string[];
    approachTitle: string;
    approach: string;
    expertiseLink: string;
    workLink: string;
  }
>;
