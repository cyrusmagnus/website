# Checkpoint P4 — Contact & Legal Publication Safety

**Итог: PASS по Contact/Legal.** Дефект исправлен: обе Contact-страницы показывают имя владельца и роль в видимом содержимом `<main>`. Legal URL и неподтверждённые шаблонные тексты не публикуются. Этот PASS относится только к границам Contact/Legal и **не означает готовность всего сайта к production**. A02 остаётся **Partial / blocked**; production origin не выбран.

## 1. Критерии Checkpoint P4

Точный критерий implementation plan: после P10 Contact/legal безопасны; checkpoint включает source и route review. Критерии P09/P10:

- Contact показывает только реальный способ связи либо честно сообщает, что он не утверждён; имя и роль соответствуют подтверждённой идентичности.
- Нет формы без endpoint, ложного успеха, demo FAQ, бюджетов, сроков, адресов, телефонов, соцсетей и пустых контактных CTA.
- EN/RU имеют локализованные Title, Description, H1, HTML lang и OG metadata.
- Privacy/Terms описывают только подтверждённую обработку или сняты с публикации; юридические сведения не выдумываются.
- Проверены реальные production routes/output, sitemap/hreflang при доступном origin, внутренние ссылки, footer/header, архивные тексты и редиректы.
- `SITE_URL` не подменяется выдуманным production origin; публичный release без approved HTTPS origin блокируется.

## 2. Проверенные маршруты и результат Contact

Проверены `/contact/` и `/ru/contact/`, их route entries и финальные HTML:

- `/contact/` — `dist/contact/index.html`, lang `en`, Title `Contact | Nikita Kiryasov`, H1 `Contact`.
- `/ru/contact/` — `dist/ru/contact/index.html`, lang `ru`, Title `Контакты | Никита Кирясов`, H1 `Контакты`.
- В видимом `<main>` EN отображаются **Nikita Kiryasov · SEO Specialist**; RU — **Никита Кирясов · SEO-специалист**.
- Имя и роль централизованы в `publicIdentity` в `src/config/site.ts`; `ContactPage.astro` выводит локализованную пару рядом с сообщением о недоступности контактного канала. Второй независимый источник идентичности не добавлен.
- Описания локализованы, OG locale/title/description присутствуют. Без `SITE_URL` canonical, `og:url` и hreflang отсутствуют, как предусмотрено.
- Contact не выводит форму, success copy, CTA с пустым href, контакты, socials, availability, бюджеты или FAQ.

### Исправленный дефект

Предыдущий D1 устранён в `src/components/pages/ContactPage.astro`: добавлена короткая видимая строка имени и роли, с типографикой существующего `.meta`. Значения читаются из `src/config/site.ts` через `publicIdentity`, построенный на централизованных именах `siteNames`; `siteConfig.tagline` использует EN роль из той же конфигурации. Добавлен тест, который извлекает только `<main>` из сгенерированного HTML, исключает скрытые/script/style/template элементы и проверяет обе строки для двух локалей.

## 3. Legal и остальная публичная поверхность

Проверены `/legal/privacy/`, `/ru/legal/privacy/`, `/legal/terms/`, `/ru/legal/terms/`:

- Четыре HTML отсутствуют в `dist`; файлы маршрутов отсутствуют в `src/pages/legal/**` и `src/pages/ru/legal/**`.
- Historical keys `privacy`/`terms` в `src/config/routes.ts` не создают страницы. Unit-тест сохраняет проверку отсутствия route files.
- `legalNavigation` пуст в `src/config/site.ts`; ссылки на legal URL не обнаружены в публичном HTML и навигационных компонентах.
- Нет legal redirects, `hreflang` на legal или архивных шаблонных документов в output.
- В 13 собранных HTML не найдены `privacy@example.com`, демонстрационные `@example.com` контакты, `Lucenta Studio Ltd`, fake Organization JSON-LD, template FAQ или фиктивное success-сообщение.
- Не найдены пустые `mailto:` и `href="#"`; якоря `#top`/`#content` не являются пустыми ссылками. Все проверенные root-relative internal links разрешаются.
- Нет опубликованных утверждений, позволяющих считать хостинговые журналы или обработку данных установленными фактами.

## 4. Sitemap, hreflang и release origin

- `pnpm build` без `SITE_URL` прошёл; сгенерировано **13 HTML**. Sitemap не генерируется без origin; legal URL в output отсутствуют.
- Canonical, `og:url` и hreflang отсутствуют без origin, в том числе на Contact. Hreflang на неподтверждённые legal URL не выводится.
- `pnpm run check:production-origin` без `SITE_URL` продолжает ожидаемо блокировать release: `SITE_URL is required before public release`.
- Временный HTTPS origin в этом исправлении не задавался — он не нужен для проверки исправленного видимого содержимого, и production origin владельцем не утверждён. Sitemap с origin повторно не проверялся.

**Release blocker вне статуса P4:** production origin `SITE_URL` не выбран. Публичный контакт также остаётся отложенным; сайт не следует публиковать до закрытия условий A02/release gate.

## 5. Проверка публикационной безопасности

- Не добавлены контакты, endpoint, форма, CTA, редиректы или юридические тексты.
- `siteConfig.email`, socials и studios остаются пустыми; `siteConfig.contact.enabled` остаётся `false`, action пуст.
- Шаблонные Legal тексты не генерируются и не попадают в `dist`.
- Идентичность отображается только как подтверждённые имя и роль.

## 6. Проверки

| Команда / проверка                                                              | Результат                                                                                        |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `pnpm build` при unset `SITE_URL`                                               | PASS — 13 страниц                                                                                |
| `pnpm exec node --experimental-strip-types --test tests/*.test.mjs` после build | PASS — **44/44**, включая новый тест Contact visible main content                                |
| `pnpm exec tsc --noEmit`                                                        | PASS                                                                                             |
| `pnpm exec astro check`                                                         | PASS — 0 errors, 0 warnings, 0 hints                                                             |
| `pnpm run format:check`                                                         | PASS после форматирования затронутых теста и отчёта                                              |
| `git diff --check`                                                              | PASS                                                                                             |
| `pnpm run check:production-origin` с unset `SITE_URL`                           | ожидаемый отказ — release блокируется                                                            |
| `dist/contact/index.html`, `dist/ru/contact/index.html`                         | PASS — проверка тестом видимого текста внутри `<main>`: локализованные имя + роль                |
| legal HTML, публичные ссылки/footer, контакты/forms/FAQ, локальные ссылки       | PASS — legal routes отсутствуют, недопустимые маркеры и битые внутренние ссылки не найдены       |
| Browser: 390/1440 px, LocaleSwitcher, мобильное меню, keyboard/focus и console  | **Не проверено** — браузерный инструмент недоступен                                              |
| Build/sitemap с approved HTTPS origin                                           | **Не проверено** — origin не выбран владельцем; не является причиной P4 Contact/Legal результата |

## 7. Итог и backlog

**Checkpoint P4: PASS по Contact/Legal.** Контактные страницы показывают подтверждённые имя и роль, а legal материалы не публикуются. Этот статус не является release approval и не закрывает A02.

**A02: Partial / blocked.** Production origin не утверждён; публичный контакт отложен; release gate без `SITE_URL` продолжает блокировать выпуск.

В `docs/task-backlog.md` изменён только статус Checkpoint P4. Следующая ещё не выполненная задача backlog — **C01: расширить модель case content с locale pairing и стабильным ключом**. К C01 не переходили.
