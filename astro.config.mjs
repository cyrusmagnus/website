// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { siteConfig } from "./src/config/site.ts";

export default defineConfig({
  ...(siteConfig.siteUrl ? { site: siteConfig.siteUrl } : {}),
  trailingSlash: "always",
  i18n: {
    locales: ["en", "ru"],
    defaultLocale: "ru",
    routing: { prefixDefaultLocale: false },
  },
  /* Class scoping lets a component's styles reach child components it passes `class` to. */
  scopedStyleStrategy: "class",
  integrations: [
    mdx(),
    ...(siteConfig.siteUrl
      ? [
          sitemap({
            /* The journal is closed: exclude /journal/, /en/journal/ and nested routes. */
            filter: (page) =>
              !/^\/(en\/)?(journal(\/|$)|rss\.xml|404\/?$)/.test(new URL(page).pathname),
          }),
        ]
      : []),
  ],
  markdown: {
    shikiConfig: { theme: "github-dark-default" },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
