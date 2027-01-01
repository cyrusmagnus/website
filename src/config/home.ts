/** Approved homepage copy for the personal SEO portfolio. */
export const homeCopy = {
  en: {
    name: "Nikita Kiryasov",
    role: "Middle SEO Specialist",
    selectedWorkTitle: "Selected projects",
    allWorkLink: "All work",
    workLink: "View case studies",
    contactLink: "Get in touch",
    intro:
      "I work on technical SEO, search analytics, and GEO. I help websites grow in organic search and become more visible in AI answers.",
    portraitAlt: "Portrait of Nikita Kiryasov",
    sectionLinksLabel: "Homepage sections",
    aboutLink: "About me",
    expertiseLink: "Areas of expertise",
    aboutHref: "/en/studio/",
    expertiseHref: "/en/services/",
    focusTitle: "What I do",
    areas: [
      {
        id: "technical-seo",
        title: "Technical SEO",
        description:
          "I check search accessibility, indexing, site structure, redirects, and crawl errors, then outline prioritized technical improvements.",
      },
      {
        id: "search-analytics",
        title: "Search analytics",
        description:
          "I analyze organic traffic, search queries, and page visibility to identify opportunities and track change over time.",
      },
      {
        id: "website-optimization",
        title: "Website optimization",
        description:
          "I work on landing-page structure, search terms, content, metadata, and internal links.",
      },
      {
        id: "geo",
        title: "GEO & AI Search",
        description:
          "I research how AI assistants find and recommend companies, analyzing prompts, sources, and brand visibility. I also measure visits to the site from AI separately.",
      },
    ],
    approachTitle: "My approach",
    steps: [
      { title: "Gather data", text: "Crawl the site and review search analytics." },
      { title: "Validate", text: "Confirm issues and rule out false positives." },
      { title: "Prioritize", text: "Identify important tasks and required changes." },
      { title: "Implement", text: "Define tasks and check the fixes." },
      { title: "Evaluate", text: "Review changes against the available data." },
    ],
    contextTitle: "Professional context",
    context:
      "I work with the Pickles team and take part in website search optimization projects. My main areas are technical audits, search analytics, and optimizing site structure and content.",

    title: "Nikita Kiryasov — SEO Portfolio",
    description:
      "The personal SEO portfolio of Nikita Kiryasov, Middle SEO Specialist, focused on technical SEO, search analytics, international SEO, and GEO & AI Search.",
  },
  ru: {
    name: "Никита Кирясов",
    role: "SEO-специалист (Middle)",
    selectedWorkTitle: "Избранные проекты",
    allWorkLink: "Все кейсы",
    workLink: "Смотреть кейсы",
    contactLink: "Связаться",
    intro:
      "Занимаюсь техническим SEO, поисковой аналитикой и GEO. Помогаю сайтам расти в органическом поиске и становиться заметнее в ответах ИИ.",
    portraitAlt: "Портрет Никиты Кирясова",
    sectionLinksLabel: "Разделы главной страницы",
    aboutLink: "Обо мне",
    expertiseLink: "Экспертиза",
    aboutHref: "/studio/",
    expertiseHref: "/services/",
    focusTitle: "Что я делаю",
    areas: [
      {
        id: "technical-seo",
        title: "Техническое SEO",
        description:
          "Проверяю доступность сайта для поисковых систем, индексацию, структуру, редиректы и ошибки сканирования. Формирую приоритетный список технических доработок.",
      },
      {
        id: "search-analytics",
        title: "Поисковая аналитика",
        description:
          "Анализирую органический трафик, поисковые запросы и видимость страниц. Определяю точки роста и отслеживаю динамику.",
      },
      {
        id: "website-optimization",
        title: "Оптимизация сайтов",
        description:
          "Работаю со структурой посадочных страниц, семантикой, контентом, метатегами и внутренними ссылками.",
      },
      {
        id: "geo",
        title: "GEO и AI-поиск",
        description:
          "Исследую, как ИИ-ассистенты находят и рекомендуют компании, анализирую запросы, источники и видимость бренда. Отдельно оцениваю переходы на сайт из ИИ.",
      },
    ],
    approachTitle: "Мой подход",
    steps: [
      { title: "Сбор данных", text: "Сканирование сайта и поисковая аналитика." },
      { title: "Проверка", text: "Подтверждение проблем и исключение ложных срабатываний." },
      { title: "Приоритизация", text: "Определение важных задач и необходимых изменений." },
      { title: "Внедрение", text: "Постановка задач и проверка исправлений." },
      { title: "Оценка", text: "Анализ изменений по доступным данным." },
    ],
    contextTitle: "Профессиональный контекст",
    context:
      "Я работаю в команде Pickles и участвую в проектах по поисковой оптимизации сайтов. Мои основные направления — технический аудит, поисковая аналитика и оптимизация структуры и контента.",

    title: "Никита Кирясов — SEO-портфолио",
    description:
      "Персональное SEO-портфолио Никиты Кирясова, SEO-специалиста (Middle). Техническое SEO, поисковая аналитика, международное SEO и GEO и AI-поиск.",
  },
} as const;

/** The paragraph that lights up word by word as it scrolls past. */
export const manifesto = {
  /** Read out by screen readers; the section has no visible heading. */
  label: "About the studio",
  text: "Most brands are polite. They blend in, play it safe and get forgotten by Friday. We think clarity is braver than noise: one idea, said with total conviction, in colour you can feel from across the street.",
  link: { label: "Meet the studio", href: "/en/studio/" },
};

export const servicesBlock = {
  title: "Five ways in",
  link: { label: "All services", href: "/en/services/" },
};

export const figures = [
  { value: 12, suffix: "", label: "Years in practice" },
  { value: 140, suffix: "+", label: "Brands launched" },
  { value: 26, suffix: "", label: "Industry awards" },
  { value: 18, suffix: "", label: "People, two studios" },
];

export const testimonial = {
  quote:
    "They found the one idea in our business we had stopped noticing, then made the whole brand about it. Wholesale doubled before the new bags were even on shelves.",
  name: "Inês Moreira",
  role: "Founder, Halden Roasters",
};
