# Checkpoint P3 — Journal и отсутствие demo-контента

**Итог: PASS по критериям P3.** Все шесть демонстрационных Journal entries остаются в источниках как `draft: true`, но отсутствуют в production routes, HTML, RSS и sitemap. Dev preview оставлен доступным, однако каждый draft card и detail показывает локализованную пометку о неопубликованном черновике; для draft detail не генерируется Article JSON-LD.

## Точные критерии P3

Точная строка Checkpoint P3 в `docs/task-backlog.md`: **«проверить отсутствие фиктивного Journal-контента в production»**. Контекст принят из P06–P08 и контрольных точек плана: demo entries не заменять новыми текстами; production HTML, routes, RSS и sitemap не должны представлять demo-материалы как опубликованный контент; metadata и авторы демо не должны попадать в public output. Dev-preview допускается, но должен ясно обозначать unpublished draft.

## Проверенные маршруты

**Production build:**

- `/journal/` и `/ru/journal/` — локализованные пустые индексы.
- Все шесть detail slugs отсутствуют: `/journal/what-a-good-launch-week/`, `/journal/designing-for-motion-first/`, `/journal/inside-a-workshop-day/`, `/journal/kiln-one-year-on/`, `/journal/why-we-start-with-one-colour/`, `/journal/the-brief-we-wish-we-got/`.
- Category routes не создаются, поскольку production не содержит entries.
- `/rss.xml` и `/ru/rss.xml` доступны и не содержат items.

**Фактически запущенный Astro dev на `localhost:4321` (существовал до проверки; не запускал и не останавливал):**

- `/journal/` и `/ru/journal/`.
- Все шесть английских draft detail routes из списка выше — HTTP 200 и видимая пометка draft preview.
- `/journal/category/process/`, `/journal/category/craft/`, `/journal/category/studio/` — HTTP 200 и пометки на карточках.
- `/` — без demo-статей; навигация ведёт на `/journal/`.
- `/rss.xml` и `/ru/rss.xml` — HTTP 200, без draft items.
- RU detail drafts отсутствуют; `/ru/journal/` честно показывает локализованное пустое состояние.

## Найденное и исправленное

До исправления dev отдавал draft cards и все шесть detail pages с HTTP 200, показывал demo dates/bylines/covers и генерировал Article JSON-LD без заметного предупреждения. Это могло выглядеть как готовые публикации портфолио.

- `EntryCard.astro` теперь помечает каждый draft в dev локализованным текстом «Unpublished draft preview — not part of the public portfolio.» / «Локальный предпросмотр: черновик не опубликован в портфолио.»
- Journal detail показывает ту же заметную пометку в шапке только для draft в dev.
- `src/pages/journal/[slug].astro` не передаёт draft в `articleSchema`; production publication gate не менялся.
- Исходные шесть MD-файлов не удалялись и не редактировались. Все остаются `draft: true`.

Других P3-дефектов в production output не найдено.

## Результаты проверки

### Публикация и demo-контент

- Все шесть source entries имеют `draft: true`; это проверяет существующий Node test.
- В production нет их slugs, titles, демо-авторов (`Mira Castell`, `Jonah Pierce`, `Lena Brandt`), дат, Article JSON-LD, detail files или видимых Journal category filters.
- В production HTML/XML нет demo Lucenta identity и demo article names. В dev demo content доступен только как явно помеченный unpublished preview.
- Конфигурационный `journalBlock` в `src/config/home.ts` не используется HomePage; demo journal CTA/copy на главной не рендерится.

### Связи, навигация, RSS и sitemap

- Header/footer ведут на существующие locale index routes `/journal/` и `/ru/journal/`; обе страницы имеют понятное локализованное пустое состояние, поэтому навигация не ведёт на 404.
- В production cards и related links на неопубликованные записи отсутствуют.
- В dev карточки draft намеренно ведут на preview detail и помечены; `relatedEntries` не добавляет draft articles в related links. `localizedWorkReference` отклоняет draft Work references; проверка live dev HTML не обнаружила ссылок из demo Journal на draft Work.
- `getPublishedJournal()` исключает drafts в любом режиме; оба RSS feed пусты.
- Сборка с временным HTTPS `SITE_URL=https://checkpoint-p3-audit.net`, заданным только в окружении процесса, создала sitemap. В нём присутствуют индексы `/journal/` и `/ru/journal/`, но ни одного demo detail URL.
- Финальная обычная сборка прошла без `SITE_URL`; sitemap не генерируется, а feeds остаются доступными и пустыми.

### SEO

- EN: Title `Insights | Nikita Kiryasov`; Description `SEO notes and research on technical SEO, search analytics, website optimization, and SEO research.`; H1 `Insights`; `lang="en"`.
- RU: Title `Материалы | Никита Кирясов`; Description `Заметки и исследования о техническом SEO, поисковой аналитике, оптимизации сайтов и SEO-исследованиях.`; H1 `Материалы`; `lang="ru"`.
- Во временной сборке self-canonical и взаимные `hreflang=en`/`ru` для двух существующих index routes проверены по абсолютным URL. В финальном output без `SITE_URL` canonical и absolute hreflang отсутствуют согласно текущему release policy.
- Ни в production output, ни на dev draft detail нет фиктивной Article JSON-LD schema.
- Metadata не обещает периодичность публикаций; empty-state copy прямо сообщает, что материалов пока нет.

## Автоматические проверки

- `node --test tests/*.test.mjs` — **PASS**, 52/52.
- `pnpm exec tsc --noEmit` — **PASS**.
- `pnpm exec astro check` — **PASS**, 0 errors / warnings / hints.
- `pnpm build` с временным HTTPS `SITE_URL` — **PASS**; проверены обе локали, canonical/hreflang, RSS и sitemap.
- Обычный `pnpm build` без `SITE_URL` — **PASS**; финальный `dist` проверен на отсутствие demo entries/routes/HTML/RSS/sitemap/Article schema.
- Дополнительные assert-based проверки production `dist` и фактического dev HTTP output — **PASS**; включали все шесть drafts, три dev category archives, главную, оба feeds, demo dates/authors, Article schema и Journal→Work links.
- `pnpm run format:check` — **FAIL** только на существующем `.zed/settings.json`; его не менял. `pnpm exec prettier --check src/i18n/ui.ts docs/task-backlog.md docs/checkpoint-p3-report.md` — **PASS**. Prettier не определяет parser для изменённых `.astro` файлов в текущей конфигурации. `git diff --check` — **PASS**.

## Непроверенные сценарии

Browser automation package и browser tool недоступны. Не выполнялись screenshots и визуальный QA на 390/768/1440 px, keyboard interaction, focus behavior и browser console review. Dev HTTP markup и production HTML проверены напрямую; это не заявляется как browser QA.

## Границы

Обновлён только статус P3 в backlog. P1 и P2 остаются BLOCKED; C2 и A02 остаются Partial / blocked. P5, S01 и другие задачи не начинались. `SITE_URL`, существующие demo MD-файлы, остальной backlog, коммиты и deployment не менялись.
