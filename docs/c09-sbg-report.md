# C09 — Soft Business Group (SBG)

**Статус реализации: подготовлено RU/EN, обе версии draft-only.** Production-релиз, публикационное разрешение и персональная атрибуция не подтверждены. Этот отчёт фиксирует C09; C10 и Checkpoint C5 не начинались.

## Источники и доступ

Запрошенная вложенная папка `C:/Users/admin/Documents/Python/portfolio-case-sourcepack/portfolio-case-sourcepack/` отсутствует. Source pack найден в `C:/Users/admin/Documents/Python/portfolio-case-sourcepack/`; из него прочитаны `LUCENTA_VISUAL_STYLE_GUIDE.md`, `REVIEW_AND_PERMISSIONS.md`, case RU/EN, `sources.md`, `visuals.md`, `metadata.json` и `evidence-ledger.csv`.

В ledger SBG есть записи:

- `sbg-scope` — аудиторские направления, подготовка hreflang/metadata/image changes, WebP и QA тестовой сборки; личная ответственность за отдельные implementation items не подтверждена.
- `sbg-metric` — high-level summary: 65 RU hreflang issues, QA 150 RU/UZ pages on staging, 118 WebP assets and aggregate 75 → 7.6 MB; production deployment pending at time of that audit. Локатор сам помечает точный период/range как требующий подтверждения.

Внутренняя Google Sheet, указанная в `sources.md`, запрошена через CSV export без учётных данных и вернула **HTTP 401**. Первичные строки/URL и точную дату измерений независимо сверить не удалось. Внутренний URL в SBG MDX и `dist` не помещён.

## Source-to-claim и статусы

| Публичное draft-утверждение                                                                                      | Source ID / основание                                                                           | Статус и ограничение                                                                                                |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 65 RU URL с hreflang issues; task brief описывает их как отсутствующие обратные ссылки                           | `sbg-metric`; ledger summary говорит только о hreflang issues                                   | `audit-finding`; точные URL и date не доступны, поэтому source summary не уточняет тип issue до проверки строк      |
| 75 URL с дублирующимися Title/Description; 294 изображения без размеров; 118 изображений >100 KB                 | Числа приведены в task brief, но отсутствуют как отдельные строки в доступном ledger/case files | `audit-finding`, помечены непроверенными draft notes; до публикации нужна первичная таблица и метод/denominator     |
| Подготовка логики hreflang, шаблонов Title/Description и требований к dimensions                                 | `sbg-scope`                                                                                     | `prepared`, не утверждается release или sole developer implementation                                               |
| 118 подготовленных WebP; общий объём 75 MB → 7.6 MB                                                              | `sbg-metric`                                                                                    | `prepared`, не SEO-result. Нет per-file manifest; не утверждается, что это те же 118 изображений, которые >100 KB   |
| QA на 150 RU/UZ страницах; сообщено об отсутствии соответствующих hreflang/metadata issues в проверенной выборке | `sbg-metric`                                                                                    | `test-verified`, только test/staging sample; URL list, date и метод проверки отсутствуют, production не подтверждён |
| Рост rankings, organic traffic, leads или sales                                                                  | Данных нет                                                                                      | Не заявлен; `measured-seo-result` отсутствует                                                                       |

## Личная атрибуция и production status

Тексты от первого лица описывают широкое участие владельца в SEO как его самоатрибуцию и не заявляют единоличную разработку или выкладку технических исправлений. Командные workstreams отделены от подготовленных задач и QA. В source summary релиз на production ожидался; текущее состояние сайта не проверено. Перед публикацией остаются client/agency permission, точные личные задачи, даты, source rows, QA methodology и текущий release status.

## Записи и визуальные материалы

Созданы:

- `src/content/work/sbg/index.mdx` — English.
- `src/content/work/sbg-ru/index.mdx` — Russian.

Обе записи используют `translationKey: sbg`, slug `sbg`, локализованные metadata/alt, язык клиентского сайта RU/UZ отдельно от локалей портфолио EN/RU, и `draft: true`. `disciplines: [digital]` соответствует текущей schema. Обе версии разделяют audit findings, prepared work и test verification; production claims отсутствуют.

В обе папки скопированы архивные `cover.webp`, `process.webp`, `evidence.webp`. В process/evidence были крупные встроенные заголовки с повтором названия кейса; чтобы убрать дубли, созданы `process-review.webp` и `evidence-review.webp` с верхней полосой, обрезанной без перезаписи исходных копий. Производные — 1400×600, соответствующие размеры заданы в Astro `Image`; widths/sizes адаптивны, process/evidence lazy-loaded. Cover использует intrinsic dimensions и eager hero/lazy card поведение существующих компонентов. Assets концептуальные, не скриншоты SBG, Screaming Frog или аналитики.

## Publication gate и проверки

Обе записи остаются draft. Production build не создал SBG detail routes/карточки; в HTML нет SBG claim IDs или внутренних spreadsheet URLs. Sitemap не генерируется, потому что `siteConfig.siteUrl` не утверждён; SITE_URL не менялся. **Checkpoint C2 и A02 не изменены** (Partial / blocked).

Выполнено:

- `node --test tests/*.test.mjs` — 51/51 passed.
- `pnpm exec tsc --noEmit` — passed.
- `pnpm exec astro check` — passed, 0 errors/warnings/hints.
- `pnpm build` — passed, 13 pages; SBG detail routes не созданы.
- `pnpm run format:check` — failed только на существующем `.zed/settings.json`, который не изменялся; для SBG MDX выполнен отдельный Prettier check.
- `git diff --check` — passed.
- Дополнительно проверены translation metadata, draft flags, исходные asset-копии, размеры derived assets, production routes/cards и отсутствие внутреннего spreadsheet URL в `dist`.

Браузерного инструмента нет; viewport, keyboard, contrast, CLS и browser console QA не заявляются.

**C09 готов как локальная RU/EN draft-пара.** Непроверенные строки источника и permission/attribution gate остаются блокерами публикации, а не поводом повышать статус тестовых работ до production.
