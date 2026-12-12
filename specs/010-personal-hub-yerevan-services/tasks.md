# Tasks: 010-personal-hub-yerevan-services

**Input**: `specs/010-personal-hub-yerevan-services/` (`spec.md`, `plan.md`, `data-model.md`, `research.md`, `contracts/*`, `business-plan-delta.md`)
**Prerequisites**: Requirements Audit **PASS** (`requirements-audit.md`) ✅, Clarify ✅

---

## Phase 1: Foundational Contracts, i18n & Data Layer

- [ ] **T001 [SETUP] [US1/US2/US4] Core schemas, loader, messenger helper, env & config flag**: Create `lib/schemas/service-schema.ts` (from `contracts/service-schema.ts`: `TrilingualTextSchema`, `ServiceTierSchema`, `PersonalServiceItemSchema`, `PersonalServicesDataSchema` with unique-id invariant and `onlineOnlyNotice`, plus pure `resolveEffectiveServiceStatus()` helper), `lib/schemas/service-loaders.ts` (`loadPersonalServicesData(slug)` server-only via `node:fs`, missing file → `null`), and `lib/messenger-links.ts` (`buildTelegramPrefillUrl`, `buildWhatsAppPrefillUrl` with strict `https:` host allowlist + `encodeURIComponent`). Extend `lib/project-config.ts` (`ProjectConfig.hasPersonalServices?: boolean`) and declare `NEXT_PUBLIC_SOCIAL_WHATSAPP=` in `.env.example`. *(Covers FR-002, FR-003, FR-005, FR-008, NFR-003)*
- [ ] **T002 [SETUP] [US2] Armenian (`hy`) locale foundation**: Extend `lib/schemas/content-schema.ts` (`LocalizedTextSchema` + `hy?: string` AND FR-007 `GenericLeadSubmissionSchema` refinement: `email` optional `""` when `contact.trim().length >= 3`, invalid non-empty email still rejected, both empty rejected). Extend `lib/i18n.ts` (`Language = "ru" | "en" | "uk" | "hy"`, `pick()` fallback `hy → en → ru → ""`, add `hy` translations for header/footer/nav chrome + `nav_services` / `footer_uu_services` keys across `ru`/`en`/`hy`). Update `context/lang-context.tsx` to persist/restore `"hy"` (intersected with `config.supportedLocales`) and guard missing translation keys via `en → ru` fallback. *(Covers FR-004, FR-007, FR-011)*
- [ ] **T003 [SETUP] [US1/US4] Author trilingual 6-service catalog data**: Create `projects/underundre/data/services.json` with all 6 services (`web-and-tg-bots`, `school-tutoring`, `pc-build-diagnostics`, `shawarma-masterclass`, `moped-grocery-courier`, `minivan-moving-loader`), complete `ru`/`en`/`hy` copy in first-person voice (Principle XV), exact USD + AMD tariffs, multi-tier ladders (PC, Shawarma 45–60 min `$25/$35`, Minivan city/suburbs, Moped courier), structured 8-subject tutoring split, explicit edge-case `rulesAndLimits`, `globalOfflineStatus: "available"`, `currencyDisclaimer`, `onlineOnlyNotice`, and `legalSeparationNote` (non-NACE-62.01 / AMD private settlement). *(Covers FR-002, FR-010, US4)*

---

## Phase 2: Backend Intake, SEO & Frontend Personal Hub

- [ ] **T004 [BE] [US3] `/api/lead` personal-service routing & PII redaction**: Update `app/api/lead/route.ts` to cleanly format `topic === "personal-service"` messages in `dispatchTelegram()` (showing serviceId, district, preferred channel, and optional email without misleading B2B Duplex headers) and update `redactedLeadLog()` to safely handle empty email (`email ? maskEmail(email) : "(none)"`) while always masking `contact`. *(Covers FR-007, STRIDE Info Disclosure)*
- [ ] **T005 [SEO] [US1/US2] Armenian `inLanguage` & `OfferCatalog` JSON-LD**: Update `lib/seo/build-json-ld.ts` (`inLanguage` map adds `hy: "hy-AM"`, add `buildServicesJsonLd(slug)` generating Schema.org `OfferCatalog` + `Service` entries with `areaServed: "Yerevan, Armenia"` / `"Worldwide"`) and export `<ServicesJsonLd />` in `lib/seo/json-ld.tsx` using existing `<`-escape serializer. *(Covers FR-009)*
- [ ] **T006 [FE] [US1/US2/US4] Personal & Yerevan Services section UI**: Create `projects/underundre/components/personal-services-section.tsx` (Server Component loading `services.json`, gated by `config.hasPersonalServices`) and `projects/underundre/components/personal-services-view.tsx` (Client Component with zero-network filter tabs `All` / `Online` / `Yerevan Offline`, `aria-pressed` & ≥44px touch targets, 6 responsive cards displaying USD+AMD tiers, inclusions, expandable `<details>` rules/guardrails, `resolveEffectiveServiceStatus()` handling including `onlineOnlyNotice`, pre-filled Telegram/WhatsApp buttons, on-site quick-request CustomEvent bridge `undr:personal-service-select`, and persistent `legalSeparationNote` + `currencyDisclaimer`). *(Covers FR-001, FR-003, FR-005, FR-010, NFR-002, NFR-005)*
- [ ] **T007 [FE] [US1/US2/US3] Brand wiring, hero quick-jump, homepage mount & dual-tab `#contact`**:
  1. Update `projects/underundre/brand.ts`: set `hasPersonalServices: true`, `supportedLocales: ["ru", "en", "hy"]`, add `#services` item in `navigation.items` and footer column.
  2. Update `projects/underundre/locales.ts`: add trilingual (`ru`/`en`/`hy`) labels for dual-tab `#contact` and Personal Hub sub-navigation / hero quick-jump hints.
  3. Update `projects/underundre/components/hero-underundre.tsx`: add a clean Track 2 quick-jump CTA (`#services`) alongside existing Track 1 actions (per `plan.md` DD-6).
  4. Update `projects/underundre/config.tsx`: mount `<PersonalServicesSection />` directly after `<Pricing />` and `<ServicesJsonLd slug={underundreProject.slug} />` in `UnderundreHome` while preserving all Track 1 B2B sections intact.
  5. Update `projects/underundre/components/cta-underundre.tsx`: add accessible `role="tablist"` with 2 tabs (`B2B Engineering` preserving exact v20.2b Duplex form + `?ref=` + `?persona=` + calculator bridge; `Personal & Yerevan` short form posting `topic: "personal-service"` with `serviceId`, `channelType`, `contact`, optional `email`, optional Yerevan `district`, `details`, ≤8 metadata keys), listening to `undr:personal-service-select`. *(Covers FR-001, FR-004, FR-005, FR-006, FR-008, FR-011, NFR-005)*

---

## Phase 3: Security, Unit Tests, Verification Gates & Operational Readiness

- [ ] **T008 [SEC] [US3] FR-007 Risk-20 Decision Table, Route Handler & Security Tests**: Update `tests/unit/lead-schema.test.ts` with full FR-007 Decision Table (`TC-014..TC-017`, `TC-021`: valid email + empty contact, empty email + contact ≥3 chars, invalid email + valid contact → 400, empty email + contact <3 chars → 400, personal-service metadata ≤8 keys & B2B ≤20 keys) AND add route-handler tests invoking `POST` from `app/api/lead/route.ts` (`TC-018..TC-020`: mocked Telegram `fetch` verifying `[NEW PERSONAL / YEREVAN INQUIRY]` HTML formatting + XSS escaping, and redacted fallback logging verifying `"(none)"` email & `"***"` contact with zero raw PII). *(Covers FR-007, NFR-001, RTM Risk 20)*
- [ ] **T009 [E2E] [US1/US2/US4] Schema, availability state, locale `hy`, messenger URL & JSON-LD unit tests**: Create `tests/unit/service-schema.test.ts` (`TC-003..TC-005`, `TC-011`: validates real `projects/underundre/data/services.json` = 6 unique slugs, negative fixtures for missing `hy`/duplicate slug/empty rules, 4-case `resolveEffectiveServiceStatus()` unit matrix including hybrid `onlineOnly` fallback, `buildTelegramPrefillUrl`/`buildWhatsAppPrefillUrl` encoding & `javascript:` rejection). Update `tests/unit/pick.test.ts` (`TC-008..TC-009`: `hy` direct match, `hy → en → ru` fallback) and `tests/unit/build-json-ld.test.ts` (`TC-023`: `hy-AM` inLanguage, `OfferCatalog` structure, `<`-escape). *(Covers FR-002, FR-003, FR-004, FR-005, FR-009, NFR-001)*
- [ ] **T010 [E2E] [US1/US2/US4] Gate V8 CI checks**: Extend `scripts/verify-gates.mjs` with Gate V8 (`V8.1` services.json schema + 6 slugs + RU/EN/HY completeness + `#services` in prerendered HTML; `V8.2` legal separation disclaimer + `hy-AM` / `OfferCatalog` JSON-LD; `V8.3` `undreading` isolation — zero personal-service strings and no `hy` locale leak). *(Covers FR-008, FR-010, NFR-004, `TC-022`, `TC-024`)*
- [ ] **T011 [OPS] [US1] Gate V3 baseline refresh, business plan sync & full UAT/Exploratory QA**: Run `pnpm validate && pnpm test && pnpm build:underundre && pnpm build:undreading`; refresh `specs/004-landing-template-updates/qa/baseline/index.html` once per spec 004 maintenance contract; run `pnpm verify --brand underundre` and `pnpm verify --brand undreading` (Gates V1–V8 green); check client bundle delta `≤ 12 KB` gz and zero new runtime dependencies (`package.json`); confirm `business-plan-delta.md` is synced to `business-plan.md` v20.4; execute mobile (`375px`) & desktop browser walkthrough per `quickstart.md`, `qa/uat-scenarios.md` (`UAT-01..UAT-04`), and `qa/test-cases.md` Exploratory Charter (`EC-01`). *(Covers NFR-001..NFR-005, `TC-001..TC-028`)*

---

## Dependency Graph

```text
T001 → T003
T001 → T005
T001 → T006
T002 → T004
T002 → T005
T002 → T006
T003 + T006 → T007
T005 → T007
T004 → T008
T001 + T002 + T003 + T005 → T009
T007 → T010
T008 + T009 + T010 → T011
```

## Parallel Lanes

| Lane | Agent | Tasks | Can Run In Parallel With |
|---|---|---|---|
| Lane 1 (Foundation A) | `[SETUP]` | T001, T003 | Lane 2 (T002) |
| Lane 2 (Foundation B) | `[SETUP]` | T002 | Lane 1 (T001) |
| Lane 3 (Backend) | `[BE]` | T004 | Lane 4 (T005), Lane 5 (T006) |
| Lane 4 (SEO) | `[SEO]` | T005 | Lane 3 (T004), Lane 5 (T006) |
| Lane 5 (Frontend) | `[FE]` | T006, T007 | Lane 3 (T004), Lane 4 (T005) during T006 |
| Lane 6 (Security) | `[SEC]` | T008 | Lane 7 (T009, T010) |
| Lane 7 (Verification) | `[E2E]` | T009, T010 | Lane 6 (T008) |
| Lane 8 (Release / Ops) | `[OPS]` | T011 | Merge barrier after T008 + T009 + T010 |

## Agent Summary

| Agent | Task Count | Task IDs | Primary Responsibility |
|---|---|---|---|
| `[SETUP]` | 3 | T001, T002, T003 | Schemas, loaders, `.env.example`, `hy` i18n plumbing, `services.json` data |
| `[BE]` | 1 | T004 | `/api/lead` personal-service dispatch & PII log redaction |
| `[SEO]` | 1 | T005 | `hy-AM` WebSite JSON-LD & `OfferCatalog`/`Service` JSON-LD |
| `[FE]` | 2 | T006, T007 | `#services` UI, hero quick-jump, dual-tab `#contact`, brand/home wiring |
| `[SEC]` | 1 | T008 | FR-007 Risk-20 Decision Table, route handler & PII redaction tests |
| `[E2E]` | 2 | T009, T010 | Unit tests (`service-schema`, availability, `pick`, `json-ld`) & Gate V8 |
| `[OPS]` | 1 | T011 | Gate V3 baseline refresh, cross-brand builds, UAT & Exploratory Charter QA |
| **Total** | **11** | **T001–T011** | **100% FR-001..FR-011 & NFR-001..NFR-005 + TC-001..TC-028 coverage** |

## Agent Dispatch Plan

| Subagent / Role | Tasks | Required Input Context | Target Files |
|---|---|---|---|
| `[SETUP]` Core & Data | T001, T002, T003 | `data-model.md`, `contracts/service-schema.ts`, `spec.md` §US4 | `lib/schemas/service-schema.ts`, `lib/schemas/service-loaders.ts`, `lib/messenger-links.ts`, `lib/project-config.ts`, `.env.example`, `lib/schemas/content-schema.ts`, `lib/i18n.ts`, `context/lang-context.tsx`, `projects/underundre/data/services.json` |
| `[BE]` API Lead Trunk | T004 | `research.md` R-02, `data-model.md` §4 | `app/api/lead/route.ts` |
| `[SEO]` Structured Data | T005 | `research.md` R-05, `spec.md` FR-009 | `lib/seo/build-json-ld.ts`, `lib/seo/json-ld.tsx` |
| `[FE]` Personal Hub UI | T006, T007 | `plan.md` DD-1..DD-6, `spec.md` US1–US3 | `projects/underundre/components/personal-services-*.tsx`, `projects/underundre/components/hero-underundre.tsx`, `projects/underundre/components/cta-underundre.tsx`, `projects/underundre/brand.ts`, `projects/underundre/config.tsx`, `projects/underundre/locales.ts` |
| `[SEC]` Security QA | T008 | `qa/rtm-matrix.md`, `qa/test-cases.md` (`TC-014..TC-021`, Risk 20) | `tests/unit/lead-schema.test.ts` |
| `[E2E]` Test & Gates | T009, T010 | `contracts/verify-gates-v8.md`, `qa/rtm-matrix.md`, `qa/test-cases.md` | `tests/unit/service-schema.test.ts`, `tests/unit/pick.test.ts`, `tests/unit/build-json-ld.test.ts`, `scripts/verify-gates.mjs` |
| `[OPS]` Build & Release | T011 | `quickstart.md`, `qa/uat-scenarios.md`, `qa/test-cases.md` (`EC-01`), `business-plan-delta.md` | `specs/004-landing-template-updates/qa/baseline/index.html` |

**Critical Path**: `T001 → T006 → T007 → T010 → T011`
**Suggested MVP Scope**: `T001–T007` (Personal Hub catalog, `hy` locale, and dual-tab intake functional) followed immediately by `T008–T011` (Risk-20 security tests, unit tests, Gate V8, Gate V3 baseline refresh, and UAT).
