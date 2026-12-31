import type { APIRoute } from "astro";
import { siteConfig } from "@/config/site";
import { getPublishedJournal } from "@/lib/journal";
import { createJournalFeed, feedOrigin } from "@/lib/rss";
import { getPeople, peopleById } from "@/lib/people";

export const GET: APIRoute = async (context) => {
  const people = peopleById(await getPeople());
  return createJournalFeed(
    "ru",
    feedOrigin(context, siteConfig.siteUrl),
    await getPublishedJournal("ru"),
    people,
  );
};
