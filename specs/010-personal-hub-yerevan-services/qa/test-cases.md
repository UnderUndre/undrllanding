# Test Cases, Decision Table, State Machine & Exploratory Charter: 010-personal-hub-yerevan-services

**Standard**: ISO/IEC/IEEE 29119-4 · **Date**: 2026-12-12 · **Traceability**: [rtm-matrix.md](rtm-matrix.md)

---

## 1. Core Test Cases (`TC-001..TC-028`)

| ID | Req(s) | Scenario / Input | Expected Result | Level |
|---|---|---|---|---|
| `TC-001` | FR-001 | Render `underundre.com/` default build | All existing Track 1 sections (`Hero`, `TaglineReveal`, `LoomDemo`, `Calculator`, `Pricing`, `Opsec`, `Comparison`, `VibeWarning`, `FAQ`, `CTA`) AND new `#services` (after `<Pricing />`) + Hero quick-jump CTA render without console errors. | E2E / Gate |
| `TC-002` | FR-001 | Click Hero Track 2 quick-jump pill/button | Viewport scrolls smoothly to `#services`. | Manual / Browser |
| `TC-003` | FR-002 | Validate real `projects/underundre/data/services.json` against `PersonalServicesDataSchema` | Parses cleanly; `services.length === 6`; unique kebab-case IDs (`web-and-tg-bots`, `school-tutoring`, `pc-build-diagnostics`, `shawarma-masterclass`, `moped-grocery-courier`, `minivan-moving-loader`); all required `ru`/`en`/`hy` fields non-empty. | Unit (`vitest`) |
| `TC-004` | FR-002 | Negative schema fixtures: duplicate `id`, missing `hy` field, empty `rulesAndLimits[]`, non-kebab `id` | Each fixture rejected by `PersonalServicesDataSchema.safeParse()` with explicit issue path. | Unit (`vitest`) |
| `TC-005` | FR-003 | `resolveEffectiveServiceStatus(service, globalOfflineStatus)` 4-case matrix | (1) `service.status="paused"` → `"paused"`; (2) `offline_yerevan`-only + `global="paused"` → `"paused"`; (3) hybrid (`["online","offline_yerevan"]`) + `global="paused"` → `"available"` with `onlineOnly: true`; (4) `service="available"` + `global="busy"` on offline → `"busy"`. | Unit (`vitest`) |
| `TC-006` | FR-003 | UI filter clicks (`All` → `Online` → `Yerevan Offline`) on `#services` | Card counts switch `6 → 3 → 5`; `aria-pressed` updates; `0` network requests fired. | Browser QA |
| `TC-007` | FR-003 | Service rendered with effective status `"paused"` | Displays localized paused badge and disables direct booking CTA; layout intact. | Unit / Browser |
| `TC-008` | FR-004 | `pick(text, "hy")` with present `hy` string | Returns Armenian `hy` string verbatim. | Unit (`vitest`) |
| `TC-009` | FR-004 | `pick(text, "hy")` when `hy` is absent (`undefined` / `""`) | Falls back deterministically `hy → en → ru → ""`; never returns `undefined`. | Unit (`vitest`) |
| `TC-010` | FR-004 | Cycle Header language button on `underundre` (`EN → HY → RU → EN`) | All Track 2 cards, filters, disclaimers, header nav, and personal intake tab render in `hy` with zero empty strings; `localStorage.app_lang` persists `"hy"`; `<html lang="hy">` updates. | Browser QA |
| `TC-011` | FR-005 | `buildTelegramPrefillUrl` & `buildWhatsAppPrefillUrl` with RU/EN/HY text and special chars (`?`, `&`, `<script>`) | Returns `https://t.me/<handle>?text=<encoded>` / `https://wa.me/<digits>?text=<encoded>` with properly encoded query; rejects `javascript:` or non-allowlisted hosts (`null`). | Unit (`vitest`) |
| `TC-012` | FR-005 | Click "Quick request" button on `minivan-moving-loader` card | Dispatches `undr:personal-service-select`, scrolls to `#contact`, activates `Personal & Yerevan` tab, pre-selects `minivan-moving-loader`, displays `District` field. | Browser QA |
| `TC-013` | FR-006 | Switch between `B2B Engineering` and `Personal & Yerevan` tabs in `#contact` | Semantic `role="tablist"` / `role="tab"` / `aria-selected`; B2B tab preserves v20.2b Duplex form + `?ref=` + `?persona=` + calculator bridge; Personal tab shows short form. | Browser QA |
| `TC-014` | **FR-007** | **Decision Table R1**: valid `email` (`a@b.com`) + empty `contact` (`""`) | `GenericLeadSubmissionSchema` PASS (preserves `undreading-waitlist`). | Unit (`vitest`) |
| `TC-015` | **FR-007** | **Decision Table R2**: empty `email` (`""`) + valid `contact` (`"@yerevan_user"`) | `GenericLeadSubmissionSchema` PASS (enables email-less local inquiry). | Unit (`vitest`) |
| `TC-016` | **FR-007** | **Decision Table R3**: invalid `email` (`"not-email"`) + valid `contact` (`"@yerevan_user"`) | `GenericLeadSubmissionSchema` FAIL → HTTP 400 (issue path `email`). | Unit (`vitest`) |
| `TC-017` | **FR-007** | **Decision Table R4**: empty `email` (`""`) + short/empty `contact` (`"ab"` or `""`) | `GenericLeadSubmissionSchema` FAIL → HTTP 400 (issue path `contact`). | Unit (`vitest`) |
| `TC-018` | **FR-007** | **Route Handler POST** (`topic: "personal-service"`, `email: ""`, `contact: "+37491000000"`, mocked Telegram `fetch`) | Returns HTTP 200; Telegram payload uses `[NEW PERSONAL / YEREVAN INQUIRY]` header, includes escaped `serviceId`/`district`/`contact`, escapes `<script>` tags cleanly. | Unit / API Test |
| `TC-019` | **FR-007** | **Route Handler Redacted Fallback** (no Telegram/Webhook env configured, `email: ""`, `contact: "+37491000000"`) | Returns HTTP 200 `{ fallback: "direct" }`; `console.log` output contains `"(none)"` for email and `"***"` for contact — zero raw phone/handle leaked in logs. | Unit / API Test |
| `TC-020` | **FR-007** | **State Transition Test** on Personal Intake form (`idle → submitting → success`, `idle → submitting → error(400/429/500) → retry → success`, unmount abort) | Submit button disabled during `loading`; 400/429/500 surfaces localized error + messenger fallback links; abort cleans up without setState-after-unmount warning. | Unit / Browser |
| `TC-021` | FR-006 | Metadata composition check on both tabs (`personal-service` ≤ 8 keys; `tco-audit-v20.2b` + `referral` + `persona` + `calculator` ≤ 20 keys) | Both payloads validate under the spec 005 `≤ 20`-key bounded flat scalar map. | Unit (`vitest`) |
| `TC-022` | FR-008, NFR-004 | Build `undreading` (`pnpm build:undreading && pnpm verify --brand undreading`) | Gate V8.3 PASS: zero `id="services"` / `shawarma` / `minivan` / `moped` in HTML; `"hy"` absent from `undreading` `supportedLocales`. | CI Gate V8.3 |
| `TC-023` | FR-009 | `buildWebSiteJsonLd` (`hy-AM` present) + `buildServicesJsonLd("underundre")` | Emits valid `OfferCatalog` with 6 `Service` entries, `areaServed: "Yerevan, Armenia"` for offline services and `"Worldwide"` for online, `<` safely escaped as `\u003c`. | Unit + Gate V8.2 |
| `TC-024` | FR-010, NFR-004 | Inspect prerendered `underundre` HTML for `legalSeparationNote` | Gate V8.2 PASS: explicit non-`NACE 62.01` / AMD private settlement disclaimer present in DOM. | CI Gate V8.2 |
| `TC-025` | FR-011 | Inspect Header navigation and Footer links on `underundre` | `#services` link present in Header (`Services · Yerevan` / `Услуги · Ереван` / `Ծառայություններ · Երևան`) and Footer column. | Browser QA |
| `TC-026` | FR-001, FR-006, NFR-005 | Mobile viewport audit at `375px` width | Zero horizontal overflow (`scrollWidth <= clientWidth`); all filter pills, tab triggers, and CTAs have touch height `≥ 44px`. | Browser QA |
| `TC-027` | NFR-001, NFR-004 | `pnpm validate && pnpm test && pnpm verify --brand underundre && pnpm verify --brand undreading` | Exit code `0`; Gates V1–V8 green on both brands after single documented V3 baseline refresh. | CI |
| `TC-028` | NFR-002, NFR-003 | Inspect Next.js build output & `package.json` diff | `/` stays `○ Static`; client JS delta `≤ 12 KB` gz; `0` new runtime deps; `0` runtime AI calls. | Build / CI |

---

## 2. FR-007 (Risk 20 — Critical) Decision Table

| Rule | `email` | `contact` (trimmed) | Expected Schema Result | HTTP Status | Log Redaction |
|---|---|---|---|---|---|
| **R1** (Waitlist / B2B email-only) | Valid RFC email | `""` (empty) | **PASS** | `200` | `maskEmail(email)`, `""` |
| **R2** (Personal Telegram/Phone) | `""` (empty) | `length >= 3` (e.g. `@user`, `+374...`) | **PASS** | `200` | `"(none)"`, `"***"` |
| **R3** (Full Duplex B2B / Hybrid) | Valid RFC email | `length >= 3` | **PASS** | `200` | `maskEmail(email)`, `"***"` |
| **R4** (Malformed email + valid contact) | Invalid string (`"foo@"`) | `length >= 3` | **FAIL** (`path: email`) | `400` | Not logged as lead |
| **R5** (No contact at all) | `""` (empty) | `""` or `length < 3` (`"ab"`) | **FAIL** (`path: contact`) | `400` | Not logged as lead |
| **R6** (Oversized / >20 meta keys) | Valid | Valid | **FAIL** (64 KB → 413; >20 keys → 400) | `413` / `400` | Rejected before dispatch |

---

## 3. FR-007 (Risk 20 — Critical) State Transition Machine (Personal Intake & `/api/lead`)

```text
[IDLE]
  ├── (select service from #services card via CustomEvent) ──→ [IDLE: tab=personal, serviceId=X]
  ├── (submit with client invalid contact < 3 chars) ──→ [IDLE: native/inline validation error]
  └── (submit valid personal payload) ──→ [LOADING: button disabled, AbortController armed]
        ├── (HTTP 200, fallback="none") ──→ [SUCCESS: confirmation shown]
        ├── (HTTP 200, fallback="direct"|"partial") ──→ [SUCCESS_WITH_FALLBACK: confirmation + direct TG/WA links]
        ├── (HTTP 400 / 429 / 500 or network fail) ──→ [ERROR: localized error + direct TG/WA fallback] ──(retry)──→ [LOADING]
        └── (component unmount while in-flight) ──→ [ABORTED: fetch aborted, no setState]
```

---

## 4. Exploratory Charter (`EC-01` — FR-007 Security & Multi-Locale Abuse Testing)

- **Charter**: Explore the `#contact` dual-tab intake and `/api/lead` endpoint under adversarial inputs, rapid tab switching, and locale switches (`EN ↔ HY ↔ RU`) to discover validation bypasses, PII leaks, or metadata key overflows.
- **Timebox**: 20 minutes (executed in `T011` browser walkthrough).
- **Probe Checklist**:
  1. Inject HTML/XSS payloads (`<img src=x onerror=alert(1)>`, `<b>bold</b>`) into `contact`, `district`, and `details` — verify `escapeHtml()` neutralizes them in Telegram dispatch and React escapes them in Thank You view.
  2. Visit `/?persona=ops&ref=alice`, apply TDABC calculator values, then switch `#contact` to `Personal & Yerevan` tab — verify personal submission stays strictly `≤ 8` metadata keys (does NOT leak calculator keys into personal inquiry) while switching back to `B2B Engineering` preserves calculator telemetry.
  3. Trigger `RateLimiter` (>limit rapid submits) — verify HTTP `429` with `Retry-After` displays friendly retry error and direct Telegram button fallback.
  4. Switch language to `HY` mid-form entry — verify typed values (`contact`, `district`, `details`) are NOT wiped when UI labels switch to Armenian.
