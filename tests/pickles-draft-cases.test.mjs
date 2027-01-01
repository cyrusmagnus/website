import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const projects = ["drivo", "flametree", "frank-media", "frostix", "okko", "sbg", "slabshop"];
const historical = new Set(["frank-media", "okko"]);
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
        /^role: (SEO-специалист \(Middle\) в команде проекта|Middle SEO Specialist on the project team)$/m,
      );
      assert.ok(
        content.includes(locale === "ru" ? "в составе команды" : "as part of the team"),
        `${file} describes team participation`,
      );
      assert.doesNotMatch(
        content,
        /кейс Pickles|Pickles case|Pickles SEO projects|кейс агентства|agency case|самоатрибуция|self-attest|черновик|draft case|требуется подтверждение разрешения|permission still requires confirmation/i,
      );
      // No case may claim participation dates that were not confirmed.
      assert.doesNotMatch(content, /^participationPeriod:/m, file);

      if (historical.has(key)) {
        assert.ok(
          content.includes(locale === "ru" ? "## Предыстория проекта" : "## Project background"),
          `${file} separates the project history`,
        );
        assert.ok(
          content.includes(
            locale === "ru" ? "последующий этап SEO-работы" : "later stage of SEO work",
          ),
          `${file} marks participation as a later stage`,
        );
      } else {
        for (const heading of {
          ru: [
            "## Задача проекта",
            "## Подход и выполненные работы",
            "## Результат",
            "## Подтверждения",
          ],
          en: ["## Project task", "## Approach and work performed", "## Result", "## Confirmation"],
        }[locale]) {
          assert.ok(content.includes(heading), `${file} includes ${heading}`);
        }
      }

      // Every case carries at least one evidence image from its own folder.
      const evidence = content.match(/^\s+image: \.\/([\w.-]+)$/gm) ?? [];
      assert.ok(evidence.length >= 1, `${file} references evidence media`);
      for (const match of evidence) {
        const name = match.split("./")[1];
        assert.ok(
          existsSync(`src/content/work/${folder}/${name}`),
          `${file} evidence image ${name} exists`,
        );
      }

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
