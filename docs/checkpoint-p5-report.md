# Checkpoint P5 — отсутствие demo-кейсов Lucenta в production

**Итог: PASS.** Все 20 записей Work остаются `draft: true`. В обеих production-сборках нет Work cards, detail routes, draft-ссылок, draft JSON-LD или содержимого этих записей; тестовая sitemap также не содержит Work detail URL. Источники и статусы записей не менялись.

## 1. Точные критерии P5

Точная строка Checkpoint P5 в `docs/task-backlog.md`: **«проверить, что фиктивные Lucenta-кейсы не попали в build»**.

Связанные acceptance criteria из P11/P12 и контрольной точки после P12 в `docs/implementation-plan.md`: demo-кейсы не попадают в production cards/detail pages/next-case links/sitemap; проверка выполняется по сборке и emitted output. Требования чистить локальный dev index в P5 нет.

## 2. Состав Work Collection

Проверены все 20 файлов Work Collection и их frontmatter:

- **12 SEO drafts:** шесть EN/RU пар (`Drivo`, `Okko`, `Frank Media`, `Frostix`, `Soft Business Group`, `Slabshop`); по шесть записей на локаль.
- **8 старых Lucenta demo drafts:** EN `Halden`, `Juniper`, `Kiln`, `Kitebird`, `Lumio`, `Ostra`, `Tidewater`, `Veldt`.
- Все **20/20** имеют `draft: true`. Для SEO-кейсов у шести `translationKey` есть ровно по одной записи `en` и `ru`.

Старые MD/MDX-файлы не удалялись и не меняли draft-статус.

## 3. Production routes и cards

Обычная сборка без `SITE_URL` и тестовая сборка с временным HTTPS origin обе создали только Work index routes:

- `/work/` — пустое состояние, **0 cards**.
- `/ru/work/` — локализованное пустое состояние, **0 cards**.
- Для всех 20 записей нет ни EN, ни RU detail files/routes.
- `/en/` и `/en/work/` не генерируются; EN остаётся в корне, RU — под `/ru/`.
- В публичных HTML/XML нет названий, headlines, Lucenta и demo-клиентов; обе главные страницы также не содержат Work cards или demo-контента.

Work index в пустом состоянии не показывает фильтры/переключатели, которые выглядели бы рабочими без опубликованных записей.

## 4. Related и next-case links

В production нет Work detail routes, поэтому next-case links не генерируются. В обоих index и остальных HTML/XML не найдено ссылок на любой из 20 detail slugs.

Проверен код gate:

- production `getWork()` исключает `draft` до сортировки и рендеринга;
- `getStaticPaths()` EN/RU detail routes строятся от `getWork()`;
- `workTranslation()` не возвращает draft;
- `localizedWorkReference()` разрешает только опубликованный target;
- `nextWork()` получает список locale entries из production `getWork()`, поэтому draft не может стать next case.

Pair validation в `buildWorkRouteManifest` и существующий тест также отклоняют опубликованную запись без опубликованного перевода.

## 5. Sitemap и JSON-LD

- Без `SITE_URL` sitemap не генерируется — согласно текущей release policy; Work routes по-прежнему отсутствуют.
- В тестовой сборке с `SITE_URL=https://checkpoint-p5-audit.net` sitemap создана: в ней есть `/work/` и `/ru/work/`, но нет ни одного SEO или demo detail URL и нет `/en/`.
- В Work index отсутствуют cards и ссылки на case details. В production JSON-LD всех HTML-файлов нет `CreativeWork`; следовательно, нет demo Work JSON-LD.
- Временный origin задавался только для одной команды сборки в окружении процесса. После неё выполнена обычная `pnpm build` без origin; значение окружения/конфиги не менялись.

## 6. Dev-preview

На уже работавшем dev server (`localhost:4321`) фактически проверены:

- `/work/` — HTTP 200, **14 cards**: 6 SEO drafts EN + 8 Lucenta demo drafts.
- `/ru/work/` — HTTP 200, **6 cards**: 6 SEO drafts RU.
- Все 12 SEO draft detail routes — HTTP 200.

Причина — намеренное поведение `getWork()`: `import.meta.env.DEV` включает черновики для локального просмотра. Точное P5 требование относится к production build, поэтому dev-фильтр не менял, записи и их статусы сохранил. **Отдельная рекомендация:** завести отдельную задачу на более чистый локальный Work preview (например, исключать старые Lucenta demo из index либо явно различать их в локальном режиме); это не часть P5.

## 7. Дефекты и исправления

Production-дефектов по P5 не обнаружено; существующий publication gate работает для всех 20 entries. Код и content files не менял. Dev index с demo drafts — известное и подтверждённое поведение вне P5 scope, описанное выше.

## 8. Проверки

- `node --test tests/*.test.mjs` — **PASS**, 52/52.
- `pnpm exec tsc --noEmit` — **PASS**.
- `pnpm exec astro check` — **PASS**, 94 files; 0 errors, 0 warnings, 0 hints.
- `pnpm build` без `SITE_URL` — **PASS**, 13 pages; затем выполнена финальная обычная сборка без origin.
- `SITE_URL=https://checkpoint-p5-audit.net pnpm build` — **PASS**, 13 pages и sitemap; origin использован только временно.
- Assert-based audit обоих production outputs — **PASS**: 20 records, EN/RU index cards, detail paths, main pages, links, JSON-LD, `/en/`, sitemap и localized Work index metadata проверены.
- Assert-based live dev HTTP audit — **PASS**: два индекса и 12 SEO detail routes проверены.
- `pnpm run format:check` — **FAIL** только на существующем `.zed/settings.json`; его не менял. `pnpm exec prettier --check docs/task-backlog.md docs/checkpoint-p5-report.md` — **PASS**. В P5 `.astro` файлы не менялись; проект не устанавливает `prettier-plugin-astro`.
- `git diff --check` и whitespace-check неиндексированных P5 Markdown-файлов — **PASS**.

## 9. Непроверенные сценарии

Browser tool и browser automation dependency недоступны (`playwright`, `@playwright/test`, `puppeteer` не установлены; `prettier-plugin-astro` тоже не установлен). Визуальный QA, responsive screenshots, keyboard/focus и browser console не выполнялись и не заявляются.

## 10. Итог и границы

**P5: PASS.** Production publication gate подтверждён по исходникам, маршрутам и обеим сборкам. P1/P2, P3, C2 и A02 не изменялись. S01 и другие задачи не начинались. Коммитов и deployment не было.
