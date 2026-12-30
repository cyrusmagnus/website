# Checkpoint C2 — Evidence UI и доступность SEO-кейсов

**Итог: Partial / BLOCKED.** Статическая проверка и изолированный SSR fixture подтверждают структуру Evidence UI, но браузерные responsive и keyboard criteria остались непроверенными. По правилам backlog PASS ставить нельзя.

## Точные критерии C2

Backlog: **«проверить accessible evidence UI без client-side chart runtime»**.

Критерии C04 из `docs/implementation-plan.md`: диаграммы имеют текстовую таблицу/описание и alt; даты, единицы и статусы понятны; private raw source URL отсутствует в page source. Проверка должна подтвердить чтение без JavaScript, narrow/wide viewport, keyboard/contrast, screenshot и browser console. Checkpoint C1 отдельно оставил браузерную проверку viewport и keyboard для C2. Поскольку browser QA обязательна для PASS и браузерного инструмента здесь нет, итог — Partial / BLOCKED.

## Проверено статически

- Таблица нативная: `<table>`, `<caption>`, `<thead>`, `<tbody>`, заголовки колонок с `scope="col"`, заголовки строк с `scope="row"`, значения в `<td>`.
- Schema фиксирует количество значений в строке относительно заголовков. Период, единицы, статус и caption таблицы обязательны. Для measured status обязательны metric и source ID.
- Evidence image требует непустые alt, caption и описание. Компонент использует Astro `Image` с `widths` и `sizes`; изображения остаются HTML, не требуют JS.
- Таблица заключена в `overflow-x-auto` region с `aria-label` из caption и `tabindex="0"`. В глобальном CSS есть общий `:focus-visible` outline.
- Period/unit представлены перед таблицей; status — отдельной текстовой меткой под ней. Measured table дополнительно выводит metric и source ID.
- Work detail включает evidence section только при `evidenceMedia.length > 0`. Schema задаёт пустой массив по умолчанию. Client directive или chart runtime в Evidence component нет.
- Проверка private source URL из C1 остаётся действительной: у публичной модели нет поля URL; source ID валидируется отдельно.
- Production-построение отделяет test и production status. Legacy `results` не используется в Work detail и не объявляется измеренным результатом.

Для проверки именно HTML выполнен одноразовый изолированный SSR fixture: временная Astro page рендерила `CaseEvidence` с синтетическими изображением и таблицей, вне Work Content Collection. Assertions по построенному HTML подтвердили figure/caption, alt, описание, заголовки строк/колонок, period/unit/status, клавиатурный region, `srcset` и `sizes`. Fixture route затем удалён, а финальная сборка выполнена заново.

## Браузер и адаптивность

Браузерный инструмент недоступен. Не запускались проверки на **390 px, 768 px и 1440 px**. Не подтверждены реальное переполнение и прокрутка, читабельность в браузере, layout/CLS, визуальное сохранение Lucenta layout, console errors, Tab/Shift+Tab/Enter, стрелочная прокрутка, focus appearance и отсутствие keyboard traps.

## Дефекты и исправления

Кодового дефекта, который можно уверенно исправить только по статической проверке, не обнаружено. Реальные browser-only критерии не подменялись предположениями. Перманентных fixture или demo routes не добавлено; final `dist` пересобран без fixture.

## Проверки

- `node --test tests/*.test.mjs` — **51 passed, 0 failed**.
- `pnpm exec tsc --noEmit` — успешно.
- `pnpm exec astro check` — 0 errors, 0 warnings, 0 hints.
- `pnpm build` — успешно, финальная сборка содержит 13 страниц.
- `pnpm run format:check` — **не прошёл**: Prettier отметил ранее существующий untracked `.zed/settings.json`; файл не изменялся, чтобы сохранить пользовательские изменения вне C2.
- `git diff --check` — успешно.
- Одноразовый SSR fixture HTML assertions из имеющегося отчёта C1/C2: результат указан как успешный; в рамках текущего повторного прогона fixture не создавался.
- Финальный `dist` содержит 13 HTML страниц; проверка состава показала отсутствие Work detail routes, demo/candidate detail paths и `c2-evidence-fixture`.

## Статус и следующий этап

**Partial / BLOCKED**, пока не выполнен браузерный QA. Повторно открыть Checkpoint C2 при наличии браузера и проверить указанные размеры и клавиатурные сценарии. Следующая задача в backlog — **C05 (Drivo)**, но её не начинали; материалы и evidence/permission gate требуют отдельной проверки.
