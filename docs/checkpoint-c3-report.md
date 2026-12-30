# Checkpoint C3 — review Drivo и Okko по source pack

**Итог: PASS для точного критерия C3.** Drivo и Okko проверены; все четыре языковые записи сохранены как `draft: true`. PASS означает завершение review, не публикационное разрешение.

## 1. Точный критерий C3 и зависимости

Точная формулировка backlog: **«проверить первые два кейса или оставить drafts.»** В плане контрольная точка C3 следует после C06: _«после C06 — первый review двух evidence-gated case tasks»_. C05/C06 требуют проверить case checklist и pair/route/build gate; если факты, атрибуция или разрешения не подтверждены — обе локали остаются draft.

Проверялись Drivo и Okko, не C07/C08 (Frank Media/Frostix) и не C09/C10 (SBG/Slabshop). C6 не запускался.

## 2. Проверенные материалы

- `docs/portfolio-spec.md`: case publication checklist, status distinctions, RU/EN metadata/parity, evidence, privacy and attribution gate.
- Source pack `nikita-seo-portfolio-case-sourcepack-lucenta.zip`: `cases/drivo/{case.en.md,case.ru.md,sources.md,metadata.json,visuals.md}`, соответствующие файлы Okko, `evidence-ledger.csv`, `REVIEW_AND_PERMISSIONS.md` и общие `manifest.json` / visual guidance.
- Четыре текущие записи: `src/content/work/{drivo,drivo-ru}/index.md` и `src/content/work/{okko,okko-ru}/index.mdx`.
- Work schema в `src/content.config.ts`, claims schema `src/lib/work-evidence-schema.ts`, route/publication helpers `src/lib/work-routes.ts` и `src/lib/work.ts`, detail/index routes и имеющиеся tests, включая `work-detail-routes`, `work-listing-output`, `work-evidence-schema`.

## 3. Результат сверки утверждений и переводов

### Drivo

- RU/EN описывают один scope: локальный спрос, посадочные страницы/mobile booking path и технические/контентные workstreams. Период 2023–2024 помечен как период опубликованного кейса команды, не как доказанные личные даты.
- Широкое участие указано как самоатрибуция; владение отдельными задачами, точные даты, релизы и разрешение клиента остаются pending.
- Утверждение о 3,3× большем количестве заявок относится к общему маркетинговому результату команды, а не к SEO-эффекту или личному KPI. Независимая проверка и первичные данные не заявлены.
- Процесс/evidence assets названы концептуальными, не выдаются за реальные интерфейсы или analytics screenshots. `draft: true` сохранён в обеих локалях.

### Okko

- RU/EN согласованы по scope, источнику, трем отдельным месячным значениям (7 569 за Aug 2021; около 429 764 за Dec 2022; более 1 млн за Jul 2023) и оговорке: это месячные, agency-reported figures, не годовые суммы и не личные KPI. Не добавлены годовая сумма, доля или кратность роста.
- Персональная атрибуция, клиентское разрешение и первичная выгрузка/методика остаются неподтверждёнными. Иллюстрации концептуальные; CMS changes не описаны как подтверждённый production release.
- В трех Okko measured claims обнаружен `sourceId: okko-pickles-case`, которого нет в evidence ledger. Заменён на существующий claim ID `okko-metric` из ledger; внешний URL не помещён вместо source ID.
- `draft: true` сохранён в обеих локалях.

## 4. Обнаруженные дефекты и исправления

1. **Okko source IDs не соответствовали ledger.** Исправлены три `sourceId` в `src/content/work/okko/index.mdx`: `okko-pickles-case` → `okko-metric`. Это устраняет несоответствие source-to-claim; оно не является независимой проверкой самих цифр.
2. Других дефектов в границах C3 не обнаружено. Новые факты/показатели, разрешения или личная атрибуция не добавлялись; `draft` не менялся.

## 5. Production safety и маршруты

- `pnpm build` прошёл, создав 13 статических страниц. Ни одна из шести draft-пар не имеет production detail route; в частности, `/work/drivo/`, `/ru/work/drivo/`, `/work/okko/`, `/ru/work/okko/` отсутствуют. Work indexes существуют только как `/work/` и `/ru/work/`; `/en/` не создан.
- Сборка без `SITE_URL` не генерирует sitemap. Поэтому отсутствие кейсов в реально построенном sitemap не подтверждалось отдельным sitemap-файлом; origin не подставлялся.
- В итоговом `dist` не обнаружены source-pack/evidence-ledger или исходные CSV/PDF/spreadsheet материалы.
- Route helper tests проверяют исключение drafts и incomplete pairs; существующие production output tests подтверждают пустые Work indexes и отсутствие detail files. Все шесть пар в production остаются за draft gate.
- Существующий dev-сервер не останавливался. HTTP-запросы к `/work/`, `/ru/work/` и 12 detail routes вернули 200, включая четыре Drivo/Okko preview routes. Это dev preview, не production публикация.
- Известные 14 карточек EN против 6 RU в dev не менялись: это включает восемь draft Lucenta demo entries; очистка dev-индекса не относится к C3. Демо-файлы не удалялись.

## 6. Проверки

- `node --test tests/*.test.mjs` — **52 passed, 0 failed**.
- `pnpm exec tsc --noEmit` — **passed**.
- `pnpm exec astro check` — **0 errors, 0 warnings, 0 hints**.
- `pnpm build` — **passed**, 13 pages; draft case detail routes отсутствуют.
- `pnpm run format:check` — **failed только на существующем `.zed/settings.json`**. Файл не изменялся. `pnpm exec prettier --check` для четырёх case entries и backlog — **passed**.
- `git diff --check` — **passed до создания этого отчёта**; после записи отчёта повторить финально.
- Дополнительно: существующий dev-server HTTP check — 14/14 маршрутов ответили 200; production filesystem check подтвердил отсутствие detail output, `/en/` и внутренних source-pack файлов.

## 7. Непроверенные сценарии и остаточные gates

- Browser/viewport QA, keyboard navigation, contrast, CLS, визуальная проверка crops и browser console не выполнены: браузерный инструмент отсутствует. Это не объявляется выполненным; Checkpoint C2 остаётся Partial / blocked.
- Публичные разрешения, подтверждение личной роли/точных задач, первичные данные и независимая методика измерения остаются pending; поэтому обе пары остаются drafts.
- Sitemap не проверен с production origin: `SITE_URL` не менялся, sitemap при текущей конфигурации отсутствует.

## 8. Итог и следующая задача

**Checkpoint C3: PASS** — первые два кейса сверены по доступным материалам, schema и route/build behavior; ошибочные Okko source IDs исправлены, непубликационные gate сохранены.

Следующий checkpoint по последовательности Phase 4 — **Checkpoint C6**. Он остаётся не начат и не выполнялся в этой задаче. Checkpoint C2 и A02 остаются **Partial / blocked**; текущая проверка не закрывает их.
