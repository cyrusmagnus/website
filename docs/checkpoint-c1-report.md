# Checkpoint C1 — проверка архитектуры SEO-кейсов

**Итог: PASS.** Проверены C01–C04 и зафиксирован статус C02 в backlog. Браузерная визуальная проверка не выполнялась; она остаётся отдельной для Checkpoint C2.

## Критерии Checkpoint C1

Точная формулировка backlog: **«проверить типы доказательств и запрет смешения статусов»**.

## Результаты C01–C04

- **C01 — модель Work и locale pairing:** Work schema задаёт `locale`, стабильный `translationKey`, locale-specific `slug`, SEO-контекст и draft. Detail routes создаются отдельными EN/RU route files. Связь альтернативных языков идёт по `translationKey`, а не по совпадению slug; при отсутствии пары hreflang detail URL не выдумывается.
- **C02 — типы утверждений:** статусы валидируются enum: `audit-finding`, `recommendation`, `prepared`, `test-verified`, `production-verified`, `measured-seo-result`. Измеренное SEO-утверждение требует непустые metric и period и идентификатор `sourceId`; формат source ID не допускает URL. Аудит/рекомендация/подготовка/тест/production имеют разные подписи. Старое `results` остаётся в схеме для совместимости с демо-контентом, но не используется шаблоном и не попадает в JSON-LD.
- **C03 — Work detail:** SEO-контекст и claims рендерятся условно. Тестовая и production-проверка подписаны раздельно. Переводческие alternates строятся только для существующей опубликованной пары; language switcher может перейти на существующий Work index, но не имитирует парную detail-страницу.
- **C04 — evidence media:** `evidenceMedia` по умолчанию пуст. Comparison требует таблицу; у таблицы обязательны caption, период, единицы, статус, заголовки и строки, а строки проверяются на совпадение числа колонок. Для измеренной таблицы также обязательны metric и source ID. В публичной модели нет поля raw source URL.

## Проверка доказательств и HTML

- Schema tests покрывают отсутствие обязательных полей measured claims, invalid status, отказ URL вместо source ID, структуру таблицы и отказ неравного числа колонок.
- `CaseEvidence.astro` использует Astro `Image`, обязательные непустые alt, caption и видимое текстовое описание. Для сравнительных данных используются нативные `<table>`, `<caption>`, `<th scope>` и `<td>`.
- Обёртка горизонтально прокручиваемой таблицы имеет `role="region"`, доступное имя из caption и `tabindex="0"`. Таблица и описание доступны без JavaScript; client-side chart runtime не добавлен.
- В production build есть `/work/index.html` и `/ru/work/index.html`, но нет Work detail routes. Демонстрационные записи остаются draft и не попали в detail output.
- Синтетические проверки schema лежат в `tests/`, вне публичной Content Collection. Реальный RU/EN кейс для проверки рендеринга не добавлялся.

## Обнаруженные дефекты и изменения

Код C02 соответствовал заявленным условиям, но backlog ошибочно показывал C02 как «не начата». Статус исправлен на выполненный. Добавлены изолированная схема `workClaimSchema` и focused Node tests для отсутствующих metric/period/source ID, invalid status и URL в source ID. Других блокирующих дефектов при этой проверке не обнаружено.

Обновлены только статусы C02 и Checkpoint C1 в `docs/task-backlog.md`. A02 оставлен Partial / blocked.

## Проверки

- `node --test tests/*.test.mjs` — **51 passed, 0 failed**.
- `pnpm exec tsc --noEmit` — успешно.
- `pnpm exec astro check` — 0 errors, 0 warnings, 0 hints.
- `pnpm build` — успешно, 13 страниц; Work detail routes отсутствуют.
- `pnpm run format:check` — успешно.
- `git diff --check` — успешно.

## Непроверенные сценарии

Браузерный инструмент недоступен. Поэтому не подтверждены реальные viewport 390/1440 px, контраст в браузере, клавиатурное перемещение по таблице, CLS, изображения и console errors. Для этого нужны реальные тестовые Work entries; их добавление в Content Collection не входило в Checkpoint C1. Эти проверки остаются для **Checkpoint C2**.

## Следующий этап

**Checkpoint C2 — проверить accessible evidence UI без client-side chart runtime.** Checkpoint C2 не запускался.
