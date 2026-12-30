# Checkpoint I5 — RU/EN route matrix & feeds

**Итог: PASS.** Проверены I01–I14; обнаружен и исправлен один дубль SEO title. Production-домен не утверждён: публичная сборка остаётся заблокирована штатным release gate (это отдельный release blocker, а не ошибка route/feed checkpoint).

## 1. Матрица маршрутов

Проверочная сборка с временным origin содержала **34 HTML-файла: 33 обычные индексируемые страницы и отдельный `404.html`**. `/en/`-маршрутов и `/en/rss.xml` нет. Проверенные в сборке пути:

| Locale | Семейство                              | Реально сгенерированные маршруты                                                                                                                                                                                             |
| ------ | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EN     | Home                                   | `/`                                                                                                                                                                                                                          |
| EN     | Work index                             | `/work/`                                                                                                                                                                                                                     |
| EN     | Work detail                            | `/work/halden/`, `/work/juniper/`, `/work/kiln/`, `/work/kitebird/`, `/work/lumio/`, `/work/ostra/`, `/work/tidewater/`, `/work/veldt/`                                                                                      |
| EN     | Services, Studio, Contact              | `/services/`, `/studio/`, `/contact/`                                                                                                                                                                                        |
| EN     | Legal                                  | `/legal/privacy/`, `/legal/terms/`                                                                                                                                                                                           |
| EN     | Journal index                          | `/journal/`                                                                                                                                                                                                                  |
| EN     | Journal detail                         | `/journal/designing-for-motion-first/`, `/journal/inside-a-workshop-day/`, `/journal/kiln-one-year-on/`, `/journal/the-brief-we-wish-we-got/`, `/journal/what-a-good-launch-week/`, `/journal/why-we-start-with-one-colour/` |
| EN     | Journal categories                     | `/journal/category/craft/`, `/journal/category/process/`, `/journal/category/studio/`                                                                                                                                        |
| EN     | Pagination                             | Дополнительные страницы не созданы: текущие записи помещаются на первую страницу; дублей первой страницы нет.                                                                                                                |
| RU     | Home, Work index                       | `/ru/`, `/ru/work/`                                                                                                                                                                                                          |
| RU     | Work detail                            | Не созданы: в build нет опубликованных RU переводов; фиктивных detail URL нет.                                                                                                                                               |
| RU     | Services, Studio, Contact              | `/ru/services/`, `/ru/studio/`, `/ru/contact/`                                                                                                                                                                               |
| RU     | Legal                                  | `/ru/legal/privacy/`, `/ru/legal/terms/`                                                                                                                                                                                     |
| RU     | Journal index                          | `/ru/journal/`                                                                                                                                                                                                               |
| RU     | Journal detail, categories, pagination | Не созданы: нет опубликованных RU entries; пустые архивы и фиктивные переводы отсутствуют.                                                                                                                                   |
| EN/RU  | RSS                                    | `/rss.xml`, `/ru/rss.xml`                                                                                                                                                                                                    |
| Обе    | 404                                    | `404.html` — служебная страница, исключена из индексируемой матрицы и sitemap.                                                                                                                                               |

English routes остались без `/en/`, русские используют `/ru/`. Все перечисленные фактические страницы соответствуют build output. URL-ы content detail формируются по локальному slug; парность определяется переводом, не совпадением slug. Проверки fixtures подтвердили различающиеся slug, исключение draft и отсутствие URL при пропущенном переводе.

## 2. SEO

На каждой из 33 индексируемых страниц во временной HTTPS сборке проверены непустые title и description, один H1, ожидаемый `<html lang>`, Open Graph locale и self-canonical с завершающим `/`. EN использует `lang="en"` и `og:locale=en_GB`; RU — `lang="ru"` и `og:locale=ru_RU`. Canonical уникальны по фактическим URL; title проверены на дубли. Взаимные hreflang targets существуют и имеют обратные ссылки; ссылок на отсутствующие языковые версии не обнаружено. Дополнительных локализованных slug-переводов и RU category/pagination страниц нет, поэтому им не приписаны языковые альтернативы.

**Исправлено в ходе checkpoint:** `/journal/category/studio/` имел тот же title `Studio | Lucenta`, что и `/studio/`. В `src/pages/journal/category/[category]/[...page].astro` title архива теперь содержит `— Journal` (и номер страницы при наличии), что устраняет дубль без изменения H1/маршрута.

При сборке без `SITE_URL` canonical, `og:url` и hreflang отсутствуют, а sitemap не генерируется. Проверочный origin `https://checkpoint-i5.audit-domain.com` использовался только в тестовой сборке; финальная сборка без переменной и отсутствие origin в ней проверены отдельно.

## 3. RSS и sitemap

Обе ленты разобраны `fast-xml-parser`; XML валиден. `/rss.xml`: `en-GB`, 6 EN items. `/ru/rss.xml`: `ru-RU`, 0 items, корректная пустая лента. EN feed содержит только EN absolute article links на проверочный `SITE_URL`; RU feed не содержит EN items. Без `SITE_URL` обе ленты остаются валидными пустыми XML-документами (публикационные item URL не формируются). Тесты подтверждают locale-filter/draft suppression и discovery feed на соответствующих страницах. Ни `/en/rss.xml`, ни ссылки на отсутствующие item pages нет. Сборка с origin создала sitemap index и sitemap: они используют тот же origin и содержат опубликованные URL, не 404 и не feed URLs; без `SITE_URL` sitemap отсутствует.

## 4. Подтверждённые дефекты

| URL/файл                                                                             | Проблема                                | Исправление                                     | Приоритет / статус               |
| ------------------------------------------------------------------------------------ | --------------------------------------- | ----------------------------------------------- | -------------------------------- |
| `/journal/category/studio/`; `src/pages/journal/category/[category]/[...page].astro` | Дублировался title страницы `/studio/`. | Добавлен суффикс `— Journal` к title категории. | P2 / исправлено и перепроверено. |

Других подтверждённых ошибок маршрутов, внутренних HTML-ссылок, canonical, alternates, RSS или sitemap не найдено. Во всех собранных страницах просмотрены внутренние ссылки; внешние anchor-ссылки на Lucenta preview и `example.com` не обнаружены. Placeholder email в демо-тексте не является URL/ссылкой и относится к незавершённой персонализации P01/P09.

## 5. Ожидаемые ограничения

- RU work details, RU journal details, RU category archives и дополнительные страницы пагинации отсутствуют, поскольку соответствующего опубликованного контента недостаточно. Это отсутствие маршрутов, не 404-ссылки и не ошибка.
- На непарных страницах переключатель языка ведёт к существующему индексу целевого языка; на парных — к парному URL. Ссылок переключателя на отсутствующий маршрут не найдено.
- 404 — статический HTML-файл; фактический HTTP status и локализация неизвестного URL зависят от настройки хостинга и не подтверждены browser/HTTP-запросом.

## 6. Release blockers

1. `SITE_URL` не утверждён. `pnpm run check:production-origin` без переменной ожидаемо завершился ошибкой `SITE_URL is required...`; публичная сборка/выпуск заблокированы до решения владельца о production origin.
2. С `SITE_URL=https://checkpoint-i5.audit-domain.com` `pnpm run release:check` прошёл. Это временный аудитный origin, не production domain и не должен публиковаться.
3. Проверочная сборка с переменной после проверки не используется как итоговая: финальный `pnpm build` выполняется без `SITE_URL`.
4. Demo-контент/идентичность Lucenta и placeholder контакты остаются задачами фазы P и release-ограничениями, отражёнными в backlog; в I5 они не изменялись.

## 7. Непроверенные сценарии

- Браузер/Chrome DevTools MCP и Playwright в доступных инструментах отсутствовали. Не проверены реальные HTTP-статусы, мобильное меню при 390/1440 px, физическая клавиатурная навигация, управление/восстановление фокуса, горизонтальное переполнение, консоль браузера и reduced motion.
- 404 status на целевом хостинге проверить без deploy/preview невозможно; deploy не выполнялся.
- Визуальный UI и фактическое поведение menu/dialog не проверялись. Статические ссылки и HTML route/metadata проверены.

## 8. Выполненные проверки

- Все Node-тесты: 37 тестов, после завершения сборки без SITE_URL — PASS.
- `pnpm exec tsc --noEmit` — PASS.
- `pnpm exec astro check` — PASS, 0 errors / warnings / hints.
- `pnpm build` без `SITE_URL` — PASS; 34 HTML-файла, 2 RSS; временный origin не сохраняется.
- `SITE_URL=https://checkpoint-i5.audit-domain.com pnpm run release:check` — PASS (type/Astro check, build, format, origin gate).
- `pnpm run check:production-origin` без `SITE_URL` — ожидаемый отказ, release gate работает.
- `pnpm run format:check` — PASS.
- `git diff --check` — PASS.
- Временный origin build: метаданные/внутренние ссылки/hreflang reciprocity проверены; sitemap и оба RSS XML разобраны парсером.
