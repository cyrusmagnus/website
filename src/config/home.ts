/** Approved homepage copy for the personal SEO portfolio. */
export const homeCopy = {
  en: {
    name: "Nikita Kiryasov",
    role: "SEO Specialist",
    intro: "Technical SEO, search analytics, and website optimization.",
    focusTitle: "Areas of focus",
    focusText: "Technical SEO · Search analytics · Website optimization",
    pendingWork:
      "Case studies and articles will be added when their content is ready for publication.",
    title: "Nikita Kiryasov — SEO Portfolio",
    description:
      "The personal SEO portfolio of Nikita Kiryasov, SEO Specialist, focused on technical SEO, search analytics, and website optimization.",
  },
  ru: {
    name: "Никита Кирясов",
    role: "SEO-специалист",
    intro: "Техническое SEO, поисковая аналитика и оптимизация сайтов.",
    focusTitle: "Профессиональные направления",
    focusText: "Техническое SEO · Поисковая аналитика · Оптимизация сайтов",
    pendingWork: "Кейсы и статьи появятся после подготовки материалов к публикации.",
    title: "Никита Кирясов — SEO-портфолио",
    description:
      "Персональное SEO-портфолио Никиты Кирясова, SEO-специалиста. Техническое SEO, поисковая аналитика и оптимизация сайтов.",
  },
} as const;

export const selectedWork = {
  title: "Recent projects",
  /** How many featured projects the homepage shows. */
  limit: 5,
};

/** The paragraph that lights up word by word as it scrolls past. */
export const manifesto = {
  /** Read out by screen readers; the section has no visible heading. */
  label: "About the studio",
  text: "Most brands are polite. They blend in, play it safe and get forgotten by Friday. We think clarity is braver than noise: one idea, said with total conviction, in colour you can feel from across the street.",
  link: { label: "Meet the studio", href: "/studio/" },
};

export const servicesBlock = {
  title: "Five ways in",
  link: { label: "All services", href: "/services/" },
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

export const journalBlock = {
  title: "Notes from the studio",
  link: { label: "Read the journal", href: "/journal/" },
};
