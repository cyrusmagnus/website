import { siteConfig } from "@/config/site";

export function GET() {
  const sitemap = siteConfig.siteUrl
    ? `Sitemap: ${new URL("/sitemap-index.xml", siteConfig.siteUrl).toString()}\n`
    : "";

  return new Response(`User-agent: *\nAllow: /\n${sitemap}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
