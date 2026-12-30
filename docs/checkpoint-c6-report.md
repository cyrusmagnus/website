# Checkpoint C6 — контрольная проверка pair, links и draft gate

**Итог: PASS по критериям C6.** Все шесть SEO-кейсов имеют RU/EN записи с явными `translationKey`; в production они скрыты как drafts. Проверка не меняла контент, `draft`, production origin или локали.

## 1. Точные критерии и зависимости

Точная формулировка backlog: **«проверить парность, cards, next-case, related links и draft suppression.»** В implementation plan контрольная точка C6 относится к route/link gate после C11; C11 зависит от C05–C10. Plan также требует стабильный `translationKey`, locale-safe ссылки и отсутствие links на drafts/несуществующие локали. Browser QA для C6 не указан; отдельный Checkpoint C2 остаётся Partial / blocked.

Проверялись именно pair integrity, карточки, next-case, related Work references и production suppression. Не выполнялись C2, S01 и иные задачи.

## 2. Проверенные материалы

- `AGENTS.md`, `CUSTOMIZATION.md`, `docs/task-backlog.md`, `docs/implementation-plan.md`, `docs/portfolio-spec.md`, `docs/content-plan.md` и отчёты C1/C3/C4/C5.
- Work Collection entries: все 12 SEO записей (Drivo, Okko, Frank Media, Frostix, SBG, Slabshop, EN/RU) и 8 Lucenta demo entries; у всех 20 в текущем дереве `draft: true`.
- `src/content.config.ts`, `src/lib/work.ts`, `src/lib/work-routes.ts`, `src/lib/journal.ts`, EN/RU Work index и detail routes, `WorkIndexPage.astro`, `WorkCard.astro`.
- `tests/work-detail-routes.test.mjs`, `tests/work-listing-output.test.mjs`, `tests/journal-detail-routes.test.mjs`, `tests/journal-routes.test.mjs` и полный набор тестов.

## 3. Проверка критериев

### Парность

Все шесть SEO `translationKey` (`drivo`, `okko`, `frank-media`, `frostix`, `sbg`, `slabshop`) имеют ровно по одной записи `locale: en` и `locale: ru`. EN routes остаются в корне (`/work/[slug]/`), RU — под `/ru/work/[slug]/`. Пары не выводятся из одинаковых slug: route helpers используют `translationKey`; unit tests проверяют пары с разными slug, дубли и неполные опубликованные пары.

Все 12 SEO entries и 8 старых Lucenta entries — drafts. Никакая запись не была переключена в опубликованное состояние.

### Cards и production draft suppression

`getWork` исключает drafts вне dev; Work index берёт карточки и list links только из этого результата. Production build содержит `/work/index.html` и `/ru/work/index.html`; в обоих только empty state. В `dist/work/` и `dist/ru/work/` нет detail outputs. В HTML output нет ссылок на 14 draft slugs; `/en/` output отсутствует.

В существующем dev preview обе Work index страницы и все 20 реально имеющихся EN/RU Work detail routes отвечают HTTP 200. Счётчики карточек в dev: EN 14 (6 SEO + 8 Lucenta), RU 6. Это ожидаемый draft preview; dev-index поведение и демо-файлы не менялись.

### Next-case links

В Work detail routes следующая запись берётся из `getWork` той же локали, а ссылка формируется через locale-aware `workHref`. `getWork` выполняет route-manifest validation; в production он исключает drafts и incomplete published pairs.

Через уже работающий dev server проверены все 20 существующих Work detail routes, все 20 карточных ссылок и все 20 next-case destinations: каждый ответил HTTP 200, EN ссылки остались `/work/.../`, RU — `/ru/work/.../`. Начальная широкая проба включала восемь несуществующих RU-версий старых EN-only Lucenta demo entries; ожидаемые 404 не являются дефектом. Повторная проверка учитывала фактическую locale matrix и прошла без ошибок.

Поскольку в production нет опубликованных кейсов, production next-case UI отсутствует и не может быть проверен на реальном опубликованном наборе без изменения `draft`; такой сценарий намеренно не инсценировался.

### Related links

Work references обрабатываются в `relatedWork`: ссылка сначала разрешается по explicit content reference, затем по locale/`translationKey`, а draft или отсутствующая пара отбрасываются `localizedWorkReference`. Три Journal drafts содержат Work references; в текущем dev preview у всех трёх связанных статей раздел related Work отсутствует, поскольку целевые Work entries — drafts. Production Journal detail routes не создаются, так как все Journal entries тоже drafts; в built HTML нет related Work links на неопубликованные маршруты.

## 4. Дефекты и исправления

Дефектов в границах C6 не обнаружено; исправления к коду или контенту не потребовались. `draft: true`, исходные материалы и архивы сохранены. Production origin/`SITE_URL` не менялся.

## 5. Проверки

- `node --test tests/*.test.mjs` — **52 passed, 0 failed**.
- `pnpm exec tsc --noEmit` — **passed**.
- `pnpm exec astro check` — **0 errors, 0 warnings, 0 hints**.
- `pnpm build` — **passed**, 13 pages; Work detail routes не сгенерированы.
- `pnpm run format:check` — **failed только на существующем `.zed/settings.json`**. Он не менялся; новые C6 report и backlog line отдельно проверены Prettier.
- `git diff --check` — **passed**.
- Production output audit: только Work index files, нет draft detail paths/links, `/en/`, sitemap (SITE_URL не задан) или source-pack/evidence-ledger files.
- Dev HTTP check против уже работающего `http://localhost:4321`: 20 существующих Work details, 20 cards/targets, 20 next links, 3 Journal entries с Work refs; все ожидаемые 200/подавления подтвердились. Сервер не останавливался.

## 6. Непроверенные сценарии

- Браузерные viewport/visual checks, keyboard, contrast и console не выполнялись и не заменялись статическим HTML-аудитом; browser QA относится к незакрытому C2.
- Production case cards, next-case и Journal→Work cards не могут быть положительно проверены на реально опубликованном SEO-кейсе, поскольку все Work entries оставлены draft. Проверены production suppression, helper/unit logic и dev preview links.
- Sitemap отсутствует при текущей конфигурации без утверждённого `SITE_URL`; его содержимое не проверялось. Origin не подменялся.

## 7. Итог и следующая задача backlog

**Checkpoint C6: PASS** — pair integrity, карточки/links в dev и production draft suppression проверены; неопубликованные маршруты не попадают в production cards, next-case или related Work links.

Следующая задача Phase 5 по backlog — **S01: проверить canonical, hreflang и языковую парность** (зависит от I04/I07 и C11). Checkpoint C2 и A02 остаются **Partial / blocked**; C6 их не закрывает.
