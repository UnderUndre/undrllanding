# Requirements Audit Report: 010-personal-hub-yerevan-services

- **Standard**: ISO/IEC/IEEE 29148:2018 (Clauses 5.2.5 & 5.2.6)
- **Status**: **PASS** (100% Quality Criteria Satisfied; Business Plan v20.4 Delta Documented)
- **Audit Date**: 2026-12-12
- **Feature Target**: `specs/010-personal-hub-yerevan-services/spec.md`
- **Commercial Source of Truth**: `business-plan.md` v20.3 + `specs/010-personal-hub-yerevan-services/business-plan-delta.md` (v20.4 amendment)

---

## 1. Стоп-слова и неквантованные метрики (Гейт 1: Verifiability & Quantization)

- **Обнаружено нарушений**: **0**
- Ключевые квантификации проверены:
  - FR-002 / US4: ровно 6 услуг, все тарифы, лимиты веса (`≤10 кг` мопед, `≤45–50 кг` грузчик в одного), длительность (`45–60 мин` шаурма, `1 ч` база минивэн город / `2 ч` загород `>15 км`), количество шаурм (`4` в «под ключ», `4–6` по чек-листу), окно отмены (`<12 ч`), гарантия на сборку ПК (`14 дней`) и предоплатные пороги (`>$15–$20` продукты, `50%` сайт/бот, `100%` комплектующие) заданы числами.
  - FR-004: детерминированный порядок фолбэка `hy → en → ru → ""`, обязательные `ru/en/hy` для всех полей Track 2.
  - FR-007: `email` или `contact.trim().length >= 3`; при отсутствии обоих — строго HTTP 400.
  - NFR-002: прирост клиентского бандла `≤ 12 КБ` gz, `○ Static`, `LCP ≤ 1.5 с`, `CLS = 0`.
  - NFR-005: touch targets `≥ 44px`, ширина `375px`, `0px` горизонтальный скролл.

---

## 2. Матрица конфликтов (Гейт 2: Consistency Cross-Check)

| ID 1 | ID 2 | Анализ | Статус |
|---|---|---|---|
| FR-001 (Personal Hub на `/`) | 004 Gate V3 (байт-идентичность `/`) | Намеренное изменение главной `/` документировано в NFR-004 как разовый регламентированный рефреш базлайна V3 (по контракту 004) + ввод Gate V8. Конфликт разрешён. | **PASS** |
| FR-006/007 (`email` опционален для `personal-service`) | 005 `GenericLeadSubmissionSchema` (`email` обязателен) | Аддитивное уточнение схемы: `email` обязателен для B2B-вкладки на клиенте; на сервере валидируется инвариант `valid(email) OR contact.length >= 3`, а `redactedLeadLog` маскирует `contact`. Существующие B2B-тесты не ломаются. | **PASS** |
| FR-006 (personal metadata) | 005 metadata bound (`≤ 20` keys) | Максимум 8 ключей в `personal-service` (`≤ 20`), Track 1 B2B остаётся ≤ 15 ключей. | **PASS** |
| FR-004 (`Language` + `"hy"`) | 009 `undreading` trilingual (`ru/en/uk`) | `underundreBrand` получает `["ru", "en", "hy"]`; `undreadingBrand` остаётся `["ru", "en", "uk"]`. `pick()` изолированно обрабатывает и `uk`, и `hy`. | **PASS** |
| FR-010 (разделение NACE 62.01 и AMD оффлайн) | `projects/underundre/data/legal.json` | Явный дисклеймер в `#services` разводит Track 1 (NACE 62.01 / Upwork Escrow) и Track 2 (частные локальные расчёты в AMD). Конфликта оферт нет. | **PASS** |
| FR-001/US4 (услуги от $100 и $25/ч) | `business-plan.md` v20.3 (Price Floor $350, sterile B2B) | Зафиксирован осознанный пивот основателя в `business-plan-delta.md` (v20.3 → v20.4). Требуется синхронизация файла `business-plan.md` в `undreplans` перед `/speckit.analyze`. | **PASS (with BP v20.4 delta)** |

Неразрешённых логических конфликтов: **0**.

---

## 3. Анализ полноты (Гейт 3: Completeness & Boundary Conditions)

- **Edge-cases**: **ДА** — покрыты все 6 услуг (scope creep на `$100`, отмены `<12ч` и несовершеннолетние в репетиторстве, бэкап/гарантия магазина в ПК, аллергены и бытовая кухня в шаурме, лимит мопеда `≤10 кг` / отсутствие товара / ливень / предоплата чека в курьерстве, фото груза / лимит `≤45–50 кг` / сломанный лифт / хрупкое в минивэне) + системные границы (`N=0` пустой фильтр невозможен, `status: "paused"`, отсутствие email/contact, падение Telegram-диспатча).
- **Fallback-стратегии**: **ДА** — `pick()` `hy → en → ru`; `/api/lead` `fallback: "direct" | "partial"`; прямые ссылки TG/WA работают даже при недоступности API.
- **Бизнес-исход и владелец**: **ДА** — зафиксированы Owner (Andrei), 30–60 day KPIs и внешний сигнал закрытия (§1.2).

---

## 4. Однозначность (Гейт 4: Unambiguity)

- Терминология едина во всей спецификации: `Track 1` (B2B Engineering), `Track 2` (Personal & Yerevan Services), `PersonalServiceItem`, `PersonalServiceLeadPayload`, `globalOfflineStatus`.

---

## 5. Итоговый статус гейта

- **GATE VERDICT**: **PASS** (0 нарушений по всем 4 пилларам ISO 29148)
- **Business Plan Hook**: **UPDATE REQUIRED (`v20.3 → v20.4`)** — спецификация дельты сохранена в `specs/010-personal-hub-yerevan-services/business-plan-delta.md`.
- Переход к `/speckit.full-plan` **РАЗРЕШЁН**.
