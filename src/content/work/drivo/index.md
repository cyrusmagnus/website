---
locale: en
translationKey: drivo
slug: drivo
title: Drivo
headline: GEO for local car-rental searches
summary: "Case study: GEO and local SEO for a New York car-rental service — AI recommendations, ≈700 visits per month from AI assistants, and Search Console totals."
cardResult: "Top 5 for tracked rental scenarios in New York City"
disciplines: [digital]
topics: [GEO, Local search, AI visibility, Car rental]
sector: Car rental
market: United States · New York area
period: 2025–2026 · Search Console snapshot 1 January 2027
year: 2026
role: Middle SEO Specialist on the project team
color: "#17253F"
ink: light
cover: ./cover.webp
coverAlt: Car against the New York City skyline
stills: []
evidenceMedia:
  - kind: screenshot
    image: ./drivo.webp
    alt: "Google Search Console · Google Search (Web, total) performance chart for Drivo: 58.1k clicks, 4.98M impressions, CTR 1.2%, average position 15, with the 16-month filter selected"
    caption: "Google Search Console · Google Search (Web, total): 58.1k clicks and 4.98M impressions"
    description: "Google Search Console, snapshot provided on 1 January 2027, with the 16-month filter selected. Actual available chart periods differ; these are totals for the selected view, not a claim of Google Search (Web, total) growth."
    table:
      caption: "Google Search Console Google Search (Web, total) performance"
      period: "16-month filter · snapshot provided on 1 January 2027"
      unit: clicks · impressions · CTR · average position
      status: measured-seo-result
      metric: "58.1k clicks · 4.98M impressions · CTR 1.2% · avg. position 15"
      sourceId: drivo-gsc-web-search-2027-01-01
      headers: ["Metric", "Value"]
      rows:
        - label: "Clicks"
          values: ["58.1k"]
        - label: "Impressions"
          values: ["4.98M"]
        - label: "CTR"
          values: ["1.2%"]
        - label: "Average position"
          values: ["15"]
  - kind: screenshot
    image: ./ai-drivo.webp
    alt: "Google Search Console generative AI features report for Drivo: 2.52k clicks, 106k impressions, CTR 2.4%"
    caption: "Google generative AI features: 2.52k clicks and 106k impressions"
    description: "Google Search Console generative AI features report (beta), snapshot provided on 1 January 2027. The available chart period starts around 18 May 2026. This report shows part of Google Search (Web, total) traffic, not a separate additional channel; these clicks are not visits from ChatGPT or other AI assistants."
    table:
      caption: "Google Search Console generative AI features (beta)"
      period: "Available report period from around 18 May 2026 · snapshot 1 January 2027"
      unit: clicks · impressions · CTR
      status: measured-seo-result
      metric: "2.52k clicks · 106k impressions · CTR 2.4%"
      sourceId: drivo-gsc-ai-features-2027-01-01
      headers: ["Metric", "Value"]
      rows:
        - label: "Clicks"
          values: ["2.52k"]
        - label: "Impressions"
          values: ["106k"]
        - label: "CTR"
          values: ["2.4%"]
  - kind: diagram
    image: ./evidence-ai-recommendations.webp
    alt: "Chart of Drivo's position in AI recommendations: rare appearances in November 2025, positions 5–7 in May–June 2026, top-5 for tracked scenarios, and about 700 visits per month from AI assistants"
    caption: "Drivo in AI recommendations: from rare appearances to top-5 for tracked scenarios"
    description: "Visualisation of the published case data, not an original analytics screenshot. Source: pickles.team/cases/drivo-geo."
    table:
      caption: "AI recommendation checkpoints and AI visits"
      period: November 2025 – 2026
      unit: recommendation position · visits per month
      status: measured-seo-result
      metric: "Top-5 for tracked scenarios · ≈700 AI visits per month"
      sourceId: drivo-public-case
      headers: ["Checkpoint", "What was recorded"]
      rows:
        - label: "November 2025"
          values: ["Rare appearances in AI answers"]
        - label: "May–June 2026"
          values: ["Positions 5–7 in selections for Brooklyn and airports"]
        - label: "Follow-up checks"
          values: ["Top-5 for tracked New York car-rental scenarios"]
        - label: "AI referrals"
          values: ["About 700 visits per month, tracked separately"]
claims:
  - status: measured-seo-result
    statement: "Google Search Console Google Search (Web, total) for the selected 16-month view: 58.1k clicks, 4.98M impressions, CTR 1.2%, and average position 15. The snapshot shows totals for the selected view and does not establish Google Search (Web, total) growth."
    metric: "58.1k clicks · 4.98M impressions · CTR 1.2% · avg. position 15"
    period: "16-month filter · snapshot provided on 1 January 2027"
    sourceId: drivo-gsc-web-search-2027-01-01
  - status: measured-seo-result
    statement: "Google Search Console generative AI features report (beta): 2.52k clicks, 106k impressions, and CTR 2.4% over the available period from around 18 May 2026. This report shows part of Google Search (Web, total) traffic, not a separate additional channel; these clicks are not visits from ChatGPT or AI assistants."
    metric: "2.52k clicks · 106k impressions · CTR 2.4%"
    period: "Available report period from around 18 May 2026 · snapshot 1 January 2027"
    sourceId: drivo-gsc-ai-features-2027-01-01
  - status: measured-seo-result
    statement: "Drivo entered the top five AI recommendations for tracked car-rental scenarios in the New York area; the order of companies depended on the pickup location, question language, and assistant."
    metric: "Top-5 for tracked New York car-rental scenarios"
    period: "2026 follow-up checks"
    sourceId: drivo-public-case
  - status: measured-seo-result
    statement: "Visits from AI assistants reached about 700 per month and were tracked separately from Google Search (Web, total) and from Google's generative AI features report, including repeat visits before booking."
    metric: "≈700 AI-assistant visits/month"
    period: "2026 reported results"
    sourceId: drivo-public-case
featured: true
order: 100
draft: false
---

## My contribution

I prepared structured data specifications for the homepage, car catalogue, blog and five rental locations. I identified broken links and duplicate metadata, analysed Core Web Vitals, and proposed internal linking improvements across articles, catalogue pages and rental locations. For AI search, I developed recommendations on presenting prices, reviews and FAQs, and contributed to updates to llms.txt.

I worked as part of the team as a Middle SEO Specialist.

## Project task

Drivo operates five rental locations in the New York area: two in Brooklyn and three near the JFK, LaGuardia, and Newark airports. The team's task was to make the service visible in AI answers where a person already knows the pickup point and trip scenario, and to connect those questions with the right location pages.

## Approach and work performed

- Researched about **500 English- and Russian-language prompts**, separating branded queries about Drivo from non-branded requests for rental recommendations.
- Structured local scenarios: Brooklyn districts, airports, rental terms, trip types, and comparisons with other rental services.
- Updated **more than 50 site pages**: pickup details and rental terms moved to headings and the first screen, plus FAQ answers, Schema.org markup, and `llms.txt`.
- Worked with external sources: refined company and location details in the catalogues that AI assistants cited, prepared a review plan, and published supporting materials.
- Tracked whether a visitor came from an AI assistant before returning to the site and booking, so repeat visits before booking were counted separately from the last click.

## Result

The Google Search Console snapshot provided on 1 January 2027, with the 16-month filter selected, shows **58.1k clicks**, **4.98M impressions**, CTR **1.2%**, and average position **15** for Google Search (Web, total). The actual available chart periods differ, so the figures are reported as totals for the selected view, not as a claim of Google Search (Web, total) growth.

Google's generative AI features report (beta) shows **2.52k clicks**, **106k impressions**, and CTR **2.4%** over its available period from around 18 May 2026. These are clicks in Google's beta report, not visits from ChatGPT or other AI assistants, and they are not added to the standard Search Console totals.

Recommendations grew in stages. In November 2025, Drivo appeared in AI answers rarely and almost disappeared when the company name was removed from the question. In May–June 2026, it held positions 5–7 in selections for Brooklyn and airport rentals. Follow-up checks then placed Drivo in the top five recommendations for tracked car-rental scenarios in the New York area, most often for Brooklyn and airport pickup. Separately, AI assistants generated about **700 visits per month**, tracked as a separate project-level metric.

## Confirmation

The case is published by the Pickles team with prompt research, page updates, and recommendation checkpoints described openly. The Search Console and generative AI figures come from screenshots provided on 1 January 2027. All figures are project-level results, not a claim about a single participant.

[Source of results](https://pickles.team/en/cases/drivo-geo).
