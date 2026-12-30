# План разработки персонального SEO-портфолио

**Проект:** Lucenta на Astro 7 / TypeScript / Tailwind CSS 4 / MDX  
**Плановый статус:** черновик; реализацию не начинать до согласования решений из заключительного раздела.  
**Порядок:** 6 фаз, 54 небольшие задачи и контрольные точки. Чек-лист с идентификаторами и статусами — [`task-backlog.md`](./task-backlog.md).

## Источники и рамки

Изучены `AGENTS.md`, `CUSTOMIZATION.md`, `docs/portfolio-spec.md`, `docs/content-plan.md`, исходные конфигурации, коллекции и ключевые страницы Lucenta. `docs/i18n-architecture.md` и `docs/lucenta-adaptation.md` подготовлены на этапе 4 по актуальной структуре проекта. `tasks/plan.md` и `tasks/todo.md` не найдены, поэтому активный чужой план не перезаписывается. A01 inventory актуализирован после Checkpoint I5 в таблице задачи A01 ниже. Архитектурные предложения ниже основаны на существующем коде и спецификации портфолио.

Метод декомпозиции: Addy Osmani Agent Skills `/plan` — `planning-and-task-breakdown` ([описание](https://skills.addy.ie/skills/planning-and-task-breakdown/), [SKILL.md](https://github.com/addyosmani/agent-skills/blob/main/skills/planning-and-task-breakdown/SKILL.md)). Задачи ограничены небольшими изменениями, имеют критерии приёмки, проверку, зависимости и контрольные точки. Пакетный менеджер — только **pnpm**.

### Текущее состояние и технический аудит

- Lucenta уже использует Astro 7, TypeScript, MDX, Tailwind CSS 4 через Vite, `astro:assets` и статическую генерацию (`dist/`). В `astro.config.mjs` настроен `site`, завершающий `/`, MDX и sitemap. React, CMS и БД отсутствуют и для задачи не нужны.
- Главные точки настройки — `src/config/site.ts`, `home.ts`, `services.ts`, `studio.ts`, `contact.ts`, `work.ts`, `journal.ts`. Долгие кейсы и статьи хранятся в `src/content/work/` и `src/content/journal/`; схемы — в `src/content.config.ts`.
- Переиспользуемы BaseLayout и метаданные, UI/chrome-компоненты, карточки и шаблоны work/journal, `astro:assets`, визуальные токены и motion-система. Наиболее заметные агентские блоки: Hero/WorkStack/Manifesto/Proof/ServicesList, страницы Studio и Services, фильтры Work, Contact, Journal.
- Сейчас `BaseLayout.astro` берёт canonical из пути, но `lang`, `og:locale` и JSON-LD зависят от единственного английского `siteConfig`. Автоматической пары `hreflang` нет. `workHref` и `entryHref` не знают локаль.
- `work` предполагает агентские disciplines, testimonials, credits и generic `results`; `journal` ссылается на коллекцию `people`. `studio.astro` публикует команду, награды, клиентов, два офиса и careers. Главная содержит неподтверждённые цифры и отзыв; в `site.ts` есть вымышленные контакты, города и `#`-ссылки. Contact form отключена, но имитирует подтверждение отправки. Это содержимое нельзя переносить в персональный сайт как реальные факты.
- По предыдущему `pnpm run release:check`: Astro check прошёл без ошибок/предупреждений, сборка создала 26 страниц, Prettier прошёл. В Chrome проверены основные страницы на 390 и 1440 px; на мобильной ширине переполнения не было, ошибки консоли не обнаружены, мобильное меню работало, reel переключал кадры.
- Отдельных test- и lint-скриптов нет. Главная регрессионная команда — `pnpm run release:check`; после UI-изменений нужен браузерный тест на узком/широком экране.
- `pnpm audit --prod` ранее завершился с 4 findings (2 moderate, 2 low): Astro advisory по Node image endpoint (зависит от используемого адаптера), Astro XSS advisory для старых версий и advisories `fast-xml-parser` через `@astrojs/rss`. Актуальность диапазонов и применимость к статическому сайту необходимо повторно установить по lock-файлу; не считать это уже исправленным. Wrangler не установлен как зависимость и deployment не проверялся.

## Целевой подход и рекомендуемые решения

1. **Оставить Astro static output.** Использовать текущие `getStaticPaths`, контентные коллекции, Tailwind и `astro:assets`; не добавлять React, CMS, БД или клиентскую графическую библиотеку. Не добавлять Node adapter для Cloudflare Static Assets.
2. **Схема URL по уточнению владельца:** английский — default locale и остаётся без префикса (`/`, `/work/`); русский использует `/ru/` (`/ru/`, `/ru/work/`). Astro `i18n.routing.prefixDefaultLocale: false`; `/en/`-дубли не создаются. Остальные route families и slug мигрируют постепенно. См. [`i18n-architecture.md`](./i18n-architecture.md).
3. **Рекомендуемая i18n-модель:** нативная маршрутизация Astro 7 для locale/static paths плюс один небольшой типизированный словарь интерфейса и общий helper для locale/path/pairs. Не дублировать компоненты по языкам. Перед реализацией проверить соответствие установленному Astro 7 и не переносить устаревшие API.
4. **Контент:** повторяемые work/journal entries должны иметь устойчивый общий ключ и локаль; RU/EN-пары связываются явно, медиа по возможности остаётся общим. Нельзя считать `id` текущего markdown-файла достаточным ключом пары. По умолчанию не генерировать production URL для неполной или неразрешённой пары.
5. **Доказательства кейса:** различать статусы из `portfolio-spec.md`: аудит, рекомендация, подготовка, test, production и измеренный результат. Публичный контент не хранит закрытые ссылки на Google Drive. Числа и графики выпускаются только после сопоставления источника, методики/выборки, даты, разрешения и личной атрибуции.
6. **Дизайн:** переиспользовать визуальный ритм Lucenta, Epilogue/Mona Sans, CSS-токены, сетки, карточки и доступные анимации. Сохранить только эффекты, которые поддерживают реальное содержимое; fake counters, клиенты/отзывы и агентские разделы заменить или удалить.
7. **Будущая CV-страница:** только не привязывать locale routing/navigation к жёсткому набору ровно из текущих страниц и оставить возможность добавить локализованный route key. Не создавать URL, пункт меню, content entry, schema-блок или CV-контент в этом объёме.

## Зависимости и критический путь

```text
A01–A05: инвентаризация и согласование
  └── I01–I14: статическая RU/EN-маршрутизация, локальные метаданные и навигация
       └── P01–P12: персонализация существующих страниц и отключение demo content
            └── C01–C11: парная модель кейсов, шаблон, доказательства и контентные gate
                 └── S01–S08: SEO, безопасность, доступность и производительность
                      └── R01–R04: static/Cloudflare dry-run и выпускной checklist
```

Параллельно можно собирать разрешения/доказательства для разных клиентов после A04; кодовые зависимости и content gate сохраняются. Нельзя начинать публикацию кейса только потому, что карточка или перевод уже подготовлены.

## Фаза 1. Подготовка архитектуры

### A01 — Инвентаризировать маршруты, данные и переиспользуемые блоки

- **Цель и изменения:** составить карту «страница/компонент → повторное использование, адаптация или удаление» для home, work, services, studio, journal/category/article, contact, legal, 404, RSS, robots и sitemap. Зафиксировать отсутствие двух i18n/adaptation документов.
- **Файлы:** `src/pages/**`, `src/components/**`, `src/config/**`, `src/content.config.ts`, `AGENTS.md`, `CUSTOMIZATION.md`; результат — карта ниже, без изменения компонентов.
- **Зависимости:** нет.
- **Готово:** каждому существующему маршруту назначено будущее назначение или решение «не нужен»; вымышленные/агентские данные помечены.
- **Проверка:** карта сверена с фактическим файловым деревом, конфигурацией Astro, `CUSTOMIZATION.md` и `README.md`.
- **Приоритет/объём:** P0 / M.
- **Статус:** выполнена после Checkpoint I5; проверка подтвердила имеющиеся маршруты и компоненты. Ничего из следующей задачи A02 не изменялось.

| Область / текущие entry points                                                                      | Действие                                                                                         | Повторно используемое / ограничение                                                                            |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Home: `src/pages/index.astro`, `src/pages/ru/index.astro`                                           | Адаптировать для персонального SEO-профиля; не менять визуальную систему                         | `HomePage`, `Hero`, `Manifesto`, `WorkStack`; удалить неподтверждённые counters/testimonial при персонализации |
| Work: `src/pages/work/index.astro`, `src/pages/ru/work/index.astro`, локализованные `[slug]` routes | Сохранить как каталог кейсов и локализованные детали; фиктивные Lucenta кейсы не переименовывать | `WorkIndexPage`, `WorkCard`, Work collection; taxonomy менять только отдельной задачей                         |
| Services: `/services/`, `/ru/services/`                                                             | Переименовать/адаптировать в Expertise                                                           | `ServicesPage`, `Steps`, `src/config/services.ts`; только подтверждённые SEO-услуги                            |
| Studio: `/studio/`, `/ru/studio/`                                                                   | Адаптировать в About / профиль                                                                   | `StudioPage`, `src/config/studio.ts`; не переносить вымышленные команду, награды, офисы, клиентов              |
| Journal: EN index/detail/category, RU index/detail; feeds `/rss.xml`, `/ru/rss.xml`                 | Сохранить как Insights; demo entries снять с production отдельно                                 | Journal cards, pagination, share components, `src/config/journal.ts`; не создавать статьи/фиктивные RU-пары    |
| Contact: `/contact/`, `/ru/contact/`                                                                | Оставить только подтверждённые каналы; форму не считать рабочей без endpoint                     | `ContactPage`, `src/config/contact.ts`; удалить demo FAQ/контакты в соответствующих задачах                    |
| Legal: EN/RU privacy и terms                                                                        | Сохранить routes, проверить/заменить шаблонный текст отдельной задачей                           | Markdown routes; не выдумывать юридические сведения                                                            |
| 404: `src/pages/404.astro`                                                                          | Сохранить статическую страницу с locale-aware ссылками                                           | Один шаблон; HTTP status зависит от хостинга и требует отдельной проверки                                      |
| robots, sitemap, metadata, JSON-LD                                                                  | Сохранить условную генерацию с подтверждённым `SITE_URL`                                         | `astro.config.mjs`, layout/schema helpers; production origin не утверждён                                      |
| Общий chrome и motion                                                                               | Сохранить доступную визуальную систему; удалять только неуместные блоки по отдельным задачам     | Header/footer/menu, UI tokens, `src/scripts/motion.ts`; без редизайна и новых UI-фреймворков                   |

Карта основана на фактическом `src/pages/**`, `src/components/**`, `src/config/**`, конфигурации и документации. README подтверждает, что demo-контент Lucenta фиктивен. `src/live.config.*` и `src/fetch.ts` не обнаружены; проект использует статическую сборку. Sitemap включается только при заданном `siteConfig.siteUrl`; robots route следует проверять по текущему `src/pages/robots.txt.ts`.

- **Skills:** `planning-and-task-breakdown`, `ponytail`.

### A02 — Согласовать публичную идентичность и инфраструктурные входные данные

- **Цель и изменения:** получить подтверждённые имя, описание роли, биографию, фото, локацию/рынок, домен, email, соцсети, availability и допустимые публичные контакты. Решить, подключается ли форма, аналитика или иные внешние сервисы.
- **Файлы:** входные данные владельца; после согласования — `src/config/site.ts`, `src/config/contact.ts`, `src/config/studio.ts`.
- **Зависимости:** A01.
- **Готово:** обязательные значения подтверждены; отсутствующие значения явно остаются выключенными, а не заменяются demo-данными.
- **Проверка:** редакторский checklist; проверить, что production metadata не содержит домен Lucenta, `example.com`, фиктивные офисы и `#`-ссылки.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `ponytail`.

### A03 — Утвердить locale URL и язык поисковой аудитории

- **Цель и решение:** EN — default locale без префикса, RU — `/ru/`; поисковые языки — английский и русский. География/рынки аудитории не подтверждены и не выводятся из языка. Существующие Astro i18n-настройка, локаль-helpers, route table и локальные SEO metadata уже реализуют этот контракт; `/en/` не создаётся.
- **URL-контракт:** Home `/` ↔ `/ru/`; Work `/work/` ↔ `/ru/work/`; Expertise `/services/` ↔ `/ru/services/`; About `/studio/` ↔ `/ru/studio/`; Insights `/journal/` ↔ `/ru/journal/`; кейсы Drivo `/work/drivo/` ↔ `/ru/work/drivo/`, Okko `/work/okko/` ↔ `/ru/work/okko/`, Frank Media `/work/frank-media/` ↔ `/ru/work/frank-media/`, Frostix `/work/frostix/` ↔ `/ru/work/frostix/`, SBG `/work/sbg/` ↔ `/ru/work/sbg/`, Slabshop `/work/slabshop/` ↔ `/ru/work/slabshop/`; legal `/legal/privacy/` ↔ `/ru/legal/privacy/` и `/legal/terms/` ↔ `/ru/legal/terms/`. Case URLs — целевые примеры, не утверждение о наличии/готовности контента или опубликованных страниц.
- **Правила:** сохранять завершающий `/` и имеющиеся section paths; case/article slug может быть локализованным, а пара определяется явным translation key/route mapping, не совпадением slug. `lang` — `en`/`ru`; `hreflang` — `en`/`ru` только для реально существующей опубликованной пары, взаимно; отсутствующая версия не получает URL, переключатель или alternate. `og:locale` — `en_GB`/`ru_RU` в соответствии с текущими page metadata. Не выводить `x-default`: `/` — реальная английская страница, отдельного нейтрального языкового selector route нет.
- **Preview/старые URL:** без утверждённого `SITE_URL` не генерировать production canonical, `og:url`, абсолютные alternates или sitemap; не подменять origin preview/localhost. Preview hostname не становится production origin. Redirects не добавлять без подтверждённого списка legacy URL и карты перенаправлений; текущие URL сохраняются.
- **Файлы:** решение зафиксировано здесь; Astro routing/helper/route table уже реализованы в `astro.config.mjs`, `src/lib/i18n.ts`, `src/config/routes.ts`; дополнительный код для A03 не требуется.
- **Зависимости:** A02 не блокирует locale policy. Неутверждённый production origin остаётся блокером публичного выпуска/A02, но не выбора локалей, URL-политики или её локальной проверки.
- **Готово:** зафиксированы языки, URL-примеры, slug/pair rules, `x-default` и preview/legacy policy; пары индексируются только при наличии обеих опубликованных версий.
- **Проверка:** route table сверена с фактическими маршрутами; I5 PASS уже подтвердил существующие пары, метаданные и отсутствие несуществующих alternates. Примеры будущих кейсов выше не считаются текущими маршрутами.
- **Приоритет/объём:** P0 / S.
- **Skills:** `planning-and-task-breakdown`, `source-driven-development`.

### A04 — Зафиксировать publication gate и шаблон проверки доказательств

- **Цель и изменения:** определить поля evidence/permission matrix: утверждение, внутренняя ссылка/лист/диапазон, дата и методика, статус, личный вклад, разрешение на бренд/изображение, публичная формулировка. Применение к каждому клиенту вынесено в отдельные C05–C10.
- **Файлы:** `docs/portfolio-spec.md`, `docs/content-plan.md` (только статусные поля/шаблон; закрытые таблицы не копировать).
- **Зависимости:** A01.
- **Готово:** есть короткий gate, который не допускает неподтверждённые или неразрешённые утверждения в production и sitemap.
- **Проверка:** пройти gate на одном обезличенном примере, не публикуя клиентские данные.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `ponytail`.

### A05 — Зафиксировать целевые модели перевода, страниц и статусов кейса

**Решение A05 (документальная модель; реализация схем и страниц остаётся в C01/C02 и P-задачах):**

- **UI и статические страницы:** один общий набор компонентов; видимые короткие подписи, системные сообщения и доступные labels берутся из типизированного RU/EN UI-словаря. Статические страницы адресуются семантическим route key и явной таблицей путей; EN остаётся без префикса, RU — под `/ru/`. Не добавлять `/en/` и не выводить ссылку/alternate на отсутствующую страницу.
- **Переводы контента:** каждая локализованная запись имеет `locale: en | ru`, стабильный `translationKey` для идентичности материала и отдельный языковой `slug`. Пара — только запись с тем же `translationKey` в другой локали; совпадение slug или folder `id` не доказывает перевод. Допускаются непарные опубликованные записи, но переключатель/hreflang создаётся только при существующем опубликованном переводе. Для каждой пары — не более одной записи на локаль; route slug уникален в своей локали. Draft не выдаёт production route.
- **References:** folder `id` остаётся локальным техническим идентификатором Astro references и может различаться у переводов. Внутренние ссылки на кейсы/статьи сначала разрешаются по явному reference, затем — к соответствующей опубликованной записи локали по `translationKey`; если пары нет, ссылка/карточка опускается, без молчаливого cross-locale fallback. Author/profile references также должны разрешаться явно; demo-person не превращается автоматически в автора владельца.
- **Модели страниц:** About/persona содержит только подтверждённые поля владельца (имя, роль и отдельно подтверждённые факты); фото, локация, биография и контакты необязательны и отсутствуют, пока не предоставлены. Expertise — локализованные названия/описания и deliverables без неподтверждённых квалификаций. Insights — только реальные записи с локалью, translation key, slug, метаданными, авторами/references и draft state; модель не создаёт фиктивную публикацию. Общие компоненты не дублируются ради локали.
- **Evidence и publication gate кейса:** публичное содержание отделено от внутренней записи доказательства. Каждое утверждение допускается только при наличии проверяемого внутреннего source ID, листа/диапазона (либо явной отметки, что диапазон не установлен), даты и методики, status, подтверждённого личного вклада, разрешений и согласованной публичной формулировки. Статусы маркируют тип утверждения: `audit-finding`, `recommendation`, `prepared`, `test-verified`, `production-verified`, `measured-seo-result`; переход к более сильному статусу требует отдельного доказательства. Измеренный результат дополнительно требует метрику, период и baseline. Неполные утверждения не публикуются.
- **Граница публичных данных:** внутренние ссылки, таблицы, закрытые значения/комментарии и непубличные скриншоты не входят в публичные content fields, rendered HTML, metadata, feeds или JSON-LD. Публичная запись хранит только разрешённую формулировку и достаточные публичные данные; draft/unapproved entries исключаются из production routes, sitemap и feeds. Generic agency `results`, testimonials, credits и demo people не переименовываются в SEO-достижения/авторство.

**Сверка с репозиторием и границы текущей задачи:** уже существуют типизированный словарь `src/i18n/ui.ts`, статическая route table `src/config/routes.ts`, locale helpers и отдельные `work-routes.ts`/`journal-routes.ts`; последние уже связывают разные slug по translationKey, отклоняют дубли пар/URL и исключают drafts. `src/content.config.ts` уже хранит locale/translationKey/slug/draft, но Work всё ещё содержит шаблонные `results`, `testimonial` и `credits`, а модель case evidence не реализована. Эти текущие механизмы принимаются как основа; A05 фиксирует целевой контракт, но не меняет schema, публичные страницы, контент или route helpers. Уточнение/внедрение evidence schema относится к C01/C02, персональных страниц — к P-задачам.

- **Файлы:** проект решения и сверка — этот раздел плана; реализация позднее: `src/content.config.ts`, `src/lib/work.ts`, `src/lib/journal.ts`, `src/lib/people.ts` или заменяющие profile helpers, `src/i18n/**`.
- **Зависимости:** A01, A03, A04 — выполнены.
- **Готово:** единая модель не дублирует UI-компоненты; парность разрешается только по стабильному ключу и существующей локали; локальные IDs/references не смешиваются с ключом пары; внутренние proof-данные отделены от публичных полей; каждый статус и draft gate имеют однозначное поведение.
- **Проверка:** без создания MDX проверить существующие route unit fixtures с разными RU/EN slugs, непарным переводом, draft и дубликатами; сверить их с контрактом выше. Текущие проверки: `tests/work-detail-routes.test.mjs` и `tests/journal-detail-routes.test.mjs`. Новая content schema/страница не создаётся в A05.
- **Приоритет/объём:** P0 / M.
- **Skills:** `planning-and-task-breakdown`, `source-driven-development`.

**Контрольные точки A:** после A02 — подтверждены входные identity/domain/contact data; после A05 — согласованы route pair, языковые коды, content pairing и evidence gate. Никакого изменения дизайна или публикации до этих checkpoints.

## Фаза 2. Двуязычность

### I01 — Настроить локали Astro и статическую генерацию

- **Цель и изменения:** объявить Astro 7 локали EN/RU, EN default и `prefixDefaultLocale: false`, сохранив `output: static`, trailing slash, MDX и текущие маршруты. Default-English page files остаются в корне; локальные RU page files добавляются постепенно в I06–I14.
- **Файлы:** только `astro.config.mjs`; оставить `src/config/site.ts` и все существующие страницы без изменений.
- **Зависимости:** уточнение URL и prefix policy от пользователя на этапе 4; персональные данные и домен не требуются.
- **Готово:** Astro принимает встроенную i18n-конфигурацию, сборка остаётся статической и все исходные output paths сохраняются без случайных дубликатов; локальные routes ещё не заявляются готовыми.
- **Проверка:** `pnpm exec astro check`, `pnpm build`, `pnpm run release:check`; сравнить список output paths с базовой сборкой.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `ponytail`, `incremental-implementation`.

### I02 — Добавить typed locale/path helpers

- **Цель и изменения:** централизовать locale parsing, base path, semantic route keys и переход к эквивалентной странице на другом языке; обеспечить safe fallback, если перевод не существует.
- **Файлы:** новые `src/lib/i18n.ts`, `src/config/routes.ts` (2 файла); применение в work/journal href вынесено в I11/I13.
- **Зависимости:** I01.
- **Готово:** компоненты не конструируют `/en` и URL страниц вручную; каждый helper принимает валидную локаль и сохраняет trailing slash.
- **Проверка:** type-check + production route matrix для всех route keys; неизвестная локаль/отсутствующий перевод не дают битую ссылку.
- **Приоритет/объём:** P0 / S.
- **Skills:** `ponytail`.

### I03 — Создать небольшой typed UI translation dictionary

- **Цель и изменения:** описать общие labels, aria-labels, pagination/filter and system copy в RU/EN. Не помещать длинные статьи/кейсы в UI-словарь; подключение ключей выполнять в задачах соответствующих route families.
- **Файлы:** новый `src/i18n/ui.ts`; wiring ключей выполняется в задачах соответствующих route families.
- **Зависимости:** I02.
- **Готово:** все общие видимые и доступные подписи имеют RU и EN; компилятор выявляет отсутствующие ключи.
- **Проверка:** Astro check; пройти header/menu/footer и keyboard labels на обеих локалях.
- **Приоритет/объём:** P1 / M.
- **Skills:** `frontend-ui-engineering`, `ponytail`.

### I04 — Локализовать SEO metadata в BaseLayout и schema helpers

- **Цель и изменения:** задавать per-page `lang`, locale metadata, self-canonical, OG URL/locale и локализованные title/description. Подготовить явное место для alternates; фактическое построение `hreflang` будет проверено на парных страницах в S01.
- **Файлы:** `src/layouts/BaseLayout.astro`, `src/config/site.ts`, `src/lib/schema.ts`.
- **Зависимости:** I01–I03.
- **Готово:** layout не использует единый `siteConfig.language` для EN/RU; canonical строится из утверждённого production origin и локализованного пути.
- **Проверка:** проверить rendered HTML обеих локалей, title, description, lang, canonical, OG URL и валидный JSON-LD JSON.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### I05 — Локализовать навигацию и language switcher

- **Цель и изменения:** перевести labels, настроить locale-aware ссылки header/menu/footer/legal; переключатель ведёт на перевод текущего route, а при отсутствии пары — на безопасный locale index.
- **Файлы:** `src/config/site.ts`, `src/components/chrome/SiteHeader.astro`, `SiteFooter.astro`, `MenuDialog.astro`.
- **Зависимости:** I02–I04.
- **Готово:** внутренние ссылки остаются в текущей локали; switcher и aria-labels работают без JavaScript-обязательности и не переводят `?discipline=`/anchors в несуществующий route.
- **Проверка:** клики/keyboard на desktop/mobile RU и EN, адрес после каждого перехода и отсутствие broken links.
- **Приоритет/объём:** P0 / M.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`.

### I06 — Локализовать домашнюю и Work index страницы

- **Цель и изменения:** оставить английские default routes `/` и `/work/`, добавить русские `/ru/` и `/ru/work/`, переиспользуя общие визуальные компоненты и разделяя locale copy с маршрутизацией. Не создавать `/en/`-дубли.
- **Файлы:** `src/pages/index.astro`, `src/pages/work/index.astro`, не более двух RU route-entry files и общие page-компоненты.
- **Зависимости:** I01–I05.
- **Готово:** английские home/Work доступны на unprefixed URL, русские — на `/ru/`; оба языка получают парные metadata и переключатель, без `/en/` duplicate routes.
- **Проверка:** `pnpm run check`, `pnpm run build`; проверить emitted paths, canonical/hreflang, уникальные H1 и отсутствие route collision.
- **Приоритет/объём:** P0 / M.
- **Skills:** `ponytail`, `frontend-ui-engineering`.

### I07 — Локализовать Expertise/Services и About/Studio routes

- **Цель и изменения:** создать русские пары для двух самостоятельных страниц, сохранив английские default routes `/services/` и `/studio/`, текущий визуальный язык и исходную агентскую информацию. Не создавать `/en/`-дубли.
- **Файлы:** `src/pages/services.astro`, `src/pages/studio.astro`, не более двух RU route-entry files, общие page-компоненты и route table; персонализация источника/конфигов остаётся в P04/P05.
- **Зависимости:** I01–I05.
- **Готово:** доступны пары `/services/` ↔ `/ru/services/` и `/studio/` ↔ `/ru/studio/`; русские тексты и metadata локализованы, English-only project examples не показываются на RU Services.
- **Проверка:** `pnpm exec astro check`, `pnpm build`, direct HTTP requests для четырёх URLs, canonical/hreflang и route-switch links.
- **Приоритет/объём:** P0 / S.
- **Skills:** `ponytail`, `frontend-ui-engineering`.

### I08 — Локализовать Contact route

- **Цель и изменения:** добавить парные пути и локализованные labels/aria/errors для contact template; backend/form остаётся без изменений до отдельного решения.
- **Файлы:** `src/pages/contact.astro`, `src/config/contact.ts`, общий Contact page component и route table; не более двух RU route-entry files. Навигацию менять только для появления нового существующего маршрута.
- **Зависимости:** I01–I05.
- **Готово:** обе версии доступны, не выдают подтверждение отправки за реальную отправку и имеют правильный locale.
- **Проверка:** browser form validation, keyboard flow, route response и metadata на RU/EN.
- **Приоритет/объём:** P0 / S.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`.

### I09 — Локализовать Privacy и Terms routes

- **Цель и изменения:** подготовить статические языковые версии двух legal routes; пока не добавлять юридические обещания и не менять смысл текстов без согласования.
- **Файлы:** `src/pages/legal/privacy.md`, `src/pages/legal/terms.md` и не более двух locale route files.
- **Зависимости:** I01–I04.
- **Готово:** каждому legal URL соответствует корректная локаль; canonical/hreflang не указывают на непарную страницу.
- **Проверка:** rendered `lang`, title, canonical, route pairs и `pnpm run build`.
- **Приоритет/объём:** P1 / S.
- **Skills:** `source-driven-development`, `ponytail`.

### I10 — Подготовить статическую 404-страницу для обоих языков

- **Цель и изменения:** определить, как Cloudflare static 404 обслуживает обе локали; показать язык ошибки и ссылки на правильные локальные index pages.
- **Файлы:** `src/pages/404.astro` и не более одного вспомогательного локализованного route/helper.
- **Зависимости:** I01–I04.
- **Готово:** неизвестный путь даёт корректный 404 status при preview, а не soft-404/redirect chain; ссылки остаются в текущей локали.
- **Проверка:** локально запросить отсутствующий путь RU и EN, проверить status, HTML и console.
- **Приоритет/объём:** P1 / S.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`.

### I11 — Локализовать Work detail routes и ссылки кейсов

- **Цель и изменения:** связать статические slug пары с locale-aware `workHref`, `getStaticPaths`, next-case navigation и schema URL без копирования страниц.
- **Файлы:** `src/content.config.ts`, `src/lib/work.ts`, `src/pages/work/[slug].astro` и один locale route helper.
- **Зависимости:** I01–I06, A05.
- **Готово:** RU/EN case URLs детерминированы; next case и card links не смешивают языки; непарный draft не генерируется.
- **Проверка:** route manifest по двум draft fixtures; проверить duplicate/orphan URLs в `dist`.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### I12 — Локализовать Journal index, pagination и category routes

- **Цель и изменения:** сделать route keys, labels и pagination locale-aware; category query/slug не должен терять язык или образовывать duplicate indexable pages.
- **Файлы:** `src/config/journal.ts`, `src/pages/journal/[...page].astro`, `src/pages/journal/category/[category]/[...page].astro`, один path helper.
- **Зависимости:** I01–I06, A05.
- **Готово:** list/category/pagination links и metadata локальны; непарные или пустые категории не выдают fake SEO landing pages.
- **Проверка:** `pnpm run build`; проверить все сгенерированные paths, pagination, canonical и internal links.
- **Приоритет/объём:** P1 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### I13 — Локализовать Journal detail и author/related-content references

- **Цель и изменения:** связать парные article entries, authors, related cases и `entryHref` для каждого языка.
- **Файлы:** `src/content.config.ts`, `src/lib/journal.ts`, `src/pages/journal/[slug].astro` и один profile/locale helper.
- **Зависимости:** I11–I12, A05.
- **Готово:** RU article не ссылается на EN-кейс без осознанной ссылки; author name/bio и related content имеют текущую локаль.
- **Проверка:** type-check, сборка парных fixtures, проверка всех article links.
- **Приоритет/объём:** P1 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### I14 — Локализовать RSS feeds

- **Цель и изменения:** принять решение: `/rss.xml` для default RU и отдельный EN feed; локализовать title, language, links, authors и categories.
- **Файлы:** `src/pages/rss.xml.ts`, `src/config/site.ts`, `src/config/journal.ts`, `src/lib/journal.ts`.
- **Зависимости:** I02, I13.
- **Готово:** каждый feed содержит записи своей локали и абсолютные canonical URLs; feed link корректен на каждой версии.
- **Проверка:** parse XML, проверить `<language>`, item count и links для RU/EN.
- **Приоритет/объём:** P2 / S.
- **Skills:** `source-driven-development`, `ponytail`.

**Контрольные точки I:** после I02 — route helper contract; после I05 — shared UI/layout; после I08 — основные страницы; после I11 — case paths; после I14 — весь локализованный маршрутный граф и feeds. На каждой точке RU/EN links и static build остаются проверяемыми.

## Фаза 3. Персонализация Lucenta

### P01 — Заменить центральную конфигурацию бренда на персональные подтверждённые данные

- **Цель и изменения:** заменить центральные название/описание/SEO defaults и общие brand/contact surfaces; удалить из центральной конфигурации и общего chrome Lucenta identity, placeholder contacts/links и демо-availability. Незаполненные значения скрыть. Демоданные самостоятельных страниц и Content Collections инвентаризировать и привязать к последующим задачам, не переписывая их здесь.
- **Файлы:** `src/config/site.ts`, `src/config/contact.ts`, `src/lib/socials.ts` (только если набор соцсетей требует правки).
- **Зависимости:** A02 identity inputs (имя, роль, точное название, нейтральное текстовое оформление и политика отсутствующих данных), I01–I05. A02 не требуется закрывать полностью: production origin/SITE_URL и действующий контактный канал не нужны для этой конфигурационной задачи. Production origin остаётся отдельной обязательной зависимостью публикации; release gate не ослабляется.
- **Готово:** подтверждённые публичные данные из `docs/public-identity.md` применены; в центральной конфигурации, общем chrome и общих Website JSON-LD нет фиктивных identity/contact/URL данных; незаполненные контакты скрыты/выключены. Главные страницы EN/RU используют утверждённые Title. Без SITE_URL не появляется production canonical и выпуск по-прежнему блокируется. Полный поиск в `dist/` классифицирует оставшийся контент и назначает ему будущие задачи; наличие контента из P02/P04/P07–P12 не является дефектом P01.
- **Проверка:** сборка и аудит `dist/` с классификацией находок по P01 / страницам / entries; проверить главные страницы обеих локалей и release gate без SITE_URL.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `ponytail`.

### P02 — Адаптировать главную под личное SEO-портфолио

- **Цель и изменения:** заменить studio hero/manifesto копирайтом специалиста; представить подтверждённые направления экспертизы и selected cases; убрать неподтверждённые counters/testimonial из Proof либо показывать только подтверждённое.
- **Файлы:** `src/config/home.ts`, `src/components/home/Hero.astro`, `Manifesto.astro`, `Proof.astro`, `WorkStack.astro` (предел 5 файлов; ServicesList остаётся для Expertise блока либо убирается отдельным решением).
- **Зависимости:** P01, P03, P05.
- **Готово:** главная сразу сообщает, что это персональное SEO-портфолио; все цифры/цитаты или имеют источник/разрешение, или удалены; CTA корректен.
- **Проверка:** RU/EN текст, H1, link destinations, скриншоты на 390/1440 px, keyboard, console и reduced motion.
- **Приоритет/объём:** P0 / M.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`, `source-driven-development`.

### P03 — Переориентировать Work index без преждевременной миграции taxonomy

- **Цель и изменения:** сохранить Work grid/list, card treatment and motion; заменить page-level agency copy и скрыть нерелевантные design filters. SEO-темы и связанные кейсы подключаются после C01/C11.
- **Файлы:** `src/pages/work/index.astro`, `src/components/work/WorkCard.astro`, `src/config/work.ts`.
- **Зависимости:** P01, I06, P11–P12. Порядок исполнения Work-задач: **P11 → P12 → P03**; P03 остаётся заблокирована до завершения обеих задач снятия demo-записей с публикации.
- **Готово:** index не показывает агентские обещания; grid/list остаётся функциональным; SEO-topic links не подделывают отдельные индексируемые страницы.
- **Проверка:** RU/EN direct links, layout grid/list, mobile/desktop and browser console.
- **Приоритет/объём:** P0 / M.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`, `ponytail`.

### P04 — Адаптировать Studio в About / профиль специалиста

- **Цель и изменения:** сохранить editorial gallery и спокойный визуальный ритм; заменить team/studios/awards/client logos/careers вымышленного агентства на биографию, подход, опыт и подтверждённую фотографию/социальные ссылки. Не придумывать годы/клиентов/награды.
- **Файлы:** `src/pages/studio.astro`, `src/config/studio.ts`, `src/config/clients.ts` (не более 3 code/config files); профильные assets добавляются только по A02.
- **Зависимости:** A02, I07, P01.
- **Готово:** страница описывает одного специалиста; все факты имеют владельческое подтверждение; отсутствуют пустые team/logo/award/career блоки.
- **Проверка:** RU/EN page metadata, image alt, width/height, responsive and keyboard/browser checks.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`, `frontend-ui-engineering`, `browser-testing-with-devtools`.

### P05 — Адаптировать Services в Expertise

- **Цель и изменения:** сохранить секционный pattern и визуальную композицию; представить три подтверждённых направления SEO-компетенций — Technical SEO, Search Analytics и Website Optimization — с короткими локализованными описаниями и фокус-темами. По решению владельца отдельные deliverables не требуются; темы описывают область фокуса, а не достижения. Не добавлять цены, пакеты, гарантии или неподтверждённые результаты; не связывать направления с demo-кейсами.
- **Файлы:** `src/pages/services.astro`, `src/config/services.ts`, `src/config/work.ts`, `src/components/ui/Steps.astro` при необходимости.
- **Зависимости:** A02 (подтверждены только имя и позиционирование; production origin остаётся release blocker), P01, I07.
- **Готово:** RU/EN страницы показывают три утверждённых направления с одинаковыми фактическими границами; решение владельца об отказе от отдельных deliverables зафиксировано; цены/пакеты/гарантии/неподтверждённые результаты отсутствуют; related work появляется только при наличии соответствующего опубликованного материала, а пустые услуги/секции не рендерятся.
- **Проверка:** SEO title/H1 и внутренние ссылки для RU/EN; отсутствие demo-проектов и коммерческих обещаний; responsive and browser console.
- **Статус:** выполнена; владелец подтвердил, что трёх направлений и их описаний/фокус-тем достаточно, отдельные deliverables не нужны.
- **Приоритет/объём:** P1 / M.
- **Skills:** `source-driven-development`, `frontend-ui-engineering`.

### P06 — Перепозиционировать Journal index и таксономии в Insights

- **Цель и изменения:** сохранить article grid, categories, pagination and RSS; заменить studio labels, descriptions и navigation copy. Показанные category links/archives разрешены только для категорий с опубликованными записями. Не сочинять и не публиковать новые статьи и не переименовывать существующие demo-материалы в SEO-контент.
- **Файлы:** `src/config/journal.ts`, `src/pages/journal/[...page].astro`, `src/pages/journal/category/[category]/[...page].astro`, `src/components/journal/JournalHeader.astro`.
- **Зависимости:** I12/I14, P01 (выполнены); удаление demo entries вынесено в P07/P08.
- **Готово:** EN/RU index labels, descriptions, H1, navigation, RSS discovery/feed naming отражают Insights / Материалы; отсутствуют неработающие category filters и empty category routes; опубликованные статьи не приписываются владельцу без подтверждения. Новые SEO category labels вводятся только при наличии соответствующего подтверждённого контента и не выводятся как пустые landing pages.
- **Проверка:** RU/EN metadata and archive HTML, available category links/routes, detail/byline, RSS and sitemap with temporary test origin; clean build without `SITE_URL` afterwards.
- **Статус:** выполнена после отдельной финальной проверки P07/P08, RU/EN output, RSS и sitemap. Все шесть demo entries исключены из production, а старые categories не создают пустых архивов; без опубликованных материалов ни одна фиктивная SEO-тема не назначена.
- **Приоритет/объём:** P1 / S.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`.

### P07 — Снять с публикации демонстрационные Journal entries 1–3

- **Цель и изменения:** пометить первые три текущих fictional entries как drafts, не заменяя их непредоставленным контентом: `a-good-launch-week`, `design-for-motion-first`, `inside-a-workshop-day`.
- **Файлы:** три соответствующих `src/content/journal/**/index.md`.
- **Зависимости:** I13.
- **Готово:** записи не попадают в production HTML, RSS и sitemap; metadata/авторы не видны публично.
- **Проверка:** production build и поиск соответствующих slugs в `dist`/sitemap; dev preview behavior записан отдельно.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `ponytail`.

### P08 — Снять с публикации демонстрационные Journal entries 4–6

- **Цель и изменения:** пометить остальные fictional entries как drafts: `kiln-one-year-on`, `start-with-one-colour`, `the-brief-we-wish-we-got`.
- **Файлы:** три соответствующих `src/content/journal/**/index.md`.
- **Зависимости:** I13.
- **Готово:** ни одна sample article page не попадает в production routes/RSS/sitemap.
- **Проверка:** production build и поиск slugs в `dist`/feeds/sitemap.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `ponytail`.

### P09 — Персонализировать Contact без фиктивной формы

- **Цель и изменения:** показать только реальный способ связи; форма остаётся выключенной/удаляется до выбора endpoint. Убрать ложное success-сообщение, demo FAQ, бюджеты и фиктивные адреса.
- **Файлы:** `src/pages/contact.astro`, `src/config/contact.ts`.
- **Зависимости:** A02, I08, P01.
- **Готово:** не утверждается, что сообщение отправлено, пока endpoint не настроен; отсутствуют фиктивные данные и неиспользуемые формы.
- **Проверка:** submit/keyboard/accessibility flow обеих локалей, console, metadata.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `frontend-ui-engineering`, `browser-testing-with-devtools`.

### P10 — Проверить и локализовать Legal copy

- **Цель и изменения:** заменить или снять с публикации шаблонные privacy/terms copy; проверить disclosures по фактически включённым формам, analytics и third-party assets. Не добавлять интеграции.
- **Файлы:** RU/EN варианты `src/pages/legal/privacy.md` и `terms.md` (до 4 files).
- **Зависимости:** A02, I09, P01, P09.
- **Готово:** обе версии отражают только реальный сбор/обработку данных; неизвестные юридические сведения не выдуманы.
- **Проверка:** source review, locale links, `pnpm run check` и rendered metadata.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`.

### P11 — Снять с публикации демонстрационные Work entries 1–4

- **Цель и изменения:** пометить первые четыре fictional Lucenta case entries как drafts: `halden`, `juniper`, `kiln`, `kitebird`; не переименовывать их в реальные SEO-кейсы.
- **Файлы:** четыре `src/content/work/**/index.md` записи.
- **Зависимости:** I11 (выполнена; Work detail route architecture и draft filtering реализованы).
- **Готово:** production cards, detail pages, next-case links и sitemap не содержат sample projects.
- **Проверка:** build и поиск slugs/названий в `dist` и sitemap.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `ponytail`.

### P12 — Снять с публикации демонстрационные Work entries 5–8

- **Цель и изменения:** пометить остальные fictional case entries как drafts: `lumio`, `ostra`, `tidewater`, `veldt`.
- **Файлы:** четыре `src/content/work/**/index.md` записи.
- **Зависимости:** I11.
- **Готово:** production Work index, detail pages и related links не показывают демонстрационные проекты.
- **Проверка:** build и поиск slugs/названий в `dist`, включая next-case links.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `ponytail`.

Последовательность Work-задач: выполнить P11, затем P12, затем P03. P11 и P12 зависят только от завершённой I11; P03 зависит от обеих задач и не начинается раньше.

**Контрольные точки P:** после P02 — проверена персональная главная; после P05 — основной профиль/Expertise; после P08 — весь fictional Journal скрыт; после P10 — Contact/legal безопасны; после P12 — ни один Lucenta demo case не публикуется. Каждый checkpoint включает source and route review.

## Фаза 4. Система SEO-кейсов

### C01 — Расширить модель case content с locale pairing и стабильным ключом

- **Цель и изменения:** добавить типизированные locale/translation key, SEO client context, market, period/role, discipline/topic, draft/publication state и локализованный metadata. Сохранить совместимость media и Astro images где возможно.
- **Файлы:** `src/content.config.ts`, `src/lib/work.ts`, `src/lib/journal.ts`, `src/lib/people.ts` или заменяющие profile helpers.
- **Зависимости:** A05, I11, I13.
- **Готово:** RU/EN запись однозначно связана без предположений о совпадающем entry ID; references на cases/authors разрешаются в locale; validation ловит отсутствующие required metadata.
- **Проверка:** `pnpm run check` на fixture/content entries и отсутствие cross-locale references.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### C02 — Разделить case narrative, finding и result в schema

- **Цель и изменения:** заменить или уточнить generic `results` так, чтобы audit findings, recommendations, prepared changes, test fixes, production changes и measured SEO results были различимы и имели отдельные поля/labels. Источники закрытых таблиц не выводить в HTML.
- **Файлы:** `src/content.config.ts`, `src/lib/work.ts`, `src/pages/work/[slug].astro`.
- **Зависимости:** C01, A04.
- **Готово:** статусы валидируются явным enum; measured result требует периода/метрики/источника; пустые статусы не рендерятся как обещание результата.
- **Проверка:** негативные schema fixtures или build examples для отсутствующей метрики/invalid status; убедиться что JSON-LD не копирует неподтверждённые цифры.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### C03 — Адаптировать кейс-шаблон, сохраняя визуальный язык Lucenta

- **Цель и изменения:** переиспользовать цветной case header, hero cover, content typography, next-case transition и optional gallery; заменить fictional testimonial/agency credits/result headline на SEO context, role, method and evidence-status sections.
- **Файлы:** `src/pages/work/[slug].astro`, `src/components/work/WorkCard.astro`, `src/lib/work.ts`.
- **Зависимости:** C01/C02, P03.
- **Готово:** шаблон не отображает отсутствующие блоки; audit, test, production и measured outcome визуально и текстуально различаются; personal role появляется только после подтверждения.
- **Проверка:** тестовые записи всех типов статуса на RU/EN, snapshots/manual browser 390/1440, no console errors.
- **Приоритет/объём:** P0 / M.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`, `source-driven-development`.

### C04 — Добавить статические визуализации и доказательные media blocks

- **Цель и изменения:** определить простые accessible blocks для сравнительных значений, таблиц, схем и скриншотов. Предпочитать HTML/CSS/статические изображения Astro; не добавлять graph dependency/JS chart runtime.
- **Файлы:** новый `src/components/work/CaseEvidence.astro` (если повторное использование оправдано), `src/pages/work/[slug].astro`, `src/content.config.ts`.
- **Зависимости:** C02/C03.
- **Готово:** диаграммы имеют текстовую таблицу/описание и alt, понятные даты/единицы/статусы; private raw source URL отсутствует в page source.
- **Проверка:** без JavaScript контент читаем; narrow/wide viewports, keyboard/contrast, screenshot and browser console.
- **Приоритет/объём:** P1 / M.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`, `source-driven-development`.

### C05 — Подготовить Drivo только после evidence/permission gate

- **Цель и изменения:** подтвердить и подготовить пару RU/EN, корректные title/description/H1, assets/alt, роль и каждое публичное утверждение. Сейчас фактология в доступном контент-плане отсутствует.
- **Файлы:** одна локализованная пара в `src/content/work/**`; только согласованные case assets.
- **Зависимости:** A04, C01–C04.
- **Готово:** источники/разрешения связаны с утверждениями во внутреннем процессе; обе локали существуют; иначе оба варианта остаются draft и не генерируются для production.
- **Проверка:** checklist готовности из `portfolio-spec.md`, pair/route/build check.
- **Приоритет/объём:** P1 / S на один кейс.
- **Skills:** `source-driven-development`.

### C06 — Подготовить Okko только после evidence/permission gate

- **Цель и изменения:** подтвердить и подготовить локализованную пару и разрешённые визуальные материалы; доступных фактов в текущем плане нет.
- **Файлы:** одна локализованная пара `src/content/work/**` и согласованные assets.
- **Зависимости:** A04, C01–C04.
- **Готово:** attribution, RU/EN текст и публичное разрешение подтверждены; иначе draft не индексируется и не отображается.
- **Проверка:** case publication checklist, route-pair and build checks.
- **Приоритет/объём:** P1 / S.
- **Skills:** `source-driven-development`.

### C07 — Подготовить Frank Media только после evidence/permission gate

- **Цель и изменения:** подтвердить scope, персональную роль, датированные источники, метрики и разрешение; создать RU/EN case pair только для проверенных фактов.
- **Файлы:** одна локализованная пара `src/content/work/**` и согласованные assets.
- **Зависимости:** A04, C01–C04.
- **Готово:** все утверждения соответствуют одному из разрешённых статусов; иначе проект остаётся неопубликованным draft.
- **Проверка:** case publication checklist, route-pair and build checks.
- **Приоритет/объём:** P1 / S.
- **Skills:** `source-driven-development`.

### C08 — Подготовить Frostix только после evidence/permission gate

- **Цель и изменения:** подтвердить источники, персональную роль, клиентское согласие и визуальные права; создать RU/EN тексты без неподтверждённых результатов.
- **Файлы:** одна локализованная пара `src/content/work/**` и согласованные assets.
- **Зависимости:** A04, C01–C04.
- **Готово:** фактология и публикационное разрешение подтверждены; неготовая пара не индексируется.
- **Проверка:** case publication checklist, route-pair and build checks.
- **Приоритет/объём:** P1 / S.
- **Skills:** `source-driven-development`.

### C09 — Подготовить SBG RU/EN на основании проверенных внутренних материалов

- **Цель и изменения:** локализовать кейс с разделением аудита, recommendations, prepared images/TЗ, тестовых исправлений, production и результата. Числа 150 страниц, 294/118 изображений и 75→7,6 МБ требуют точных ranges/date; production статус обновить.
- **Файлы:** одна локализованная пара `src/content/work/**`; только согласованные/обезличенные assets.
- **Зависимости:** A04, C01–C04.
- **Готово:** test changes не названы production; analytics growth не заявлен без данных; внутренние Google Sheets URLs не выходят в HTML.
- **Проверка:** source-to-claim matrix и case checklist, RU/EN parity, build and metadata output.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `frontend-ui-engineering`.

### C10 — Подготовить Slabshop RU/EN на основании проверенных внутренних материалов

- **Цель и изменения:** описать аудит/стратегию отдельно от рекомендаций и несуществующих deployment/result claims. Проверить дату 30.11.2026, базу расчёта 61,2%, контекст 648 H1/221 Description и чистых URL.
- **Файлы:** одна локализованная пара `src/content/work/**`; только согласованные/обезличенные assets.
- **Зависимости:** A04, C01–C04.
- **Готово:** показатели представлены только как аудиторские находки; test/production и рост трафика/позиций/продаж не заявлены без подтверждений; ссылки на закрытые sheets отсутствуют в HTML.
- **Проверка:** source-to-claim matrix, RU/EN parity, build and metadata output.
- **Приоритет/объём:** P0 / S.
- **Skills:** `source-driven-development`, `frontend-ui-engineering`.

### C11 — Проверить публикационный gate, pair completeness и связанные кейсы

- **Цель и изменения:** связать published cases, related journal entries, topic categories, card order/featured state и next-case links через stable key; не создавать линк на draft или отсутствующую локаль.
- **Файлы:** `src/lib/work.ts`, `src/pages/work/index.astro`, `src/pages/work/[slug].astro`, `src/content.config.ts`.
- **Зависимости:** C05–C10.
- **Готово:** каждый published case имеет обе локали, подтверждённые обязательные поля и корректную связь; draft отсутствует в cards/next links/sitemap.
- **Проверка:** production route manifest, link crawl и generated sitemap.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`, `browser-testing-with-devtools`.

**Контрольные точки C:** после C02 — статусы и schema; после C04 — шаблон и visual blocks; после C06 — первый review двух evidence-gated case tasks; после C08 — проверены четыре кандидатных кейса; после C10 — проверены SBG/Slabshop; после C11 — route/link gate. Во всех точках неподтверждённые кандидаты остаются вне сборки.

## Фаза 5. SEO, производительность и качество

### S01 — Проверить canonical, hreflang и языковую парность

- **Цель и изменения:** выводить self-canonical и взаимные alternates только для точных опубликованных переводов; зафиксировать locale code, root/`x-default`, pagination/category behavior.
- **Файлы:** `src/layouts/BaseLayout.astro`, `src/lib/i18n.ts`, `src/lib/work.ts`, `src/lib/journal.ts`.
- **Зависимости:** I04/I07, C11.
- **Готово:** каждая RU/EN пара ссылается взаимно; нет canonical на другой язык, dead alternate, duplicate URL или hreflang для draft.
- **Проверка:** HTML audit всех built pages по route-pair manifest; проверка Google Search Central hreflang rules перед релизом.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### S02 — Провести полный аудит RU/EN metadata по построенным страницам

- **Цель и изменения:** проверить title/description/H1, OG locale/title/description/image, language, абсолютный URL, дубль metadata и demo strings на каждой indexable странице. Исправлять общие дефекты в layout; content-specific редактуру возвращать в соответствующие P/C-задачи.
- **Файлы:** основной scope `src/layouts/BaseLayout.astro`, `src/config/site.ts`, `src/lib/i18n.ts` (не более 3); контентные исправления — отдельно в owning task.
- **Зависимости:** I04, P01–P10, C05–C10.
- **Готово:** route-by-route metadata report без missing/duplicate values; preview/draft и неготовые переводы не индексируются.
- **Проверка:** скан emitted HTML из `dist` обеих локалей, без relative OG URL, demo/Lucenta copy или языкового mismatch.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`.

### S03 — Перевести structured data с организации на подтверждённую личность

- **Цель и изменения:** убрать неподтверждённую Organization/award/client identity; использовать соответствующие visible content типы Person/WebSite/BreadcrumbList/CreativeWork/Article, аккуратно связать автора и издателя и учитывать `inLanguage`.
- **Файлы:** `src/lib/schema.ts`, `src/layouts/BaseLayout.astro`, `src/config/site.ts`, case/journal templates.
- **Зависимости:** A02, C01/C02, S02.
- **Готово:** JSON-LD согласован с видимым контентом и реальным владельцем; никаких fake contact/award/claim; необязательные свойства опущены.
- **Проверка:** разобрать JSON-LD из `dist`, проверить обязательные поля и локали; после staging URL прогнать Rich Results/Schema validator перед публикацией.
- **Приоритет/объём:** P1 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### S04 — Проверить sitemap, robots, feeds и preview indexing

- **Цель и изменения:** включать только production RU/EN routes; убедиться, что sitemap содержит alternates/правильные URLs; robots ссылается на правильный sitemap; preview builds не индексируются. Настроить feeds согласно I08.
- **Файлы:** `astro.config.mjs`, `src/pages/robots.txt.ts`, `src/pages/rss.xml.ts`, при необходимости build config.
- **Зависимости:** I08, C11, S01.
- **Готово:** нет staging host, draft, duplicate language pages, RSS cross-locale links или root Lucenta origin в production outputs.
- **Проверка:** XML parse `dist/sitemap-index.xml`, robots, RSS на обеих локалях; compare sitemap URLs с route manifest.
- **Приоритет/объём:** P0 / M.
- **Skills:** `source-driven-development`, `ponytail`.

### S05 — Оптимизировать case и portrait assets через текущий Astro image pipeline

- **Цель и изменения:** выбрать разрешённые изображения, добавить корректный alt/ratio/sizes/format, сохранить LCP priority только для реального hero; подготовить responsive screenshots/table exports без тяжёлого embed.
- **Файлы:** `src/content/work/**`, `src/assets/**`, `src/pages/work/[slug].astro`, при необходимости `src/components/work/**`.
- **Зависимости:** A04, C04–C10.
- **Готово:** изображения локальные/разрешённые, responsive, без неподдержанных внешних источников, private sheet/image URLs и избыточных variants.
- **Проверка:** production build output sizes, rendered `srcset/sizes`, visual layout shift и alt audit.
- **Приоритет/объём:** P1 / M.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`, `source-driven-development`.

### S06 — Измерить производительность и проверить анимации

- **Цель и изменения:** зафиксировать baseline и результат на реальных RU/EN templates, проверить LCP/CLS/INP, font/image payload, client JS, motion and reduced-motion; сокращать только найденные bottlenecks.
- **Файлы:** один измеренный bottleneck за итерацию; общий scope не более 5 files из `src/components/**`, `src/styles/global.css`, `src/scripts/motion.ts`. Изменения сверх этого предела разбиваются на отдельные задачи.
- **Зависимости:** P02–P07, C03–C04, S05.
- **Готово:** mobile/desktop performance measurements приложены к checklist; никаких claims «быстрее» без измерения; анимации не блокируют content и respect reduced-motion.
- **Проверка:** production build + browser/Performance panel or Lighthouse on local/approved preview at 390/1440 px; compare baseline.
- **Приоритет/объём:** P1 / M.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`, `ponytail`.

### S07 — Проверить доступность и responsive UI на всех типах страниц

- **Цель и изменения:** проверить landmarks, focus/keyboard, contrast, switcher/menu, status labels, galleries, form state, long RU text and reduced motion. Исправлять только найденные дефекты, сохраняя tokens/layout.
- **Файлы:** задача преимущественно проверочная; исправления ограничить одним route-family и максимум 5 файлами. Более широкий набор дефектов разбивать на отдельные задачи до реализации.
- **Зависимости:** I05, P02–P07, C03/C04.
- **Готово:** representative index/detail/article/contact pages проходят mobile 390 px и desktop 1440 px; нет horizontal overflow, broken controls, console errors или исчезающего смысла без motion.
- **Проверка:** клавиатурный проход, browser console, screenshots и audit на каждой locale; `pnpm run release:check`.
- **Приоритет/объём:** P0 / M.
- **Skills:** `frontend-ui-engineering`, `browser-testing-with-devtools`.

### S08 — Повторно оценить и безопасно закрыть dependency advisories

- **Цель и изменения:** выполнить `pnpm audit --prod` по текущему frozen lock; проверить patched versions/advisory scope (в частности, отсутствие Node adapter в статическом deployment и `fast-xml-parser` в RSS dependency chain). Обновлять только минимальные совместимые patches после согласования.
- **Файлы:** `package.json`, `pnpm-lock.yaml` — только если подтверждён безопасный update; никаких npm lockfiles.
- **Зависимости:** нет для исследования; любое обновление должно пройти полный release check.
- **Готово:** для каждого finding записан fixed version/applicability/mitigation; неиспользуемый Node adapter не добавлен; unresolved advisory явно принят/эскалирован.
- **Проверка:** `pnpm audit --prod`, `pnpm run release:check`, проверить build/preview и RSS output после обновления.
- **Приоритет/объём:** P0 / S для оценки; update отдельным подтверждённым изменением.
- **Skills:** `source-driven-development`, `ponytail`.

**Контрольные точки S:** после S02 — metadata audit; после S04 — sitemap/robots/feeds; после S06 — измерения performance; после S08 — dependency findings и browser/a11y review для deployment preparation.

## Фаза 6. Подготовка к публикации (без фактического deploy)

### R01 — Проверить статическую сборку и output manifest

- **Цель и изменения:** удостовериться, что все approved RU/EN URLs реально созданы в `dist`, внутренние ссылки существуют, drafts/placeholder content отсутствуют, ошибок/404 нет.
- **Файлы:** при исправлении — соответствующие source files; команда не меняет архитектуру.
- **Зависимости:** все задачи фаз I–S.
- **Готово:** `pnpm run release:check` проходит; `dist` — static HTML/assets, route manifest соответствует плану и sitemap.
- **Проверка:** `pnpm run release:check` + локальный route/link check + browser sample/all critical routes.
- **Приоритет/объём:** P0 / S.
- **Skills:** `browser-testing-with-devtools`, `source-driven-development`.

### R02 — Согласовать Cloudflare Static Assets/Wrangler dry-run

- **Цель и изменения:** сохранить текущую статическую конфигурацию `assets.directory: ./dist` и `pnpm run build`; проверить compatibility date/preview behavior и `not_found_handling`; не добавлять Astro server adapter и не публиковать.
- **Файлы:** `wrangler.jsonc`; `package.json` только если команда официально решит добавить pinned Wrangler local dependency.
- **Зависимости:** R01, A02.
- **Готово:** dry-run описывает корректный static asset bundle; production origin, redirects, headers/cache и preview indexing согласованы.
- **Проверка:** использовать только `pnpm` (например, согласованный/pinned `pnpm dlx wrangler ... deploy --dry-run`); подтвердить отсутствие фактического deployment и не запускать deploy.
- **Приоритет/объём:** P0 / S.
- **Skills:** `ponytail`, `source-driven-development`.

### R03 — Обновить developer/deployment instructions под реальную конфигурацию

- **Цель и изменения:** привести README/CONTRIBUTING команды к pnpm и описать static build, локальный preview, Cloudflare dry-run, production gate и отдельную процедуру отката. Не публиковать секреты и не обещать работающий контакт/форму.
- **Файлы:** `README.md`, `CONTRIBUTING.md`, `wrangler.jsonc` (только если нужно).
- **Зависимости:** R02; решения A02.
- **Готово:** инструкции воспроизводимы с pnpm, не описывают неустановленный Wrangler как доступную команду и отделяют dry-run от deploy.
- **Проверка:** выполнить документированные non-deploy команды; `pnpm exec prettier --check README.md CONTRIBUTING.md`.
- **Приоритет/объём:** P1 / S.
- **Skills:** `source-driven-development`, `ponytail`.

### R04 — Получить release approval, не выполняя публикацию в рамках этого плана

- **Цель и изменения:** собрать checklist подтверждений: домен/владелец, production copy, privacy/contact, all case permissions, SEO metadata, risk acceptance, Cloudflare access/rollback. Фактический deployment — отдельный запрос и не входит в этот план.
- **Файлы:** итоговые release checklist и reviewed `docs/implementation-plan.md`/`docs/task-backlog.md`; не менять credentials.
- **Зависимости:** R01–R03.
- **Готово:** владелец видит итоговую карту URL и принимает решение о следующем отдельном deployment task; без явного согласия publish не выполняется.
- **Проверка:** подписи/решения закрыты, release-check зелёный, dry-run отмечен как dry-run.
- **Приоритет/объём:** P0 / S.
- **Skills:** `planning-and-task-breakdown`, `source-driven-development`.

**Контрольные точки R:** после R02 — Cloudflare dry-run только локально; после R04 — release approval checklist. `pnpm run release:check` проходит, RU/EN маршруты и метаданные проверены, case publication gates закрыты; ни одна задача этой фазы не публикует сайт.

## Проверки по типу изменения

| Тип задачи                             | Обязательные проверки                                                                                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Astro config, schema, route helpers    | `pnpm run check`; `pnpm run build`; `pnpm run format:check`; emitted static route paths и отсутствие collisions                                         |
| UI/layout/home/about/expertise/contact | RU/EN visual check в Chrome на 390/1440 px; keyboard/focus; mobile menu; console; reduced motion; после пачки — `pnpm run release:check`                |
| Case/content collection                | schema/type check, pair completeness, draft suppression, references/case cards/related links, sitemap exclusion, RU/EN metadata                         |
| SEO/sitemap/schema                     | проверка сгенерированного HTML/XML из `dist`, абсолютные canonical/OG URLs, `lang`, reciprocal hreflang, JSON parse, отсутствие placeholder/source URLs |
| Assets/performance                     | image srcset/sizes/alt, output weight, LCP/CLS/INP baseline, motion/reduced-motion; никаких приростов без измерения                                     |
| Cloudflare                             | static output dry-run только через pnpm, preview routes/assets/headers; не выполнять `wrangler deploy` в рамках плана                                   |

После каждых 2–3 задач проводить указанный checkpoint и просматривать diff; после каждой UI-итерации проверять desktop и mobile, не оставлять несколько крупных независимых изменений до одного финального browser run.

## Приоритеты

- **P0 — блокирует корректную публикацию:** подтверждённая identity/domain; route/i18n/canonical/hreflang; отсутствие фиктивного контента; атрибуция/разрешения кейсов; static route quality; доступность; Cloudflare dry-run and approval gate.
- **P1 — важно для качества и долгосрочного контента:** статьи/экспертность, visual assets, performance measurement, developer docs, schema enrichment.
- **P2 — только при наличии доказанной ценности:** отдельные RSS feeds, дополнительные indexable topic landing pages, необязательные графики/визуализации. Не добавлять библиотеку ради декоративного графика.

## Риски и меры

| Риск                                                                                  | Уровень | Мера                                                                                        |
| ------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------- |
| Неизвестны домен, авторское имя, роль, contact details и analytics                    | Высокий | A02 — блокирующие решения; пустые/неизвестные значения скрывать, не заполнять фикцией       |
| Закрытая evidence база может быть опубликована случайно                               | Высокий | A04 и C05–C10; не хранить private links в публичной схеме; проверять HTML/метаданные        |
| Тестовые правки/аудиторские находки будут описаны как production uplift               | Высокий | Раздельные status fields, source-to-claim matrix и статусы `portfolio-spec.md`              |
| Перевод удваивает routes, `id` и references становятся неоднозначны                   | Высокий | Стабильный locale-pair key, explicit map, build manifest и проверка all route pairs         |
| Длинный RU текст ломает крупную Lucenta типографику                                   | Средний | Не менять дизайн заранее; responsive checks на 390/1440, flexible line lengths and cards    |
| Текущие шаблонные значения/фальшивый contact и JSON-LD остаются в production          | Высокий | P01/P02/P04/P07; поиск demo strings в `dist` и отсутствие Organization данных без оснований |
| Уязвимости зависимостей остаются или фиктивно считаются исправленными                 | Высокий | S08 — повторный audit, applicability check, минимальный compatible patch и полный check     |
| Cloudflare Worker не соответствует текущему static output/нет Wrangler/account access | Средний | R02 dry-run, не добавлять Node adapter, actual deploy вынести на отдельное одобрение        |
| Legal/privacy copy не соответствует реальному сбору данных                            | Высокий | Не включать форму/analytics без отдельного решения; проверить обе версии legal до релиза    |
| CV/новые страницы излишне усложнят маршрутизацию                                      | Низкий  | Только extensible route keys; не создавать CV route/schema/nav/content в текущем объёме     |

## Решения, требующие согласования

1. Публичное имя/псевдоним, фактическое позиционирование, язык общения, страна/рынок, домен и email.
2. Владелец подтвердил английский default на `/` и русские пути под `/ru/`; Astro использует `prefixDefaultLocale: false`, `/en/`-дубли не создаются. Остальные locale slug и `x-default` остаются открытыми до полного A03.
3. Точные значения `hreflang` и `og:locale`: `ru`/`en` или региональные `ru-UZ`/`en-UZ`; определить target English audience.
4. Можно ли публично называть каждого из шести клиентов и публиковать их логотипы, скриншоты, графики и обезличенные данные; подтвердить личный вклад и источники.
5. Какие кейсы готовы к первой публикации; Drivo/Okko/Frank Media/Frostix пока не описаны в доступных документах.
6. Подтвердить SBG/Slabshop первичные source ranges, даты и текущий статус production; для Slabshop уточнить метод 61,2% и знаменатель 648/221.
7. Включать ли Journal/Insights при отсутствии готовых двуязычных статей или скрыть его до первого реального материала.
8. Перечень Expertise: только услуги, реально оказываемые специалистом; нужны ли отдельные SEO landing pages или достаточно фильтров/тегов.
9. Нужна ли contact form, и если да — какой endpoint/обработка данных/политика privacy; до решения держать отправку выключенной.
10. Нужны ли analytics/consent banner или сайт не загружает стороннюю аналитику; это влияет на privacy copy и performance.
11. Разрешить ли минимальные dependency updates после повторного audit и обновления advisory status.
12. Cloudflare account/domain/preview access, политика redirects/headers/rollback; публикация остаётся отдельной задачей.
13. CV страницу в будущем только учитывать как добавляемый localized route; сейчас не резервировать публичный URL и не выводить ссылку в навигацию.
