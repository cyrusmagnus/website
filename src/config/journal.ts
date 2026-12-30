export const journalPageCopy = {
  en: {
    title: "Insights",
    description:
      "SEO notes and research on technical SEO, search analytics, website optimization, and SEO research.",
  },
  ru: {
    title: "Материалы",
    description:
      "Заметки и исследования о техническом SEO, поисковой аналитике, оптимизации сайтов и SEO-исследованиях.",
  },
} as const;

export const journalCategories = {
  process: {
    label: "Methods",
    description: "Notes on methods and how work moves through different stages.",
  },
  craft: {
    label: "Practice",
    description: "Practical notes on tools, techniques, and approaches.",
  },
  studio: {
    label: "Field Notes",
    description: "Observations and notes from day-to-day professional work.",
  },
} as const;

export type JournalCategory = keyof typeof journalCategories;
export const journalCategoryKeys = Object.keys(journalCategories) as [
  JournalCategory,
  ...JournalCategory[],
];

/** Entries per page on the journal and its category pages. */
export const journalPageSize = 9;
