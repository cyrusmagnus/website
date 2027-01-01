import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const projects = ["drivo", "flametree", "frank-media", "frostix", "okko", "sbg", "slabshop"];
const routeFile = (route) => path.join("dist", route.slice(1), "index.html");

test("the seven approved project pairs are public and keep their cited sources", () => {
  for (const key of projects) {
    for (const locale of ["en", "ru"]) {
      const folder = `${key}${locale === "ru" ? "-ru" : ""}`;
      const file = `src/content/work/${folder}/index.${["drivo", "flametree"].includes(key) ? "md" : "mdx"}`;
      const content = readFileSync(file, "utf8");
      assert.match(content, new RegExp(`^locale: ${locale}$`, "m"));
      assert.match(content, new RegExp(`^translationKey: ${key}$`, "m"));
      assert.match(content, /^draft: false$/m, file);
      assert.match(
        content,
        /^role: (SEO-специалист в команде проекта|SEO Specialist on the project team)$/m,
      );
      assert.ok(
        content.includes(
          locale === "ru"
            ? "Я участвовал в SEO-продвижении проекта в составе команды"
            : "I contributed to the project's SEO as part of the team",
        ),
      );
      assert.doesNotMatch(
        content,
        /кейс Pickles|Pickles case|Pickles SEO projects|кейс агентства|agency case|самоатрибуция|self-attest|черновик|draft case|требуется подтверждение разрешения|permission still requires confirmation/i,
      );
      if (!["sbg", "slabshop"].includes(key))
        assert.match(
          content,
          locale === "ru" ? /\[Источник данных\]\(https:\/\// : /\[Source of results\]\(https:\/\//,
        );
      const route = locale === "ru" ? `/work/${key}/` : `/en/work/${key}/`;
      assert.ok(existsSync(routeFile(route)), `${route} is built`);
    }
  }
});

test("the public content plan contains no active client-table links", () => {
  const contentPlan = readFileSync("docs/content-plan.md", "utf8");
  assert.doesNotMatch(contentPlan, /https?:\/\/docs\.google\.com\//i);
});

test("demo projects remain drafts and have no built case routes", () => {
  for (const key of [
    "halden",
    "juniper",
    "kiln",
    "kitebird",
    "lumio",
    "ostra",
    "tidewater",
    "veldt",
  ]) {
    const content = readFileSync(`src/content/work/${key}/index.md`, "utf8");
    assert.match(content, /^draft: true$/m, key);
    assert.equal(existsSync(routeFile(`/en/work/${key}/`)), false, `${key} remains unpublished`);
  }
});
