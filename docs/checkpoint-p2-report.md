# Checkpoint P2 — проверка персонализации профильных страниц

**Итог: BLOCKED.** Статические критерии профильных страниц и SEO проверены по сгенерированному HTML. Обнаруженные пустые contact/work CTA минимально исправлены. Браузерный QA на 390/768/1440 px, проверка поведения мобильного меню, клавиатуры и browser console не выполнены: браузерный инструмент и browser automation package в окружении недоступны.

## Точные критерии P2

Checkpoint P2 в `docs/task-backlog.md` задан как **review главных профильных страниц и визуального ритма**. В `docs/implementation-plan.md` P-checkpoints требуют source и route review. Для этого checkpoint применены критерии связанных завершённых задач:

- **P04 / About:** профиль описывает одного специалиста; публикуются только подтверждённые факты; отсутствуют фиктивные команда, логотипы, награды, офисы и карьера; проверить RU/EN metadata, изображения/alt/dimensions, responsive и keyboard/browser.
- **P05 / Expertise:** три утверждённых направления — Technical SEO, Search Analytics и Website Optimization — с локализованными описаниями и темами; никаких неподтверждённых deliverables, цен, пакетов, гарантий, результатов или demo-case references; пустые секции не рендерятся.
- **P09 / Contact:** только реальный способ связи; форма не активна без endpoint; не имитируется отправка; нет demo FAQ, бюджетов, адресов и фиктивных CTA; проверить обе локали, metadata и keyboard/accessibility flow.
- По текущему запросу дополнительно проверены утверждённые имя/роль, естественность RU/EN текста, отсутствие Lucenta, неподтверждённой биографии/регалий/цифр/портретов/контактов, а также navigation и LocaleSwitcher.

## Проверенные страницы

- `/services/`, `/ru/services/`
- `/studio/`, `/ru/studio/`
- `/contact/`, `/ru/contact/`

Проверены соответствующие generated files `dist/services/index.html`, `dist/ru/services/index.html`, `dist/studio/index.html`, `dist/ru/studio/index.html`, `dist/contact/index.html`, `dist/ru/contact/index.html`.

## Подтверждённые находки

- В Expertise есть три SEO-направления с описаниями и темами, локализованными для EN/RU. В output нет demo Work cards, цен, гарантий или статистики результата.
- About показывает только подтверждённое имя и роль, три направления и нейтральное описание рабочего подхода. В generated HTML нет биографии с неподтверждёнными сроками/опытом, регалий, клиентов, команды, адресов и изображений.
- Contact показывает имя, роль и честное уведомление об отсутствии публичного способа связи. Формы, `mailto:`, `tel:`, email и socials в output нет.
- Общий desktop/mobile menu и LocaleSwitcher присутствуют на всех проверенных страницах. Маршруты разделов и языковые пары соответствуют route table; switcher задаёт EN↔RU alternate paths.
- Page-level structured data отключена на этих страницах (`includeSiteSchema={false}`); в generated HTML нет JSON-LD и вымышленной Organization schema.
- В источнике `src/config/localized-pages.ts` ещё существуют отдельные старые русские `studio`/`contact` demo strings, но текущие профильные страницы их не используют; в проверенных HTML они отсутствуют. В рамках P2 не выполнялась unrelated очистка конфигурации.

## Дефекты и исправления

1. **Пустые contact CTA на Expertise/About.** Общий header и footer показывали «Start a project» / «Let’s talk» и ссылались на Contact, где публичного канала связи нет. На локализованных `ServicesPage` и `StudioPage` включено существующее `showSiteDetails={false}` — тот же механизм, который уже применяется на Home и Contact. Это убирает фиктивные CTA и не меняет навигационные маршруты.
2. **Work CTA без опубликованных кейсов на About.** `View work` / «Смотреть проекты» вёл в существующий, но пустой Work index, поскольку все SEO-кейсы остаются draft. Ссылка теперь показывается только при наличии опубликованного Work для текущей локали (`getWork(locale)`); в текущей production-сборке она скрыта. Ссылка на Expertise остаётся, поскольку ведёт на заполненную страницу.
3. **Повтор слова в RU Expertise description.** Формулировка дважды использовала «оптимизация». Исправлено на естественное «техническое SEO, поисковая аналитика и оптимизация сайтов» без расширения подтверждённого позиционирования.

Контактный пункт в обычной навигации сохранён: это доступная страница с прозрачным состоянием «контакт не предоставлен», а не обещание связаться.

## SEO и generated HTML

Для проверки абсолютных URL выполнена сборка с временным HTTPS origin `https://checkpoint-p2-review.net`, заданным только в окружении процесса. После HTML проверки выполнена финальная обычная `pnpm build` без `SITE_URL`; конфигурация не менялась.

- **Title:** EN `SEO Expertise | Nikita Kiryasov`, `About | Nikita Kiryasov`, `Contact | Nikita Kiryasov`; RU `SEO-компетенции | Никита Кирясов`, `Обо мне | Никита Кирясов`, `Контакты | Никита Кирясов`.
- **Description:** уникальны для каждого route и локализованы; содержат только имя, подтверждённую роль/направления или отсутствие контактных данных. RU Expertise description обновлён на естественную формулировку без повторения «оптимизация».
- **H1:** локализованные `SEO Expertise` / `SEO-компетенции`, `About` / `Обо мне`, `Contact` / `Контакты`.
- **HTML lang:** `en` на unprefixed страницах, `ru` на `/ru/`.
- **OG:** `og:type=website`, `og:title`, `og:description`, `og:site_name` и корректная локаль (`en_GB` / `ru_RU`). `og:url` присутствует только при временном origin; утверждённого share image нет, поэтому `og:image` опущен.
- **Canonical/hreflang:** во временной сборке self-canonical и абсолютные взаимные `hreflang=en`/`ru` проверены для трёх route pairs. В финальном output без `SITE_URL` canonical и абсолютные hreflang отсутствуют согласно текущей архитектуре.
- **Structured data:** на всех шести маршрутах JSON-LD отсутствует, Organization schema не выводится.

## Автоматические проверки

- `node --test tests/*.test.mjs` — **PASS**, 52/52.
- `pnpm exec tsc --noEmit` — **PASS**.
- `pnpm exec astro check` — **PASS**, 0 errors / warnings / hints.
- `pnpm build` с временным HTTPS `SITE_URL` — **PASS**; абсолютные canonical/hreflang проверены по generated HTML.
- `pnpm build` без `SITE_URL` — **PASS**; финальный `dist` проверен, canonical/hreflang отсутствуют.
- Дополнительная проверка output всех шести страниц — **PASS**: без форм, контактов, demo identity, Organization schema и contact CTA.
- `pnpm run format:check` — **FAIL** только на существующем `.zed/settings.json`; файл не изменялся. `git diff --check` — **PASS**. Prettier не определяет parser для `.astro` при выборочной проверке напрямую; для Markdown/config targeted format проверен отдельно.

## Непроверенные сценарии

- Не выполнены screenshots и визуальная оценка 390, 768, 1440 px, реальная проверка responsive/overflow и визуального ритма.
- Не выполнены browser console review, открытие/закрытие mobile menu и LocaleSwitcher с клавиатуры, проверка focus restoration и реальных browser interaction states.
- Статический HTML подтверждает markup и ссылки, но не заменяет браузерную проверку.

## Соседние статусы и границы

P1 оставлен **BLOCKED** без изменений. C2 и A02 оставлены **Partial / blocked** без изменений. P3, P5 и S01 не начинались. Коммит и деплой не выполнялись.
