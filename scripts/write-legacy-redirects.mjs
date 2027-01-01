import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const redirects = [
  ["/ru/", "/", 301],
  ["/ru/work/", "/work/", 301],
  ["/ru/services/", "/services/", 301],
  ["/ru/studio/", "/studio/", 301],
  ["/ru/journal/", "/work/", 301],
  ["/ru/journal/*", "/work/", 301],
  ["/ru/contact/", "/contact/", 301],
  ["/ru/rss.xml", "/work/", 301],
  ["/journal/", "/work/", 301],
  ["/journal/*", "/work/", 301],
  ["/en/journal/", "/en/work/", 301],
  ["/en/journal/*", "/en/work/", 301],
  ["/rss.xml", "/work/", 301],
  ["/en/rss.xml", "/en/work/", 301],
];

const slugFor = (slug, fallback) => {
  const normalized = (slug || fallback)
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!normalized) throw new Error(`Invalid legacy route slug: ${slug || fallback}`);
  return normalized;
};

async function entriesIn(directory, id) {
  const entries = [];
  for (const name of await readdir(directory)) {
    const path = join(directory, name);
    if (!name.endsWith(".md") && !name.endsWith(".mdx")) continue;
    const source = await readFile(path, "utf8");
    const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
    if (frontmatter) {
      const field = (key) => frontmatter[1].match(new RegExp(`^${key}:\\s*(.*?)\\s*$`, "m"))?.[1];
      entries.push({
        id,
        data: {
          locale: field("locale"),
          slug: field("slug")?.replace(/^['\"]|['\"]$/g, ""),
          draft: field("draft") === "true",
        },
      });
    }
  }
  return entries;
}

for (const [collection, route] of [["work", "work"]]) {
  const root = join("src", "content", collection);
  const directories = await readdir(root, { withFileTypes: true });
  const entries = [];
  for (const directory of directories.filter((entry) => entry.isDirectory())) {
    entries.push(...(await entriesIn(join(root, directory.name), directory.name)));
  }
  for (const entry of entries) {
    if (entry.data.locale !== "ru" || entry.data.draft) continue;
    const slug = slugFor(entry.data.slug, entry.id);
    redirects.push([`/ru/${route}/${slug}/`, `/${route}/${slug}/`, 301]);
  }
}

const lines = [...new Map(redirects.map((redirect) => [redirect[0], redirect])).values()].map(
  ([from, to, status]) => `${from} ${to} ${status}`,
);
await writeFile(join("dist", "_redirects"), `${lines.join("\n")}\n`);
