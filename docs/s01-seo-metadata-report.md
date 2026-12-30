# S01 — canonical, hreflang и языковая парность

**Итог S01: PASS.** Проверены текущие production HTML routes, парные маршруты EN/RU, поведение для drafts, пагинации и категорий. Исправлены canonical на `noindex` 404, draft/unpaired alternates и alternate на несопоставленные Journal pagination/category URLs. Это не означает готовность production release: `SITE_URL` не утверждён, browser QA и live-проверка Google Search Central не выполнялись.

## 1. Точные критерии S01

Backlog формулирует задачу как **«Проверить canonical, hreflang и языковую парность»**. Точные критерии в `docs/implementation-plan.md` (S01):

- выдавать self-canonical и взаимные alternates только для точных опубликованных переводов;
- зафиксировать locale code, root/`x-default`, pagination/category behavior;
- каждая RU/EN пара ссылается взаимно; нет canonical на другой язык, dead alternate, duplicate URL или hreflang для draft;
- провести HTML audit built pages по route-pair manifest и проверить Google Search Central hreflang rules перед релизом.

Маршрутный контракт из A03: EN — default без `/en/`, RU — `/ru/`; hreflang codes — `en`/`ru`; `/` — настоящая EN-страница, поэтому `x-default` не используется; без утверждённого `SITE_URL` production canonical/absolute alternates не выводятся. Полный S02 metadata audit не начинался.

## 2. Проверенные страницы

В обеих production-сборках проверены 12 опубликованных index routes:

- Главная: `/`, `/ru/`.
- Work: `/work/`, `/ru/work/`.
- Expertise: `/services/`, `/ru/services/`.
- About: `/studio/`, `/ru/studio/`.
- Insights/Journal: `/journal/`, `/ru/journal/`.
- Contact: `/contact/`, `/ru/contact/`.
- 404: `dist/404.html` — отдельная непубличная `noindex` страница.

Work detail и Journal detail routes в production не генерируются: все Work/Journal content entries остаются drafts. Категории Journal и дополнительные страницы пагинации также не генерируются, так как опубликованных статей сейчас нет. Их route-helper поведение отдельно покрыто fixture tests.

## 3. Матрица canonical

Тестовая сборка использовала только временный origin процесса `https://checkpoint-s01-audit.net`; ни `.env`, ни конфиг, ни исходники не менялись.

| EN path      | Ожидаемый EN self-canonical                  | RU path         | Ожидаемый RU self-canonical                     |
| ------------ | -------------------------------------------- | --------------- | ----------------------------------------------- |
| `/`          | `https://checkpoint-s01-audit.net/`          | `/ru/`          | `https://checkpoint-s01-audit.net/ru/`          |
| `/work/`     | `https://checkpoint-s01-audit.net/work/`     | `/ru/work/`     | `https://checkpoint-s01-audit.net/ru/work/`     |
| `/services/` | `https://checkpoint-s01-audit.net/services/` | `/ru/services/` | `https://checkpoint-s01-audit.net/ru/services/` |
| `/studio/`   | `https://checkpoint-s01-audit.net/studio/`   | `/ru/studio/`   | `https://checkpoint-s01-audit.net/ru/studio/`   |
| `/journal/`  | `https://checkpoint-s01-audit.net/journal/`  | `/ru/journal/`  | `https://checkpoint-s01-audit.net/ru/journal/`  |
| `/contact/`  | `https://checkpoint-s01-audit.net/contact/`  | `/ru/contact/`  | `https://checkpoint-s01-audit.net/ru/contact/`  |

У всех 12 indexable pages обнаружен ровно один self-canonical с завершающим `/`; он не пересекает локаль и не содержит query/fragment. Не найдено дубликатов, `/en/` или draft/demo canonical.

В обычной финальной сборке без `SITE_URL` canonical отсутствует согласно конфигурации. У 404 canonical также отсутствует: до изменения он указывал на несуществующий `/404/`, несмотря на `noindex`; теперь `noindex` layout не выводит canonical.

## 4. Матрица hreflang и языковая парность

| Пара          | EN HTML указывает на                    | RU HTML указывает на                    |
| ------------- | --------------------------------------- | --------------------------------------- |
| Главная       | `en → /`, `ru → /ru/`                   | `en → /`, `ru → /ru/`                   |
| Work index    | `en → /work/`, `ru → /ru/work/`         | `en → /work/`, `ru → /ru/work/`         |
| Expertise     | `en → /services/`, `ru → /ru/services/` | `en → /services/`, `ru → /ru/services/` |
| About         | `en → /studio/`, `ru → /ru/studio/`     | `en → /studio/`, `ru → /ru/studio/`     |
| Journal index | `en → /journal/`, `ru → /ru/journal/`   | `en → /journal/`, `ru → /ru/journal/`   |
| Contact       | `en → /contact/`, `ru → /ru/contact/`   | `en → /contact/`, `ru → /ru/contact/`   |

В тестовом HTML пары абсолютные, взаимные, с одной записью на каждую локаль. `x-default` отсутствует по A03 policy. `/en/` нигде не выводится.

Для Work и Journal detail pairs тесты используют разные локализованные slugs и одинаковый `translationKey`. Hreflang paths возвращаются только если существуют обе опубликованные записи; отсутствующая или draft-переводная версия не получает alternate. Draft detail preview получает `noindex` и не выдаёт canonical/hreflang. Для Journal page 1 остаётся реальная пара индексов, page 2 не ссылается на RU page 1; EN-only category pages больше не выводят self-only hreflang. Нет опубликованных detail/category/page-2 routes, поэтому эти состояния подтверждены route-helper tests, а не production HTML.

## 5. Title, Description, H1, lang и Open Graph

На 12 опубликованных index pages тесты подтвердили ровно один уникальный title и description, один H1, корректный HTML `lang`, ровно по одному `og:title`, `og:description`, `twitter:title` и `twitter:description`. OG и Twitter title/description совпадают с локализованными page title/description. OG locale — `en_GB` для EN и `ru_RU` для RU. Утверждённых социальных изображений пока нет; `og:image` и `twitter:image` опущены. `og:url` абсолютен и self-referential только в тестовой origin-сборке.

| Route           | Title / H1                                              | Description                                                                                                                          | `lang` / `og:locale` |
| --------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `/`             | `Nikita Kiryasov — SEO Portfolio` / `Nikita Kiryasov`   | The personal SEO portfolio of Nikita Kiryasov, SEO Specialist, focused on technical SEO, search analytics, and website optimization. | `en` / `en_GB`       |
| `/ru/`          | `Никита Кирясов — SEO-портфолио` / `Никита Кирясов`     | Персональное SEO-портфолио Никиты Кирясова, SEO-специалиста. Техническое SEO, поисковая аналитика и оптимизация сайтов.              | `ru` / `ru_RU`       |
| `/work/`        | `SEO Work \| Nikita Kiryasov` / `SEO work`              | SEO work by Nikita Kiryasov across technical SEO, search analytics, and website optimization.                                        | `en` / `en_GB`       |
| `/ru/work/`     | `SEO-портфолио \| Никита Кирясов` / `SEO-проекты`       | Работы Никиты Кирясова в области технического SEO, поисковой аналитики и оптимизации сайтов.                                         | `ru` / `ru_RU`       |
| `/services/`    | `SEO Expertise \| Nikita Kiryasov` / `SEO Expertise`    | SEO expertise of Nikita Kiryasov: technical SEO, search analytics, and website optimization.                                         | `en` / `en_GB`       |
| `/ru/services/` | `SEO-компетенции \| Никита Кирясов` / `SEO-компетенции` | Профессиональные направления Никиты Кирясова в SEO: техническое SEO, поисковая аналитика и оптимизация сайтов.                       | `ru` / `ru_RU`       |
| `/studio/`      | `About \| Nikita Kiryasov` / `About`                    | Nikita Kiryasov is an SEO Specialist focused on technical SEO, search analytics, and website optimization.                           | `en` / `en_GB`       |
| `/ru/studio/`   | `Обо мне \| Никита Кирясов` / `Обо мне`                 | Никита Кирясов — SEO-специалист. Основные направления: техническое SEO, поисковая аналитика и оптимизация сайтов.                    | `ru` / `ru_RU`       |
| `/journal/`     | `Insights \| Nikita Kiryasov` / `Insights`              | SEO notes and research on technical SEO, search analytics, website optimization, and SEO research.                                   | `en` / `en_GB`       |
| `/ru/journal/`  | `Материалы \| Никита Кирясов` / `Материалы`             | Заметки и исследования о техническом SEO, поисковой аналитике, оптимизации сайтов и SEO-исследованиях.                               | `ru` / `ru_RU`       |
| `/contact/`     | `Contact \| Nikita Kiryasov` / `Contact`                | Public contact details for Nikita Kiryasov have not been provided.                                                                   | `en` / `en_GB`       |
| `/ru/contact/`  | `Контакты \| Никита Кирясов` / `Контакты`               | Публичные контактные данные Никиты Кирясова пока не указаны.                                                                         | `ru` / `ru_RU`       |

В этих outputs нет `meta name=author`, фиктивной Organization JSON-LD, Lucenta/демо-описаний, клиентских detail URL или test/preview origin в production metadata. EN JSON-LD, где он есть, описывает только `WebSite`; не добавляет автора или организацию.

**404:** `noindex`, canonical и hreflang отсутствуют. Исходный static HTML начинается с EN `lang`/title; inline script переключает видимый panel, `lang`, title и description для RU pathname. Эта client-side локализация 404 остаётся отдельной границей полного S02 metadata audit; S01 её не перестраивает.

## 6. Найденные дефекты

1. `noindex` 404 наследовал canonical `https://origin/404/`, хотя такой index route отсутствует. Это не self-canonical опубликованной страницы.
2. Journal translation helper мог вернуть опубликованный перевод для draft current entry; detail template также создавал self-only hreflang для unpaired published articles.
3. Journal index pagination повторяла пару index alternates для каждой страницы; category template выводил self-only `hreflang=en` без RU counterpart.
4. Draft Work/Journal previews в dev могли выводить canonical/alternate metadata, поскольку layout использовал dev request origin, а templates не ставили `noindex`.

## 7. Выполненные исправления

- `BaseLayout.astro`: исключил canonical и hreflang для `noindex` pages. Это убирает некорректный canonical 404 и защищает noindex preview.
- `work-routes.ts` и `journal-routes.ts`: добавлены парные alternate path helpers; они связывают реальные локализованные slugs по `translationKey` и возвращают paths только при двух опубликованных записях. Для draft current entry результат пустой.
- Work/Journal detail templates ставят `noindex` на draft preview и передают только проверенные alternate paths.
- Journal index emits pair only on page 1; pagination pages не ссылаются на несоответствующий RU index. Category routes не выдают alternates, пока реальной RU category pair нет.
- Site origin, A02, content draft flags и route contracts не менялись.

## 8. Тесты

Добавлены/расширены проверки:

- Work/Journal published pairs с различающимися localized slugs создают точные взаимные paths; missing/draft translations и draft current entries — нет.
- Journal index alternate существует только для page 1.
- Built HTML проверяется на точное число canonical/hreflang, self-canonical, взаимную EN/RU пару, уникальность и отсутствие `/en/`/`x-default`.
- 404 остаётся `noindex` без canonical/hreflang.
- В тех же 12 built pages проверяется единственность Title/Description/H1 и OG/Twitter metadata consistency.

## 9. Сборки и checks

- Тестовая SEO-сборка `SITE_URL=https://checkpoint-s01-audit.net pnpm build` — **PASS**, 13 pages; этот origin использован только в окружении процесса.
- HTML audit тестовой сборки — **PASS**: 12 indexable pages имеют self-canonicals и точные reciprocal alternates; 404 — noindex без canonical/hreflang.
- `SITE_URL=https://checkpoint-s01-audit.net node --test tests/*.test.mjs` — **PASS**, 53/53.
- Live dev HTTP audit — **PASS**, all 26 draft detail routes returned HTTP 200 with `noindex` and without canonical/hreflang.
- Обычная финальная `pnpm build` без `SITE_URL` — **PASS**, 13 pages; `SITE_URL` был unset. В финальном `dist` нет временного origin, canonical/hreflang (это ожидаемо без production origin), `/en/`, sitemap или Work draft routes.
- `node --test tests/*.test.mjs` после обычной сборки — **PASS**, 53/53.
- `pnpm exec tsc --noEmit` — **PASS**.
- `pnpm exec astro check` — **PASS**, 94 files; 0 errors, 0 warnings, 0 hints.
- `pnpm run format:check` — **FAIL** только на существующем `.zed/settings.json`; не изменял его. Targeted Prettier для изменённых TS/MJS — **PASS**. Prettier Astro parser/plugin в проекте отсутствует; отдельный вызов для `.astro` подтвердил отсутствие parser. Astro syntax/type check прошёл.
- `git diff --check` — **PASS**.

## 10. Ограничения

- Production origin не утверждён, поэтому финальная обычная сборка правильно не содержит абсолютных canonical/hreflang; production-domain validation и release readiness не заявляются.
- Browser tool и Playwright/Puppeteer dependencies отсутствуют. Визуальный browser QA не выполнялся.
- Live Google Search Central check не выполнялся: web/search tool в среде недоступен. Перед публичным релизом сверить рекомендации по reciprocal hreflang.
- Не было опубликованных Work/Journal details/category/pagination pages для проверки их фактического production HTML; поведение парных detail routes проверено fixture tests, draft previews дополнительно проверены HTTP audit.
- S02 и остальные S tasks не начинались. RU metadata 404 в исходном HTML client-side меняется и остаётся за пределами S01.

## 11. Итог и статус

**S01: PASS** по указанным backlog критериями и проверенному HTML output. Это не release approval и не production readiness. `P1`, `P2`, `C2`, `A02` не изменялись; `S02–S08` не выполнялись. Коммитов и деплоя нет.
