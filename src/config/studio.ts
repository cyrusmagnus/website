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
      "Pickles team is my main role since October 2025. WebBooster and SEO Team are parallel roles, and these periods are not summed into total experience.",
    growthNote:
      "I started in SEO as a Junior SEO Specialist at Web2 in 2020 and have worked as a Middle SEO Specialist on Pickles team projects since October 2025.",
    experience: [
      {
        company: "Pickles team",
        role: "Middle SEO Specialist",
        period: "October 2025 — present",
        employment: "Main role",
        current: true,
        text: "I work on international projects for the United States, Germany, and the CIS, including car rental, e-commerce, B2B catalogues, and service aggregators. My work covers technical and on-page SEO, SERP analysis, GEO/AEO, analytics, and Python automation.",
      },
      {
        company: "SEO Team",
        role: "Middle SEO Specialist (iGaming)",
        period: "Started: August 2026",
        employment: "Parallel role",
        text: "I work on iGaming projects targeting highly competitive queries and multilingual markets, covering keyword research, URL structure, technical audits, structured data, and implementation monitoring.",
      },
      {
        company: "WebBooster",
        role: "Middle SEO Specialist / SEO Analyst",
        period: "June — August 2026",
        employment: "Parallel role",
        text: "I conduct technical and product audits, diagnose traffic drops, research keywords, prepare task briefs, and check implementations.",
      },
      {
        company: "Web2",
        role: "Junior SEO Specialist",
        period: "September 2020 — September 2021",
        employment: "Early career",
        text: "I worked on local SEO, promotion in Yandex and Google, keyword research, and on-page optimization.",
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
      { title: "Automation", items: ["Python", "JavaScript"] },
      { title: "Keyword research", items: ["Yandex Wordstat"] },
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
      "Pickles team — основное место работы с октября 2025 года. WebBooster и SEO Team — параллельная занятость; эти периоды не суммируются в общий стаж.",
    growthNote:
      "Начал карьеру в SEO как Junior SEO Specialist в Web2 в 2020 году; с октября 2025 года работаю Middle SEO Specialist на проектах Pickles team.",
    experience: [
      {
        company: "Команда Pickles",
        role: "Middle SEO Specialist",
        period: "Октябрь 2025 — настоящее время",
        employment: "Основное место работы",
        current: true,
        text: "Я работаю с международными проектами для США, Германии и стран СНГ: арендой автомобилей, e-commerce, B2B-каталогами и агрегаторами услуг. Занимаюсь техническим и on-page SEO, анализом SERP, GEO/AEO, аналитикой и автоматизацией на Python.",
      },
      {
        company: "SEO Team",
        role: "Middle SEO Specialist (iGaming)",
        period: "Начало: Август 2026 года",
        employment: "Параллельная занятость",
        text: "Я работаю с iGaming-проектами в высококонкурентных тематиках и многоязычных рынках: собираю семантику, прорабатываю структуру URL, провожу технические аудиты, внедряю микроразметку и контролирую внедрения.",
      },
      {
        company: "WebBooster",
        role: "Middle SEO Specialist / SEO Analyst",
        period: "Июнь — август 2026",
        employment: "Параллельная занятость",
        text: "Я провожу технические и продуктовые аудиты, диагностирую падение трафика, собираю семантику, готовлю ТЗ и проверяю внедрения.",
      },
      {
        company: "Web2",
        role: "Junior SEO Specialist",
        period: "Сентябрь 2020 — сентябрь 2021",
        employment: "Начало карьеры",
        text: "Я занимался локальным SEO, продвижением в Яндексе и Google, сбором семантики и on-page-оптимизацией.",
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
      { title: "Автоматизация", items: ["Python", "JavaScript"] },
      { title: "Сбор семантики", items: ["Яндекс Wordstat"] },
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
