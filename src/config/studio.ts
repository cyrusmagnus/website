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
      "Professional SEO experience across Pickles, SEO Team, WebBooster, and Web2, covering technical SEO, analytics, and automation.",
    heading: "About",
    label: "Professional profile",
    portraitAlt: "Portrait of Nikita Kiryasov",
    intro:
      "I combine technical and on-page SEO, search analysis, and automation to help teams identify priorities and check implementations.",
    experienceTitle: "Professional experience",
    experience: [
      {
        company: "Pickles team",
        period: "Current",
        text: "International projects across the United States, Germany, and the CIS in car rental, e-commerce, and service aggregators. Technical and on-page SEO, SERP analysis, AEO/GEO, analytics, and Python automation.",
      },
      {
        company: "SEO Team",
        period: "Previous experience",
        text: "iGaming projects targeting highly competitive queries and multilingual markets. Keyword research, URL structure, technical audits, structured data, and implementation monitoring.",
      },
      {
        company: "WebBooster",
        period: "June–August 2026",
        text: "Technical and product audits, traffic-drop diagnostics, keyword research, task briefs, and implementation checks.",
      },
      {
        company: "Web2",
        period: "September 2020–September 2021",
        text: "Local SEO, promotion in Yandex and Google, keyword research, and on-page optimization.",
      },
    ],
    toolsTitle: "Tools by work area",
    toolGroups: [
      { title: "Analytics", items: ["Google Search Console", "GA4", "Yandex Metrica"] },
      { title: "Technical audits", items: ["SEO crawlers"] },
      { title: "Semantics and competitor analysis", items: ["Keyword research", "SERP analysis"] },
      { title: "Rank monitoring", items: ["Rank tracking tools"] },
      { title: "Automation", items: ["Python"] },
    ],
    expertiseLink: "Explore expertise",
    workLink: "View case studies",
  },
  ru: {
    name: "Никита Кирясов",
    role: "SEO-специалист",
    title: "Обо мне",
    description:
      "Профессиональный опыт в Pickles, SEO Team, WebBooster и Web2: техническое SEO, аналитика, исследование семантики и автоматизация.",
    heading: "Обо мне",
    label: "Профессиональный профиль",
    portraitAlt: "Портрет Никиты Кирясова",
    intro:
      "Соединяю техническое и on-page SEO, анализ поисковой выдачи и автоматизацию, чтобы помогать командам определять приоритеты и проверять внедрения.",
    experienceTitle: "Профессиональный опыт",
    experience: [
      {
        company: "Команда Pickles",
        period: "Текущий опыт",
        text: "Международные проекты для США, Германии и стран СНГ: аренда автомобилей, e-commerce и агрегаторы услуг. Техническое и on-page SEO, анализ SERP, AEO/GEO, аналитика и автоматизация на Python.",
      },
      {
        company: "SEO Team",
        period: "Предыдущий опыт",
        text: "iGaming-проекты с высококонкурентными запросами и многоязычными рынками. Сбор семантики, структура URL, технический аудит, микроразметка и контроль внедрения.",
      },
      {
        company: "WebBooster",
        period: "Июнь — август 2026",
        text: "Технические и продуктовые аудиты, диагностика падений трафика, сбор семантики, подготовка ТЗ и проверка внедрения.",
      },
      {
        company: "Web2",
        period: "Сентябрь 2020 — сентябрь 2021",
        text: "Локальное SEO, продвижение в Яндексе и Google, сбор семантики и on-page-оптимизация.",
      },
    ],
    toolsTitle: "Инструменты по направлениям",
    toolGroups: [
      { title: "Аналитика", items: ["Google Search Console", "GA4", "Яндекс Метрика"] },
      { title: "Технический аудит", items: ["SEO-краулеры"] },
      { title: "Семантика и анализ конкурентов", items: ["Сбор семантики", "Анализ SERP"] },
      { title: "Мониторинг позиций", items: ["Сервисы отслеживания позиций"] },
      { title: "Автоматизация", items: ["Python"] },
    ],
    expertiseLink: "Экспертиза",
    workLink: "Кейсы",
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
    portraitAlt: string;
    intro: string;
    experienceTitle: string;
    experience: { company: string; period: string; text: string }[];
    toolsTitle: string;
    toolGroups: { title: string; items: string[] }[];
    expertiseLink: string;
    workLink: string;
  }
>;
