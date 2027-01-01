import type { Discipline } from "@/config/work";
import type { Locale } from "@/lib/i18n";

export interface Service {
  /** Matches a discipline for optional related-work links. */
  key: Discipline;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  project: string;
}

/** No specific services or deliverables have been approved for publication yet. */
export const services: Service[] = [];

interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
  topicsLabel: string;
  topics: readonly string[];
}

export const expertiseCopy = {
  en: {
    title: "SEO Expertise",
    description:
      "SEO expertise of Nikita Kiryasov: technical SEO, search analytics, website optimization, and GEO & AI Search.",
    heading: "SEO Expertise",
    intro: "Professional areas of focus in search engine optimization.",
    relatedLabel: "Related projects",
    areas: [
      {
        id: "technical-seo",
        title: "Technical SEO",
        description:
          "Technical SEO covers the site foundations that affect how search engines discover, crawl, and understand pages.",
        topicsLabel: "Focus areas",
        topics: [
          "Indexing and crawling",
          "Site architecture",
          "Canonical and hreflang",
          "Redirects",
          "Technical audits",
        ],
      },
      {
        id: "search-analytics",
        title: "Search Analytics",
        description:
          "Search analytics brings together search and website data to understand organic traffic and monitor search visibility.",
        topicsLabel: "Focus areas",
        topics: [
          "Google Search Console",
          "GA4 and Yandex Metrica",
          "Organic search traffic analysis",
          "Visibility and ranking monitoring",
        ],
      },
      {
        id: "international-seo",
        title: "International SEO",
        description:
          "International SEO connects language and market versions of a site so search engines and AI assistants read each version correctly.",
        topicsLabel: "Focus areas",
        topics: [
          "Hreflang and language versions",
          "Multilingual semantics",
          "Local pages and markets",
          "Cross-language structure",
        ],
      },
      {
        id: "website-optimization",
        title: "Website Optimization",
        description:
          "Website optimization connects search intent with useful landing-page structure, on-page elements, content, and internal links.",
        topicsLabel: "Focus areas",
        topics: [
          "Keyword research and semantic core",
          "Landing-page structure",
          "On-page SEO",
          "Content",
          "Internal linking",
        ],
      },
      {
        id: "geo",
        title: "GEO & AI Search",
        description:
          "I research how AI assistants find and recommend companies, analyzing prompts, sources, and brand visibility. I also measure visits to the site from AI separately.",
        topicsLabel: "Focus areas",
        topics: [
          "Prompt analysis",
          "Citations and recommendations",
          "Multilingual search",
          "AI referral analytics",
        ],
      },
    ],
  },
  ru: {
    title: "SEO-компетенции",
    description:
      "Профессиональные направления Никиты Кирясова в SEO: техническое SEO, поисковая аналитика, оптимизация сайтов и GEO и AI-поиск.",
    heading: "SEO-компетенции",
    intro: "Профессиональные направления в поисковой оптимизации.",
    relatedLabel: "Примеры работ",
    areas: [
      {
        id: "technical-seo",
        title: "Техническое SEO",
        description:
          "Техническое SEO охватывает основы сайта, от которых зависит, как поисковые системы находят, сканируют и понимают страницы.",
        topicsLabel: "Основные темы",
        topics: [
          "Индексация и сканирование",
          "Архитектура сайта",
          "Canonical и hreflang",
          "Редиректы",
          "Технический аудит",
        ],
      },
      {
        id: "search-analytics",
        title: "Поисковая аналитика",
        description:
          "Поисковая аналитика объединяет данные поиска и сайта, чтобы изучать органический трафик и отслеживать видимость в поиске.",
        topicsLabel: "Основные темы",
        topics: [
          "Google Search Console",
          "GA4 и Яндекс Метрика",
          "Анализ поискового трафика",
          "Мониторинг видимости и позиций",
        ],
      },
      {
        id: "international-seo",
        title: "Международное SEO",
        description:
          "Международное SEO связывает языковые и рыночные версии сайта, чтобы поисковые системы и ИИ-ассистенты корректно считывали каждую версию.",
        topicsLabel: "Основные темы",
        topics: [
          "Hreflang и языковые версии",
          "Многоязычная семантика",
          "Локальные страницы и рынки",
          "Структура между языками",
        ],
      },
      {
        id: "website-optimization",
        title: "Оптимизация сайтов",
        description:
          "Оптимизация сайтов связывает поисковый спрос со структурой посадочных страниц, on-page SEO, контентом и внутренними ссылками.",
        topicsLabel: "Основные темы",
        topics: [
          "Семантическое ядро",
          "Структура посадочных страниц",
          "On-page SEO",
          "Контент",
          "Внутренняя перелинковка",
        ],
      },
      {
        id: "geo",
        title: "GEO и AI-поиск",
        description:
          "Исследую, как ИИ-ассистенты находят и рекомендуют компании, анализирую запросы, источники и видимость бренда. Отдельно оцениваю переходы на сайт из ИИ.",
        topicsLabel: "Основные темы",
        topics: [
          "Анализ промптов",
          "Цитирование и рекомендации",
          "Многоязычный поиск",
          "Аналитика AI-переходов",
        ],
      },
    ],
  },
} satisfies Record<
  Locale,
  {
    title: string;
    description: string;
    heading: string;
    intro: string;
    relatedLabel: string;
    areas: readonly ExpertiseArea[];
  }
>;
