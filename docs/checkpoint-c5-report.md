# Checkpoint C5 — проверка источников и дат SBG / Slabshop

**Итог: PASS для точного критерия C5.** Это завершение source-to-claim/date review, а не публикационное одобрение. Все двенадцать case entries остаются draft; никакие `draft` значения не менялись.

## 1. Точный критерий C5

Backlog формулирует Checkpoint C5 так: **«сверить SBG/Slabshop source-to-claim и даты»**. Более широкая проверка всех шести пар, всей Work/Journal-связности и визуального качества изображений не является критерием C5; эти пункты не отмечены выполненными здесь и не считаются выполнением C6.

## 2. Парность в границах C5

В проверяемом объёме у обоих кейсов есть ровно английская и русская записи с общей парой:

| Кейс     | EN / RU            | `translationKey` / slug | Publication fields                                             |
| -------- | ------------------ | ----------------------- | -------------------------------------------------------------- |
| SBG      | обе записи найдены | `sbg` / `sbg`           | `draft: true`, `featured: false`, `order: 100` в обеих локалях |
| Slabshop | обе записи найдены | `slabshop` / `slabshop` | `draft: true`, `featured: false`, `order: 100` в обеих локалях |

Сверенные в рамках C5 числовые утверждения, даты и ограничения совпадают по смыслу в RU/EN. Полный повторный аудит Drivo, Okko, Frank Media и Frostix, включая фиктивные переводы и SEO metadata, не выполнялся: это не C5. В предыдущем статусе C11 уже отмечено, что проверены все шесть EN/RU пар и все 12 записей остались draft.

## 3. Publication gate

- `sbg` и `slabshop` остаются `draft: true` в обеих локалях.
- `buildWorkRouteManifest` отклоняет published translation без опубликованной противоположной локали; тест `rejects a published case with a missing or draft translation` проверяет оба варианта. `getWork` вызывает manifest validation до фильтрации локали, поэтому production generation не может незаметно пропустить неполную опубликованную пару.
- Текущий `pnpm build` прошёл с 13 страницами и не создал SBG/Slabshop detail routes или карточки. Sitemap не сгенерирован, так как production `SITE_URL` не задан; я его не подменял. Это не является проверкой содержимого сгенерированного sitemap.

PASS здесь означает, что gate и отображение имеющихся утверждений проверены; unresolved evidence/permissions по-прежнему блокируют публикацию.

## 4. Ссылки

C5 не требует полного link-graph audit из C6. Проверено только то, что текущий production build не содержит SBG/Slabshop detail routes и карточек. Полный обход всех card, next-case, related-content и Journal→Work связей не объявляется выполненным.

В коде detail-route переключатель сначала использует опубликованный translation, а при его отсутствии — настроенный locale Work index. В проверенном dev-режиме обе SBG detail pages отвечали HTTP 200, но language switcher ведёт на `/work/` или `/ru/work/`, а не напрямую на draft-пару. Это ожидаемая безопасная fallback-семантика; архитектуру не менял.

## 5. Source-to-claim и даты

| Кейс / утверждение                                                                          | Источник и проверка                                                                                                                                                                                                         | Дата и статус в draft                                                                                                                                                     | Вывод                                                                                                                    |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| SBG: 65 RU hreflang issues                                                                  | `sbg-metric` существует в ledger и подтверждает только сводное число проблем hreflang. Формулировка про отсутствующие reciprocal links отдельно приписана task brief; исходные URL/строки недоступны.                       | Только `2026 working audit`; точная дата и range не установлены. Оставлено как `audit-finding` с оговоркой.                                                               | Не усиливать формулировку до row-level verified.                                                                         |
| SBG: 150 RU/UZ pages, QA на test build; 118 WebP, 75 → 7.6 MB                               | Ledger ID `sbg-metric` соответствует сводке. Она ограничивает утверждения тестовой выборкой и prepared assets; release там был pending.                                                                                     | 2026 working audit; точная дата QA/preparation не указана. 150 страниц — staging/test, не production; 118 WebP — подготовка, не SEO-result.                               | Текущие RU/EN тексты отделяют test/prepared от production и результата.                                                  |
| SBG: 75 duplicate Title/Description URLs, 294 images without dimensions, 118 images >100 KB | Эти три granular count отсутствуют в доступном ledger и case files. Экспорт SBG-S1 сейчас отвечает HTTP 401; подтвердить строки источника не удалось. В draft для этих чисел не придуман `sourceId`.                        | Дата, охват и метод подсчёта не подтверждены. В RU/EN прямо отмечено, что цифры — непроверенные draft notes.                                                              | Оставить только в draft; не представлять как подтверждённые публичные findings до получения строк/методики.              |
| SBG: командные workstreams и личная роль                                                    | `sbg-scope` есть в ledger. Источник разрешает только broad self-attested participation, не персональную ownership каждого изменения.                                                                                        | 2026 summary; точные даты и конкретные личные задачи pending.                                                                                                             | Командный scope отделён от точной персональной атрибуции; production release не заявлен.                                 |
| Slabshop: 61.2%, 124 / 85 / 63                                                              | `slabshop-metric` есть в ledger и содержит commercial-factor audit summary.                                                                                                                                                 | Снимок датирован **30 ноября 2026** в ledger/source register. Формула, веса и исходный range не предоставлены. Статус — `audit-finding`, не рост и не KPI.                | RU/EN сохраняют дату и ограничения; числа не пересчитаны в growth.                                                       |
| Slabshop: 648 repeated H1s / 221 repeated Descriptions                                      | SLAB-S2 export доступен (HTTP 200); его рабочая строка 3 содержит оба числа и контекст clean URLs. Они не входят в high-level ledger row. В MDX не назначен фиктивный ledger ID.                                            | В MDX это `2026 working plan`; точная дата audit sample, определения clean URL и метод подсчёта не подтверждены.                                                          | Корректно оставлены как caveated draft audit counts, не как число исправленных страниц.                                  |
| Slabshop: 24 legacy paths → 301; 3 noindex; 7 product URLs / sitemap                        | SLAB-S2 rows 4–6 подтверждают плановые записи и соответствующие task statuses; ledger `slabshop-metric` подтверждает high-level 24-path / seven-product roadmap. `closed` в рабочем листе не доказывает production release. | S2 содержит дату `11.12.2026` в других task rows; её нельзя считать датой аудита или production-релиза без контекста. Текущий redirect/noindex/sitemap state не проверен. | В RU/EN `24` описано как prepared mapping; `3` и `7` — как исторические findings/task status; production fix не заявлен. |

`SLAB-S1` экспорт сейчас отвечает HTTP 401; `SLAB-S2` — HTTP 200. Все использованные `sourceId` (`sbg-scope`, `sbg-metric`, `slabshop-scope`, `slabshop-metric`) совпадают с ID в evidence ledger. Claims, подтверждаемые только SLAB-S2, оставлены с явным work-plan provenance без выдуманного ledger ID. В публичных MDX нет внутренних sheet URLs.

Итог по фактуре: аудит не выдан за SEO uplift, staging не приравнен к production, подготовленные изменения не названы выпущенными, а командный результат — личным KPI. Source gaps и разрешения остаются publication blockers, но текущие записи явно показывают эти ограничения и остаются draft.

## 6. Изображения

Полный audit изображений (визуальная корректность, локализованные alt всех шести пар, intrinsic dimensions, lazy loading и responsive crop) не входит в точный критерий C5 и не засчитывается здесь как выполненный. Предыдущие C09/C10 reports описывают локальные концептуальные assets; в рамках C5 визуальную корректность не подтверждал. Browser tool в этой среде не обнаружен, поэтому screenshot/viewport QA не заявляется. Production `dist` не содержит исходных Markdown/MDX, таблиц, PDF или source-pack файлов.

## 7. Lucenta demo entries в dev

Причина подтверждается кодом: `getWork` включает drafts при `import.meta.env.DEV`; `WorkIndexPage` отображает весь возвращённый список. В текущем dev HTTP check EN `/work/` содержит 14 карточек (6 SEO + 8 старых Lucenta demo entries), RU `/ru/work/` — 6. Это локальное поведение; старые MDX не удалялись и production publication gate не менялся.

Очистка dev preview не входит в C5, поэтому поведение не менялось. Отдельная предложенная задача: **«Dev preview: показывать только шесть SEO-кейсов, не затрагивая production publication gate»**. Новая строка backlog не добавлялась, поскольку в рамках задачи разрешено обновить только статус C5.

## 8. Production safety

`pnpm build` без фиктивного `SITE_URL` успешно создал 13 страниц. `dist/work/` и `dist/ru/work/` содержат только индексы; SBG/Slabshop detail routes, cards и internal source references отсутствуют. Проверены 74 output files: нет Markdown/MDX, CSV, PDF, spreadsheets, evidence ledger или source-pack документов. Sitemap не создан из-за unset `SITE_URL`.

## 9. Дефекты и блокеры

Блокирующего C5-дефекта в текущем source-to-claim/date wording не найдено. Главные unresolved items — недоступные SBG/SLAB-S1 первичные выгрузки, неустановленные SBG date/ranges и методики/диапазоны отдельных Slabshop counts, плюс permission и exact personal attribution. Они уже оговорены в drafts и не позволяют снять `draft: true`.

Вне C5 остаются полный шестикейсный link/image review и отдельная очистка Lucenta demo карточек в dev. Checkpoint C2 остаётся Partial / blocked; A02 остаётся Partial / blocked.

## 10. Итог и следующая задача

**Checkpoint C5: PASS — source-to-claim mapping и даты SBG/Slabshop сверены, gaps задокументированы.** PASS относится к review, а не к publication permission или подтверждению всех чисел.

После C5 следующий checkpoint в последовательности — **C6**, он не начинался. При этом в backlog остаётся более ранний незакрытый **Checkpoint C3** (проверка первых двух кейсов); Checkpoint C2 остаётся Partial / blocked. Ни один из них в этой задаче не запускался. Предложенная задача по dev preview указана отдельно выше, но не добавлена в backlog.

### Проверки

- `node --test tests/*.test.mjs` — 52/52 passed.
- `pnpm exec tsc --noEmit` — passed.
- `pnpm exec astro check` — 0 errors, warnings, hints.
- `pnpm build` — passed, 13 pages, без SBG/Slabshop production detail routes.
- `pnpm run format:check` — failed только на существующем `.zed/settings.json`; его не изменяли. C5 case/report files отдельно проверены Prettier.
- `git diff --check` — passed после добавления отчёта и обновления backlog.
- Dev HTTP: `/work/`, `/ru/work/` и 12 EN/RU case detail routes ответили HTTP 200; routes проверены после того, как `astro dev status` сообщил, что ранее запущенного сервера нет. Для проверки запущен `astro dev --background`; он оставлен работающим на `http://localhost:4321`, не останавливая никакой существовавший процесс.

Браузерного инструмента нет: responsive screenshots, keyboard flow, contrast, CLS, image crop и console errors не проверены.
