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
      "Nikita Kiryasov is an SEO Specialist working with the Pickles team on technical audits, search analytics, recommendations, and implementation checks.",
    heading: "About",
    label: "Professional profile",
    intro:
      "I’m Nikita Kiryasov, an SEO Specialist. I work with the Pickles team on SEO projects, using technical reviews and search data to help identify practical opportunities for websites.",
    experienceTitle: "Professional experience",
    position: "SEO Specialist · Pickles",
    experience:
      "As part of the team, I contribute to SEO projects by taking part in technical audits, identifying potential growth opportunities, analyzing search data, and checking changes after implementation. My scope varies by project, and I work with colleagues on specific tasks.",
    practiceTitle: "Practical work",
    practice: [
      {
        title: "Technical audits",
        text: "Review technical issues and document confirmed findings in clear audit reports.",
      },
      {
        title: "Search analytics",
        text: "Analyze search and website data to spot potential growth opportunities and questions that need further checking.",
      },
      {
        title: "Recommendations and briefs",
        text: "Turn findings into actionable recommendations and technical tasks for the team responsible for implementation.",
      },
      {
        title: "Implementation checks",
        text: "Review implemented changes against the original findings and requirements, and record what still needs attention.",
      },
    ],
    toolsTitle: "Tools",
    tools: [
      "Google Search Console",
      "GA4",
      "Yandex Metrica",
      "SEO crawlers",
      "Rank tracking tools",
    ],
    expertiseLink: "Explore expertise",
    workLink: "View case studies",
  },
  ru: {
    name: "Никита Кирясов",
    role: "SEO-специалист",
    title: "Обо мне",
    description:
      "Никита Кирясов — SEO-специалист в команде Pickles. Участвует в технических аудитах, поисковой аналитике, подготовке рекомендаций и проверке изменений.",
    heading: "Обо мне",
    label: "Профессиональный профиль",
    intro:
      "Я Никита Кирясов, SEO-специалист. Работаю в команде Pickles над SEO-проектами: изучаю техническое состояние сайтов и поисковые данные, чтобы находить практические возможности для развития.",
    experienceTitle: "Профессиональный опыт",
    position: "SEO-специалист · Pickles",
    experience:
      "В составе команды участвую в SEO-проектах: технических аудитах, поиске потенциальных точек роста, анализе поисковых данных и проверке изменений после внедрения. Объём моего участия зависит от проекта; работаю вместе с коллегами над конкретными задачами.",
    practiceTitle: "Практические задачи",
    practice: [
      {
        title: "Технические аудиты",
        text: "Проверяю технические проблемы и фиксирую подтверждённые наблюдения в понятных отчётах.",
      },
      {
        title: "Поисковая аналитика",
        text: "Анализирую данные поиска и сайта, чтобы находить возможные точки роста и вопросы для дополнительной проверки.",
      },
      {
        title: "Рекомендации и ТЗ",
        text: "Перевожу выводы в конкретные рекомендации и технические задачи для команды, которая отвечает за внедрение.",
      },
      {
        title: "Проверка внедрений",
        text: "Сверяю внесённые изменения с исходными наблюдениями и требованиями, отмечаю то, что ещё требует внимания.",
      },
    ],
    toolsTitle: "Инструменты",
    tools: ["Google Search Console", "GA4", "Яндекс Метрика", "SEO-краулеры", "Мониторинг позиций"],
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
    intro: string;
    experienceTitle: string;
    position: string;
    experience: string;
    practiceTitle: string;
    practice: { title: string; text: string }[];
    toolsTitle: string;
    tools: string[];
    expertiseLink: string;
    workLink: string;
  }
>;
