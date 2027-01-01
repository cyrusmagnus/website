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
    role: "Middle SEO Specialist",
    title: "About",
    description:
      "Career and profile of Nikita Kiryasov, Middle SEO Specialist: technical SEO, search analytics, international SEO, and GEO/AEO.",
    heading: "About",
    label: "Professional profile",
    portraitAlt: "Portrait of Nikita Kiryasov",
    intro:
      "I combine technical and on-page SEO, search analysis, and automation to help teams identify priorities and check implementations.",
    experienceTitle: "Career timeline",
    experienceNote:
      "Pickles team is my main role. WebBooster and SEO Team ran in parallel with it, so the overlapping periods are not summed into total experience.",
    growthNote:
      "Junior SEO Specialist at Web2 in 2020–2021, then Middle SEO Specialist on Pickles team projects since October 2025.",
    experience: [
      {
        company: "Web2",
        role: "Junior SEO Specialist",
        period: "September 2020 — September 2021",
        employment: "Early career",
        text: "Local SEO, promotion in Yandex and Google, keyword research, and on-page optimization.",
      },
      {
        company: "Pickles team",
        role: "Middle SEO Specialist",
        period: "October 2025 — present",
        employment: "Main role",
        current: true,
        text: "International projects for the United States, Germany, and the CIS: car rental, e-commerce, B2B catalogs, and service aggregators. Technical and on-page SEO, SERP analysis, GEO/AEO, analytics, and Python automation.",
      },
      {
        company: "WebBooster",
        role: "Middle SEO Specialist / SEO Analyst",
        period: "June — August 2026",
        employment: "Parallel role",
        text: "Technical and product audits, traffic-drop diagnostics, keyword research, task briefs, and implementation checks.",
      },
      {
        company: "SEO Team",
        role: "Middle SEO Specialist (iGaming)",
        period: "August 2026 — present",
        employment: "Parallel role",
        current: true,
        text: "iGaming projects targeting highly competitive queries and multilingual markets: keyword research, URL structure, technical audits, structured data, and implementation monitoring.",
      },
    ],
    specializationsTitle: "Specialisations",
    specializations: [
      {
        id: "technical-seo",
        title: "Technical SEO",
        text: "Indexing, hreflang, canonical, redirects, and technical audits.",
      },
      {
        id: "search-analytics",
        title: "Search analytics",
        text: "Search Console, GA4, Yandex Metrica, search visibility, and traffic diagnostics.",
      },
      {
        id: "international-seo",
        title: "International SEO",
        text: "Multilingual and multi-market sites: language versions, demand structure, and local pages.",
      },
      {
        id: "geo",
        title: "GEO / AEO",
        text: "Prompt research, AI answer visibility, and tracking visits from AI assistants.",
      },
    ],
    toolsTitle: "Tools by work area",
    toolGroups: [
      {
        title: "Analytics and webmaster tools",
        items: ["Google Search Console", "GA4", "Yandex Metrica", "Yandex Webmaster"],
      },
      { title: "Technical audits", items: ["Screaming Frog"] },
      { title: "Semantics and competitors", items: ["Ahrefs", "Semrush", "Serpstat"] },
      { title: "Rankings and visibility", items: ["Topvisor", "Arsenkin Tools"] },
      { title: "Automation", items: ["Python"] },
    ],
    expertiseLink: "Explore expertise",
    workLink: "View case studies",
  },
  ru: {
    name: "Никита Кирясов",
    role: "SEO-специалист (Middle)",
    title: "Обо мне",
    description:
      "Карьера и профиль Никиты Кирясова, SEO-специалиста (Middle): техническое SEO, поисковая аналитика, международное SEO и GEO/AEO.",
    heading: "Обо мне",
    label: "Профессиональный профиль",
    portraitAlt: "Портрет Никиты Кирясова",
    intro:
      "Соединяю техническое и on-page SEO, анализ поисковой выдачи и автоматизацию, чтобы помогать командам определять приоритеты и проверять внедрения.",
    experienceTitle: "Карьерная хронология",
    experienceNote:
      "Pickles team — моё основное место работы. WebBooster и SEO Team шли параллельно с ним, поэтому пересекающиеся периоды не суммируются в общий стаж.",
    growthNote:
      "Junior SEO Specialist в Web2 в 2020–2021 годах, затем Middle SEO Specialist на проектах команды Pickles с октября 2025 года.",
    experience: [
      {
        company: "Web2",
        role: "Junior SEO Specialist",
        period: "Сентябрь 2020 — сентябрь 2021",
        employment: "Начало карьеры",
        text: "Локальное SEO, продвижение в Яндексе и Google, сбор семантики и on-page-оптимизация.",
      },
      {
        company: "Команда Pickles",
        role: "Middle SEO Specialist",
        period: "Октябрь 2025 — настоящее время",
        employment: "Основное место работы",
        current: true,
        text: "Международные проекты для США, Германии и стран СНГ: аренда автомобилей, e-commerce, B2B-каталоги и агрегаторы услуг. Техническое и on-page SEO, анализ SERP, GEO/AEO, аналитика и автоматизация на Python.",
      },
      {
        company: "WebBooster",
        role: "Middle SEO Specialist / SEO Analyst",
        period: "Июнь — август 2026",
        employment: "Параллельная занятость",
        text: "Технические и продуктовые аудиты, диагностика падений трафика, сбор семантики, подготовка ТЗ и проверка внедрения.",
      },
      {
        company: "SEO Team",
        role: "Middle SEO Specialist (iGaming)",
        period: "С августа 2026 — настоящее время",
        employment: "Параллельная занятость",
        current: true,
        text: "iGaming-проекты с высококонкурентными запросами и многоязычными рынками: сбор семантики, структура URL, технический аудит, микроразметка и контроль внедрения.",
      },
    ],
    specializationsTitle: "Специализации",
    specializations: [
      {
        id: "technical-seo",
        title: "Техническое SEO",
        text: "Индексация, hreflang, canonical, редиректы и технические аудиты.",
      },
      {
        id: "search-analytics",
        title: "Поисковая аналитика",
        text: "Search Console, GA4, Яндекс Метрика, видимость в поиске и диагностика трафика.",
      },
      {
        id: "international-seo",
        title: "Международное SEO",
        text: "Многоязычные и мультирегиональные сайты: языковые версии, структура спроса и локальные страницы.",
      },
      {
        id: "geo",
        title: "GEO / AEO",
        text: "Исследование промптов, видимость в ответах ИИ и учёт переходов из ИИ-ассистентов.",
      },
    ],
    toolsTitle: "Инструменты по направлениям",
    toolGroups: [
      {
        title: "Аналитика и вебмастера",
        items: ["Google Search Console", "GA4", "Яндекс Метрика", "Яндекс Вебмастер"],
      },
      { title: "Технический аудит", items: ["Screaming Frog"] },
      { title: "Семантика и конкуренты", items: ["Ahrefs", "Semrush", "Serpstat"] },
      { title: "Позиции и видимость", items: ["Topvisor", "Arsenkin Tools"] },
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
    experienceNote: string;
    growthNote: string;
    experience: {
      company: string;
      role: string;
      period: string;
      employment: string;
      current?: boolean;
      text: string;
    }[];
    specializationsTitle: string;
    specializations: { id: string; title: string; text: string }[];
    toolsTitle: string;
    toolGroups: { title: string; items: string[] }[];
    expertiseLink: string;
    workLink: string;
  }
>;
