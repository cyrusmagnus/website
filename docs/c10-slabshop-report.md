# C10 — Slabshop

**Статус:** подготовлена локальная пара EN/RU (`translationKey: slabshop`), обе записи остаются `draft: true`. Это не публикационное одобрение и не production-релиз. C11 не начиналась.

## Источники и доступ

Указанный вложенный путь `C:/Users/admin/Documents/Python/portfolio-case-sourcepack/portfolio-case-sourcepack/` отсутствует. Source pack найден в `C:/Users/admin/Documents/Python/portfolio-case-sourcepack/`. Изучены визуальный гайд, publication review, `evidence-ledger.csv`, Slabshop `case.ru.md`, `case.en.md`, `sources.md`, `visuals.md`, `metadata.json` и концептуальные изображения.

В ledger есть записи:

- `slabshop-scope` — командные SEO-направления: коммерческий аудит категорий/карточек, кластеризация и URL mapping, faceted URL/canonical policy, redirect mapping и product-sitemap QA. Ledger говорит, что широкое участие владельца — self-attested; индивидуальная атрибуция и разрешение pending.
- `slabshop-metric` — working-audit summary: на 30.11.2026 около 61,2% коммерческих факторов; 124 полностью выполнены, 85 частично, 63 отсутствуют; в roadmap указаны 24 старых category paths под 301 и 7 товарных URL для sitemap. Ledger требует подтвердить точный диапазон/контекст; это audit status, не рост.

Доступный экспорт внутреннего листа **SLAB-S2** вернул HTTP 200. В строках плана №3–6 также указаны 648 повторяющихся H1 и 221 Description на clean URLs, три прежних noindex URL, статус `Закрыто` для задач с 301/noindex/sitemap и сопутствующие рекомендации. Исходный audit-лист **SLAB-S1** вернул HTTP 401. Поэтому sheet-level counts и статусы записаны как рабочий план/исторический срез, а не как независимо перепроверенные page totals или текущий production-state. URL-листы и внутренние материалы не перенесены в MDX или `dist`.

## Source-to-claim matrix и границы

| Публичное draft-утверждение                                               | Основание                                                         | Что подтверждено и что остаётся открытым                                                                          |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Около 61,2%; 124 fully met, 85 partial, 63 missing                        | `slabshop-metric`; ledger summary, дата в материалах — 30.11.2026 | Отражено как audit-finding. Формула, веса и точный range не доступны; не пересчитывается в growth/KPI             |
| 648 повторных H1, 221 повторный Description на clean URLs                 | SLAB-S2, строка плана №3; в case files тот же рабочий контекст    | Указано с оговоркой: SLAB-S1 требует авторизации, определение clean URL, sample и метод подсчёта не проверены     |
| Семь товарных URL 200, отсутствовали в sitemap/technical crawl            | `slabshop-metric`; SLAB-S2, задача №6                             | Историческая audit finding; задача помечена закрытой, но текущая sitemap/production-проверка отсутствует          |
| Три опубликованных UZ URL с прежней noindex                               | SLAB-S2, задача №5                                                | Историческая finding; строка помечена закрытой, текущие директивы не проверены, исправление не заявлено           |
| 24 старых category URLs сопоставлены с целевыми страницами под direct 301 | `slabshop-metric`; SLAB-S2, задача №4                             | Prepared mapping; task status `Закрыто` не сопровождается release log, HTTP trace или подтверждением текущих 301  |
| Кластеризация запросов, target URL mapping, category/product optimization | `slabshop-scope` и case materials                                 | Описано как командный SEO-workstream; query volumes не публикуются, точная личная ответственность не подтверждена |
| SEO-рост, позиции, трафик, leads, orders или revenue                      | Данных нет                                                        | Не заявлены; `measured-seo-result`, `test-verified` и `production-verified` claims отсутствуют                    |

Рабочий лист помечает некоторые filter/metadata tasks как `Внедрения были`, а redirect/noindex/sitemap — `Закрыто`. В нём нет достаточной информации о среде и релизе, поэтому такие отметки не переименованы в production verification. Планы по canonical, filters, product data, category content и internal links описаны как рекомендации/подготовленная работа, а не как проверенный production effect.

## Содержимое и атрибуция

Созданы:

- `src/content/work/slabshop/index.mdx` — English.
- `src/content/work/slabshop-ru/index.mdx` — Russian.

Обе записи имеют общий `translationKey: slabshop`, локализованные title/headline/summary/alt, клиентские языки RU/UZ отдельно от локалей портфолио EN/RU и `draft: true`. Используется существующая discipline `digital`; схема, маршруты и hreflang не менялись.

В связной истории описаны контекст outdoor e-commerce, коммерческий и технический аудит, query-to-category/product mapping, product metadata, filters/variants, canonical/indexation/noindex, 301 mapping, product sitemap, контент и internal links. Частотность запросов не придумана и не приводится. Контент различает audit findings, recommendations и prepared work; подтверждённых тестовых или production-изменений и измеренных SEO-результатов не заявлено.

Формулировка от первого лица основана только на самоатрибуции владельца о широком участии в SEO. Конкретные задачи, даты, ответственность за implementation и права на публичное упоминание клиента требуют подтверждения; единоличная разработка и командный результат не приписаны.

## Изображения и publication gate

В обе локальные папки скопированы архивные `cover.webp`, `process.webp`, `evidence.webp`; оригиналы не редактировались. У process/evidence были повторяющиеся большие заголовки с названием кейса, поэтому созданы производные `process-review.webp` и `evidence-review.webp` с верхней частью, обрезанной без перезаписи исходников. Производные — 1400×600. В MDX подключены responsive Astro `Image` с локализованными alt, заданными intrinsic dimensions/sizes и `loading="lazy"` для inline media. Cover используется существующими Work card и detail hero компонентами. Вся artwork концептуальная, не client UI и не analytics evidence.

Обе версии остаются draft и не попали в production routes/cards. В sitemap их нет; при unset `siteUrl` sitemap не генерируется. `SITE_URL` и текущие языковые маршруты не изменены. A02 и Checkpoint C2 остаются Partial / blocked.

## Проверки

- `node --test tests/*.test.mjs` — 51/51 passed.
- `pnpm exec tsc --noEmit` — passed.
- `pnpm exec astro check` — passed, 0 errors/warnings/hints.
- `pnpm build` — passed, 13 pages; Slabshop detail routes/cards не созданы.
- `pnpm run format:check` — failed только на существующем `.zed/settings.json`; C10-файлы отдельно проходят Prettier, `.zed/settings.json` не изменялся.
- `pnpm exec prettier --check` по C10-файлам — passed после форматирования.
- `git diff --check` — passed.
- Отдельно проверены исходные копии/размеры изображений, отсутствие Slabshop URLs и внутренних spreadsheet references в production `dist`, и существующий EN-root/RU-`/ru/` route output.

Браузерного инструмента нет; viewport, keyboard, contrast, CLS и browser-console QA не заявляются.
