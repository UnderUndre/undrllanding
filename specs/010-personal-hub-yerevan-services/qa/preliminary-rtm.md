# Preliminary Requirements Traceability Matrix (Draft RTM)

**Feature**: `010-personal-hub-yerevan-services` · **Drafted**: 2026-12-12 · Risk = Impact × Probability

| Req ID | Тип | Формулировка (кратко) | Impact | Prob | Risk | Обязательные техники верификации | Planned Verification Level |
|---|---|---|---|---|---|---|---|
| FR-001 | FR | Two-track Personal Hub на `underundre.com/` с сохранением всех секций Track 1 | 5 | 3 | 15 | BVA + regression check всех B2B-секций, DOM assert | Automated + Manual QA |
| FR-002 | FR | `services.json` (6 услуг) + `PersonalServicesDataSchema` (цены, тиры, лимиты) | 4 | 3 | 12 | EP + schema negative fixtures (missing field, dup slug, invalid href) | Unit (`vitest`) + CI Gate V8 |
| FR-003 | FR | Клиентские фильтры (`All/Online/Yerevan`) + `status: paused` / `globalOfflineStatus` | 3 | 3 | 9 | EP + state check (`available` vs `paused`), 0 network calls | Unit + Manual Browser QA |
| FR-004 | FR | Локаль `hy`, расширение `pick()` (`hy→en→ru`), полные переводы Track 2 | 4 | 4 | 16 | BVA (all 4 locales, missing `hy` fallback, no empty strings) | Unit (`pick.test.ts`) + CI Gate V8 |
| FR-005 | FR | Прямые TG/WA ссылки с `encodeURIComponent` + скролл и предвыбор в `#contact` | 4 | 3 | 12 | URL-encoding test (RU/EN/HY chars, XSS payload), click flow | Unit + Manual Browser QA |
| FR-006 | FR | Две вкладки `#contact` (B2B Duplex + Personal/Yerevan short form) | 5 | 3 | 15 | BVA + regression check (`?ref=`, `?persona=`, calculator bridge, `≤20` keys) | Unit + Manual Browser QA |
| FR-007 | FR | `/api/lead`: `email` опционален при `contact ≥ 3`, 400 если оба пусты, PII redaction | 5 | 4 | 20 | **Decision Table + State Transition + Negative/Attack Guessing + UAT** | Unit (`lead-schema.test.ts`) + API Test |
| FR-008 | FR | Изоляция брендов (`hasPersonalServices`), `undreading` без Track 2 и без `hy` | 4 | 3 | 12 | Cross-brand build & DOM assertion | CI Gate V8.3 |
| FR-009 | FR | JSON-LD `OfferCatalog`/`Service` (`areaServed`, `<`-escape) | 3 | 2 | 6 | Schema JSON parse + `<` escape check | Unit (`build-json-ld.test.ts`) |
| FR-010 | FR | Дисклеймер разделения Track 2 (AMD/частный порядок) и Track 1 (NACE 62.01 / Escrow) | 4 | 2 | 8 | DOM presence check across RU/EN/HY | CI Gate V8.2 |
| FR-011 | FR | Навигация (`#services`) и ссылка в футере | 2 | 2 | 4 | Smoke DOM check | Manual QA |
| NFR-001 | NFR | `pnpm validate` и `pnpm test` 0 ошибок (оба бренда) | 4 | 2 | 8 | CI pipeline | Automated CI |
| NFR-002 | NFR | `○ Static`, прирост бандла `≤ 12 KB` gz, `LCP ≤ 1.5s`, `CLS = 0` | 3 | 3 | 9 | Build output + browser check | Automated + Manual QA |
| NFR-003 | NFR | 0 новых runtime deps, 0 runtime AI | 4 | 2 | 8 | `package.json` diff + grep | CI |
| NFR-004 | NFR | Обновление базлайна Gate V3 + ввод Gate V8 (V8.1–V8.3) | 4 | 3 | 12 | CI verify script + negative fixtures | CI Pipeline |
| NFR-005 | NFR | A11y (`tablist`, `aria-pressed`), touch `≥44px`, 0 overflow на `375px` | 3 | 3 | 9 | Mobile viewport inspection (`375px`) | Manual Browser QA |

## High-Risk Focus (Risk ≥ 15)

1. **FR-007 (Risk 20 — Critical)**: Изменение контракта `/api/lead` (`email` OR `contact ≥ 3`) затрагивает security/PII/validation контур. Обязательны: Decision Table всех комбинаций (`valid email / invalid email / empty email` × `valid contact / short contact / empty contact`), проверка маскирования в логах (`redactedLeadLog`), и проверка 0 регрессий для `tco-audit-v20.2b` и `undreading-waitlist`.
2. **FR-004 (Risk 16 — High)**: Армянская локаль `hy` не должна порождать пустые строки на B2B-секциях и не должна протекать в `undreading`.
3. **FR-001 & FR-006 (Risk 15 — High)**: Сохранение всех B2B-инвариантов (Duplex v20.2b, `?ref=`, `?persona=`, TDABC калькулятор) при добавлении второй вкладки и секции `#services`.
