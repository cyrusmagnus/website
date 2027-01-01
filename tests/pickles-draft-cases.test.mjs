import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const projects = ["drivo", "flametree", "frank-media", "frostix", "okko", "sbg", "slabshop"];
const historical = new Set(["frank-media", "okko"]);
const routeFile = (route) => path.join("dist", route.slice(1), "index.html");

const roles = {
  sbg: {
    ru: "Технический аудит, проверки RU/UZ и отчётность",
    en: "Technical audit, RU/UZ checks and reporting",
  },
  slabshop: {
    ru: "Техническое SEO, карта категорий и подборок, мониторинг поисковых позиций",
    en: "Technical SEO, category and collection mapping, search rankings monitoring",
  },
};

const roleLines = {
  sbg: {
    ru: "Моя роль: технический аудит, проверки RU/UZ и отчётность.",
    en: "My role: technical audit, RU/UZ checks and reporting.",
  },
  slabshop: {
    ru: "Моя роль: техническое SEO, карта категорий и подборок, мониторинг поисковых позиций.",
    en: "My role: technical SEO, category and collection mapping, search rankings monitoring.",
  },
};

test("the seven approved project pairs are public and keep their cited sources", () => {
  for (const key of projects) {
    for (const locale of ["en", "ru"]) {
      const folder = `${key}${locale === "ru" ? "-ru" : ""}`;
      const file = `src/content/work/${folder}/index.${["drivo", "flametree"].includes(key) ? "md" : "mdx"}`;
      const content = readFileSync(file, "utf8");
      assert.match(content, new RegExp(`^locale: ${locale}$`, "m"));
      assert.match(content, new RegExp(`^translationKey: ${key}$`, "m"));
      assert.match(content, /^draft: false$/m, file);
      const expectedRole =
        roles[key]?.[locale] ??
        (locale === "ru"
          ? "SEO-специалист (Middle) в команде проекта"
          : "Middle SEO Specialist on the project team");
      assert.match(content, new RegExp(`^role: .+$`, "m"), `${file} role`);
      assert.equal(content.match(/^role: (.*)$/m)?.[1], expectedRole, `${file} role`);
      if (roleLines[key]) {
        const roleLine = roleLines[key][locale];
        assert.ok(content.includes(roleLine), `${file} states ${roleLine}`);
      }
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
        assert.match(content, /^resultAttribution: project-before-participation$/m, file);
        assert.ok(
          content.includes(
            locale === "ru"
              ? "исторические результаты проекта до моего подключения"
              : "historical project results from before my involvement",
          ),
          `${file} marks results as project results from before involvement`,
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

test("Drivo, SBG and Slabshop publish the new measured results and evidence", () => {
  const expected = {
    drivo: {
      en: [
        "58.1k clicks",
        "4.98M impressions",
        "2.52k clicks",
        "106k impressions",
        "≈700",
        "drivo.webp",
        "ai-drivo.webp",
      ],
      ru: [
        "58,1 тыс. кликов",
        "4,98 млн показов",
        "2,52 тыс. кликов",
        "106 тыс. показов",
        "≈700",
        "drivo.webp",
        "ai-drivo.webp",
      ],
    },
    sbg: {
      en: [
        "Top-10: 16 → 37",
        "Top-3: 6 → 15",
        "99 of 197 queries were checked",
        "1.88k clicks",
        "270 clicks",
        "sbg.webp",
        "ai-sbg.webp",
        "sbg-google-rankings.webp",
        "27 snapshots",
      ],
      ru: [
        "Топ-10: 16 → 37",
        "Топ-3: 6 → 15",
        "99 из 197 запросов",
        "1,88 тыс. кликов",
        "270 кликов",
        "sbg.webp",
        "ai-sbg.webp",
        "sbg-google-rankings.webp",
        "27 замеров",
      ],
    },
    slabshop: {
      en: [
        "54 → 58 → 68",
        "29 → 24 → 40",
        "5.88k clicks",
        "983 clicks",
        "slab.webp",
        "ai-slab.webp",
        "slabshop-google-rankings.webp",
        "Winter-season demand",
      ],
      ru: [
        "54 → 58 → 68",
        "29 → 24 → 40",
        "5,88 тыс. кликов",
        "983 клика",
        "slab.webp",
        "ai-slab.webp",
        "slabshop-google-rankings.webp",
        "Зимний сезон",
      ],
    },
  };
  for (const [key, locales] of Object.entries(expected)) {
    for (const locale of ["en", "ru"]) {
      const folder = `${key}${locale === "ru" ? "-ru" : ""}`;
      const file = `src/content/work/${folder}/index.${["drivo"].includes(key) ? "md" : "mdx"}`;
      const content = readFileSync(file, "utf8");
      for (const phrase of locales[locale]) {
        assert.ok(content.includes(phrase), `${file} includes ${phrase}`);
      }
      assert.match(content, /^cardResult: .+$/m, `${file} has a card result`);
      assert.doesNotMatch(
        content,
        /does not claim traffic growth|не заявляет рост|does not claim SEO growth|не заявляет SEO-рост/i,
        `${file} uses measured results instead of absence wording`,
      );
      if (key === "sbg") {
        const rows = content.match(/^\s+- label: "\d{2}\.\d{2}\.2026(?: \([^\"]+\))?"$/gm) ?? [];
        assert.equal(rows.length, 27, `${file} includes all 27 Topvisor snapshots`);
      }
      if (key === "slabshop") {
        const rows = content.match(/^\s+- label: "\d{2}\.\d{2}\.2026"$/gm) ?? [];
        assert.equal(rows.length, 3, `${file} includes all 3 Topvisor snapshots`);
      }
    }
  }
});
