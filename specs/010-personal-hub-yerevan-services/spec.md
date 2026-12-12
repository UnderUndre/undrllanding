# Feature Specification: 010-personal-hub-yerevan-services — Personal Hub Pivot, 6 New Services (Online & Yerevan) & Armenian Locale (`hy`)

**Feature Branch**: `feature/010-personal-hub-yerevan-services`
**Repository**: `undrllanding`
**Created**: 2026-12-12
**Status**: Clarified (ready for plan)
**Parent Features**: `specs/003-landing-template-engine` (schema-driven content), `specs/004-landing-template-updates` (Gate V3 baseline contract), `specs/005-code-review-fixes` (`/api/lead` security & bounded metadata), `specs/006-seo-geo-foundation` (metadata/JSON-LD spine), `specs/009-static-conversion-layer` (trilingual `LocalizedText`, persona/referral composition)
**Business Plan Amendment**: `specs/010-personal-hub-yerevan-services/business-plan-delta.md` (mandatory update `business-plan.md` v20.3 → v20.4)

**Strategic Directive (Founder Pivot, 2026-12-12)**:
`underundre.com/` consciously transitions from a strictly sterile B2B-only engineering bureau into **Andrei's Personal Hub («Личный хаб Андрея»)** — one unified personal site presenting two clearly segmented tracks on the homepage without cannibalizing either flow:
1. **Track 1 — B2B Engineering & SpecKit Discovery** (existing `$350` Discovery, `$3,500` FOSS Office, TDABC calculator, teardowns, prompt library, Upwork Escrow, NACE 62.01 — preserved intact).
2. **Track 2 — Personal Digital & Local Yerevan Services** (6 new services: Websites & Telegram Bots from `$100`, School Tutoring `$25/h`, PC Build & Diagnostics, Private Shawarma Masterclass `$25` / `$35` turnkey, Moped Grocery Courier, Minivan Moving & Loader — with transparent pricing in USD + AMD equivalents, explicit scope boundaries, edge-case rules, Armenian `hy` localization, and instant Telegram/WhatsApp + short-form intake).

**Epistemic Reconciliation (Guessing Ban, Mandate 5 v20.2a)**:
All new pricing entries are fixed/minimum service quotes published by Andrei (price list), never site-asserted estimates of client revenue or payroll savings. Mandate 5 remains 100% intact.

**Legal & Tax Isolation Invariant**:
Track 2 personal and offline Yerevan services are explicitly separated in UI copy and legal disclaimers from Track 1 B2B software-delivery terms (`EU NACE 62.01`, `HO-499-N` 1% High-Tech IT regime, `Upwork Direct Contracts Escrow`, `Split-IP`). Offline Yerevan services settle directly in AMD (or agreed private equivalent) under private arrangement.

---

## 1. Executive Context & Business Outcome

### 1.1 Business Problem & Intent
Andrei operates both international engineering sprints and immediate personal/local services in Yerevan, Armenia (digital micro-builds, school tutoring across 8 subjects, custom PC builds/diagnostics, private shawarma masterclasses, moped grocery shopping/delivery, and minivan cargo/moving). Having no public showcase for these 6 services forces repetitive manual explanations of rates, limits, and rules in chats and loses inbound local referrals.

### 1.2 Observable Outcome KPIs (30–60 Days) & Ownership
- **Owner**: Andrei (sole operator for both Track 1 B2B and Track 2 personal/Yerevan services).
- **Observable Completion Signal**: Incoming client ping via pre-filled Telegram/WhatsApp link OR `/api/lead` Telegram dispatch (`topic: "personal-service"`) followed by confirmed direct booking/payment in AMD/USD outside the site.
- **30–60 Day Target Metrics**:
  - Zero manual re-explanation of baseline tariffs and edge-case rules (`Before`: ad-hoc chat quotes → `After`: 1 link to `underundre.com/#services` covering all 6 services in RU/EN/HY).
  - First ≥5 paid local/personal inquiries routed via direct messenger buttons or the short intake form within 30 days of launch.
  - Zero regression in Track 1 B2B intake functionality (`/api/lead` Duplex v20.2b, `?ref=`, `?persona=`, calculator bridge).

---

## 2. User Scenarios & Testing *(mandatory)*

### User Story 1 — Unified Personal Hub & Filterable 6-Service Catalog on `underundre.com/` (Priority: P1)

As a visitor arriving on `underundre.com/` (from a Yerevan chat, referral, or personal bio),
I want to immediately see that this is Andrei's personal hub with both B2B engineering and 6 personal/local services, filter services by format (`All` / `Online` / `Yerevan Offline`), inspect exact prices (USD + AMD), deliverables, and rules/limits,
so that I know in under 30 seconds whether Andrei fits my task and what it costs.

**Why this priority**: Core value of the pivot; replaces ad-hoc explanations with a structured, schema-validated catalog.

**Independent Test**: Load `underundre.com/`, verify the Personal & Yerevan Services section (`#services`) renders all 6 services from `projects/underundre/data/services.json`, click each category filter (`all`, `online`, `yerevan`), verify matching subset renders with zero layout shift (`CLS = 0`) and every card displays price, format badge, scope/deliverables, and edge-case rules.

**Acceptance Scenarios**:

1. **Given** `underundre.com/` is loaded in default state, **When** the `#services` section renders, **Then** all 6 Zod-validated services display (`web-and-tg-bots`, `school-tutoring`, `pc-build-diagnostics`, `shawarma-masterclass`, `moped-grocery-courier`, `minivan-moving-loader`) with USD price + AMD approximate equivalent (where applicable), format badge (`Online` / `Yerevan` / `Online + Yerevan`), concise scope list, and expandable/visible rules & edge-case boundaries.
2. **Given** the `#services` filter controls, **When** the visitor selects `Yerevan Offline`, **Then** only services with `modes` containing `"offline_yerevan"` render (5 services: tutoring, PC build/diagnostics, shawarma, moped courier, minivan moving); when selecting `Online`, only services with `modes` containing `"online"` render (3 services: websites/TG bots, tutoring, PC config).
3. **Given** a service has `status: "paused"` in `services.json`, **When** rendered, **Then** the card displays a clear "Temporarily unavailable / Временно на паузе / Ժամանակավորապես անհասանելի է" badge and disables the direct booking CTA without breaking the page layout or removing the catalog entry.
4. **Given** a non-underundre brand build (`undreading`), **When** built and rendered, **Then** the personal services section does NOT render (brand-isolated via `hasPersonalServices?: boolean`, mirror of `hasTeardowns`/`hasPrompts`).
5. **Given** the Track 2 catalog, **When** inspected for legal/tax compliance, **Then** a clear separation notice states that personal/local Yerevan services are private arrangements settled in AMD/agreed currency and are NOT governed by Track 1 B2B `EU NACE 62.01` / `Upwork Escrow` terms.

---

### User Story 2 — Trilingual Support Including Armenian (`RU / EN / HY`) (Priority: P1)

As a local resident in Yerevan speaking Armenian, Russian, or English,
I want to switch the site language to Armenian (`HY`), Russian (`RU`), or English (`EN`),
so that I can read all personal & Yerevan service descriptions, tariffs, edge-case rules, and intake controls in my native language without a page reload.

**Why this priority**: Explicitly requested for Yerevan offline market reach; Armenian speakers are a core segment for minivan moving, PC assembly, tutoring, and courier services.

**Independent Test**: Click the language switcher on `underundre.com/` to cycle/select `RU`, `EN`, and `HY`; verify zero empty strings render anywhere on the page, all 6 service cards and the personal intake form switch cleanly to Armenian (`hy`), and B2B sections without dedicated `hy` strings gracefully fall back via `pick()` (`hy → en → ru`).

**Acceptance Scenarios**:

1. **Given** `underundreBrand.supportedLocales = ["ru", "en", "hy"]`, **When** a visitor switches language to `HY`, **Then** all navigation labels, Track 2 personal services section headings, all 6 service cards (titles, prices/notes, deliverables, rules, CTAs), and the personal intake form render in Armenian (`hy`) without page reload.
2. **Given** any `LocalizedText` object missing an optional `hy` field (e.g., legacy B2B deep copy), **When** `pick(text, "hy")` executes, **Then** it deterministically falls back in order `hy → en → ru → ""` and never renders `undefined` or blank UI chrome.
3. **Given** the `undreading` brand (`supportedLocales: ["ru", "en", "uk"]`), **When** built and inspected, **Then** `hy` does NOT appear in `undreading`'s language switcher (existing `ru/en/uk` behavior 100% preserved).

---

### User Story 3 — Zero-Friction Dual Intake: Instant Messenger + Short Personal Inquiry Form (Priority: P1)

As a client who wants to book a minivan move, moped grocery run, shawarma masterclass, PC build, tutoring lesson, or $100+ website/bot,
I want to either jump straight into Telegram/WhatsApp with a pre-filled message for that exact service OR submit a 3–4 field quick form without filling out B2B corporate fields (Work Email, CEO role, CSV logs),
so that I can request a service from my phone in under 20 seconds.

**Why this priority**: The existing B2B Duplex form (Work Email, Gate 1–6, TDABC Odometer) creates severe friction for B2C/local inquiries.

**Independent Test**: Click "Write in Telegram" on the Shawarma Masterclass card and assert the `href` contains `https://t.me/...` with URL-encoded service name; click "Request on site" on the Minivan card and verify `#contact` switches to the `Personal / Yerevan` tab with `minivan-moving-loader` pre-selected; submit the form with a Telegram handle and NO email and verify HTTP 200 from `/api/lead` with `topic: "personal-service"`.

**Acceptance Scenarios**:

1. **Given** any of the 6 service cards, **When** rendered, **Then** it provides: (a) a direct Telegram link with pre-filled `?text=` containing the localized service title (and WhatsApp `wa.me` link when `NEXT_PUBLIC_SOCIAL_WHATSAPP` or fallback contact channel is configured), and (b) a "Quick request / Оставить заявку" button that scrolls to `#contact`, activates the `Personal / Yerevan` intake tab, and pre-selects that service.
2. **Given** the `#contact` section, **When** rendered on `underundre.com/`, **Then** two tabs exist: `B2B Engineering (Discovery / FOSS)` (preserving the exact v20.2b Duplex form + `?ref=` + `?persona=` + calculator bridge) and `Personal & Yerevan Services` (short form: `serviceId`, `channelType: telegram | whatsapp | phone | email`, `contact`, optional `email`, optional `district` for Yerevan offline services, and `details` message).
3. **Given** a submission on the `Personal & Yerevan Services` tab with `contact: "@yerevan_client"`, `email: ""` (empty), `serviceId: "minivan-moving-loader"`, `district: "Arabkir"`, **When** POSTed to `/api/lead`, **Then** the API validates it via the updated `GenericLeadSubmissionSchema` (requiring valid `email` OR `contact.length >= 3`), dispatches to Telegram with `topic: "personal-service"` and bounded metadata (`serviceId`, `serviceCategory`, `channelType`, `district`, `lang`, plus optional `referral`/`persona`), masks PII in server logs, and returns HTTP 200.
4. **Given** a submission with BOTH `email` empty AND `contact` empty (or `< 3` chars), **When** POSTed to `/api/lead`, **Then** the API rejects it with HTTP 400 and field-level validation error.
5. **Given** a submission on the `B2B Engineering` tab, **When** submitted, **Then** client-side validation still enforces Work Email (`required`) and posts `topic: "tco-audit-v20.2b"` with zero regression to existing B2B lead routing, referral, persona, or calculator telemetry (metadata keys ≤ 20).

---

### User Story 4 — Published Pricing Matrix & Explicit Edge-Case Guardrails per Service (Priority: P2)

As Andrei (sole operator),
I want every service card to encode my exact pricing formula, scope caps, physical/weight limits, prepayment rules, and cancellation/safety boundaries upfront,
so that incoming leads self-qualify and disputes over scope creep, unpaid waits, overloaded minivans, or allergens are eliminated before dispatch.

**Why this priority**: Prevents operational loss and liability across 6 heterogeneous service lines.

**Independent Test**: Inspect `projects/underundre/data/services.json` and rendered DOM for all 6 services; verify each service contains non-empty `pricingTiers` (or `priceDisplay`), `inclusions`, and `rulesAndLimits` (edge-case guardrails) validated by `ServiceCatalogSchema`.

**Acceptance Scenarios** (Exact Service Specifications):

1. **`web-and-tg-bots` (Websites & Telegram Bots — Online, Worldwide)**:
   - Price: **from $100** (`custom quote fixed before start`).
   - Minimum-tier scope cap (`$100`): 1-page template landing page OR simple Telegram bot (intake questionnaire / notifications to chat, no complex database or payment gateway).
   - Rules/Edge cases: 50% prepayment before start; 1–2 revision rounds within agreed mini-spec; domain, hosting, and API keys registered/paid by client; complex B2B workflows route to Track 1 SpecKit Discovery (`$350`).
2. **`school-tutoring` (School Tutoring — Online Worldwide & Offline Yerevan)**:
   - Price: **$25 / hour (~10,000 AMD)**.
   - Structured subject grouping (prevents generalist skepticism):
     - *Core / Exam Prep (Grades 5–11):* Mathematics, Physics, Computer Science, English.
     - *School Curriculum & Homework Support (Grades 5–11):* Chemistry, Biology, Geography, History.
   - Rules/Edge cases: free 15-min diagnostic call; cancellation/reschedule `< 12 hours` billed at 50–100%; minors booked and paid strictly via parent/guardian; central Yerevan offline travel included, outer districts by agreement.
3. **`pc-build-diagnostics` (Custom PC Build & Diagnostics — Online Config & Offline Yerevan)**:
   - Price ladder:
     - Parts selection under budget & local RA stores (online): **$20–$25 (~8,000–10,000 AMD)** — **100% credited toward assembly**;
     - Turnkey PC assembly (mounting, cable management, BIOS/XMP, stress test, OS/drivers): **$50–$60 (~20,000–24,000 AMD)**;
     - Fault diagnostics: **$15–$20 (~6,000–8,000 AMD)** flat (included if repaired; paid separately if client declines repair or hardware is unrepairable);
     - Cleaning / thermal paste / OS reinstall: **$20–$25 (~8,000–10,000 AMD)**.
   - Rules/Edge cases: hardware purchased by client or via 100% prepayment with store receipts; 14-day workmanship warranty on assembly (hardware warranty remains with retail store); client responsible for data backup before handover; photo-documentation of case/components at intake.
4. **`shawarma-masterclass` (Private Shawarma Masterclass — Offline Yerevan, at Client's Kitchen)**:
   - Duration: **45–60 minutes** (1–2 participants).
   - Two transparent tiers:
     - *Base:* **$25 (~10,000 AMD)** — client buys ingredients from checklist sent 24h prior (~3,500–5,000 AMD for 4–6 shawarmas); together we make sauce, cook, and roll 2–4 shawarmas.
     - *Turnkey («Приеду со всем своим»):* **$35 (~14,000 AMD)** — Andrei brings fresh ingredients by moped for **4 large shawarmas** (ingredient cost ~$8–$10 included).
     - Additional participants (3+): `+$10 (~4,000 AMD)` per person.
   - Rules/Edge cases: mandatory allergen & dietary check (garlic, nuts, gluten, dairy, pork/chicken/halal) before start; basic kitchen equipment check (stove, pan/grill, knife, board); explicit disclaimer — private culinary lesson in client's kitchen, NOT restaurant catering.
5. **`moped-grocery-courier` (Personal Shopper & Moped Delivery — Offline Yerevan)**:
   - Price: Base **$8–$10 (~3,200–4,000 AMD)** within Yerevan (1 store/market, up to 10 kg, up to 1 hour, fuel included).
   - Modifiers: `+$4 (~1,500 AMD)` per additional store/market; `+$5 (~2,000 AMD)` for 15+ item list or queue wait `> 15 min`; `+$4–$5` for outer districts/suburbs. Groceries paid separately by receipt.
   - Rules/Edge cases: strict moped cargo limit `≤ 10 kg` and fits top-box/thermal bag (no oversized items); 100% prepayment for groceries before checkout when basket `> $15–$20`; out-of-stock rule — photo replacement sent in Telegram, no reply within 10 min → item skipped; banned list (no prescription drugs, no alcohol/tobacco to minors, fragile cakes/unsealed liquids only by explicit risk agreement); heavy rain/ice → reschedule or switch to minivan tariff.
6. **`minivan-moving-loader` (Minivan Moving & Loader — Offline Yerevan & Suburbs)**:
   - Vehicle: **Personal Minivan** (folded rear seats — fits boxes, luggage, desks, disassembled furniture, medium appliances).
   - Price:
     - *Within Yerevan (Minivan + Loading/Unloading, first hour):* **$20–$25 (~8,000–10,000 AMD)**, then **$15/h (~6,000 AMD/h)** billed in 30-min increments.
     - *Suburbs / Intercity (≥ 2 hours or > 15 km):* **$35–$40 (~14,000–16,000 AMD)** base for first 2 hours + **150–200 AMD/km** beyond 20 km.
     - *Labor-only (without vehicle, within Yerevan):* **$15/h (~6,000 AMD/h)**, 1-hour minimum.
     - *Modifiers:* Stairs without elevator (bulky item `> 25 kg`) `+$2–$3 (~1,000 AMD)` per floor; night rate (after 21:00) `×1.5`.
   - Rules/Edge cases: mandatory pre-dispatch cargo photo in Telegram to verify minivan interior fit; single-person weight cap `≤ 45–50 kg` (heavy fridges/sofas require client assistance or second helper); fragile/glass packing is client's responsibility (unpacked items carried at client's risk); right to re-quote or decline on arrival if elevator is broken or actual volume exceeds declared scope by `≥ 1.5×`.

---

### Edge Cases & Failure Modes

- **Empty contact vs empty email in `/api/lead`**: Personal form allows Telegram/WhatsApp/phone without email; B2B form enforces email. Server rejects payload only when BOTH `email` is absent/invalid AND `contact` is `< 3` chars. If `email` IS provided on personal form, it must pass strict RFC email format validation.
- **Metadata key budget (≤ 20 keys, spec 005 S-07)**: Personal form sends at most 8 metadata keys (`serviceId`, `serviceCategory`, `channelType`, `district`, `lang`, `sourceComponent`, plus optional `referral`, `persona`) — well below the 20-key cap.
- **Telegram/WhatsApp dispatch offline or env unconfigured**: Direct messenger links on cards still open external chat; `/api/lead` retains spec 005 fallback semantics (`fallback: "direct" | "partial"`, HTTP 200, redacted PII log with `maskContact` when email is absent).
- **XSS / URL injection in pre-filled messenger links**: Service titles and pre-filled texts are strictly encoded via `encodeURIComponent()`; external hrefs pass `http(s)` scheme validation in Zod (`ServiceCatalogSchema`).
- **Armenian (`hy`) fallback & typography**: System/Geist font stack falls back cleanly to OS Armenian glyphs (Noto Sans Armenian / Sylfaen / Arial AM) with zero missing tofu boxes on modern OS/browsers; `pick()` prevents blank strings on untranslated B2B paragraphs.
- **Service list saturation / empty filter**: `services.json` requires `.min(1)` (exact initial count = 6); filter pills only display categories that have `≥ 1` matching service, preventing empty-state dead ends.
- **Capacity collision (B2B sprint vs offline Yerevan work)**: Setting `globalOfflineStatus: "paused"` or per-service `status: "paused"` in `services.json` pauses offline bookings immediately on next build without code edits.
- **Gate V3 baseline drift**: Homepage DOM intentionally changes for the Personal Hub pivot; Gate V3 baseline (`specs/004-landing-template-updates/qa/baseline/index.html`) is updated once with documented approval per spec 004 contract, and new Gate V8 validates the Personal Hub & `hy` locale contract.

---

## 3. Requirements *(mandatory)*

### Functional Requirements

- **FR-001 (Personal Hub Homepage Composition)**: `underundre.com/` MUST present Andrei's Personal Hub with a clear two-track navigation anchor structure (`#audit` / `#pricing` for Track 1 B2B Engineering, `#services` for Track 2 Personal & Yerevan Services, `#contact` for dual-tab intake) while preserving all existing Track 1 B2B sections (`Hero`, `TaglineReveal`, `LoomDemo`, `Calculator`, `Pricing`, `Opsec`, `Comparison`, `VibeWarning`, `FAQ`, `CTA`).
- **FR-002 (Zod-Validated Personal Services Catalog)**: `projects/underundre/data/services.json` MUST store all 6 services validated at build/test time by `PersonalServicesDataSchema` in `lib/schemas/service-schema.ts` with fields: `id` (unique slug), `modes` (`("online" | "offline_yerevan")[]`), `status` (`"available" | "busy" | "paused"`), `badge`, `title`, `subtitle`, `priceDisplay`, `amdApprox`, `durationOrTurnaround`, `tiers` (optional array for multi-tier services like PC/Shawarma/Minivan), `inclusions` (`.min(1)`), `rulesAndLimits` (`.min(1)`), `prefillMessage` (all user-facing copy as `LocalizedText` with required `ru`, `en`, `hy` on Track 2 catalog via `TrilingualTextSchema`), plus top-level `globalOfflineStatus`, `currencyDisclaimer`, and `legalSeparationNote`.
- **FR-003 (Interactive Filter & Availability States)**: The `#services` section MUST provide client-side filtering (`All` / `Online` / `Yerevan Offline`) making zero network requests, display all 6 services by default, and respect `globalOfflineStatus` and per-service `status` (rendering paused badge and disabling booking CTA when `"paused"`).
- **FR-004 (Armenian `hy` Locale Support)**: `lib/i18n.ts` MUST extend `Language` to `"ru" | "en" | "uk" | "hy"`, extend `pick()` with deterministic fallback `hy → en → ru → ""`, extend `LocalizedTextSchema` with optional `hy`, and set `underundreBrand.supportedLocales = ["ru", "en", "hy"]`. Every Track 2 service field, `#services` chrome, header nav item, and personal intake label MUST ship complete `ru`, `en`, and `hy` strings.
- **FR-005 (Dual Action per Service Card)**: Every available service card MUST render: (1) a direct Telegram link (`https://t.me/...`) with `encodeURIComponent(prefillMessage)` (plus WhatsApp `https://wa.me/...` when configured), and (2) an on-site inquiry button that switches `#contact` to the `personal` tab, pre-selects `serviceId`, and scrolls smoothly to `#contact`.
- **FR-006 (Dual-Tab `#contact` Intake)**: `CtaUnderundre` (`#contact`) MUST expose two tabs: `B2B Engineering` (unchanged v20.2b Duplex form posting `topic: "tco-audit-v20.2b"`) and `Personal & Yerevan` (short form: `serviceId`, `channelType` in `telegram | whatsapp | phone | email`, `contact`, optional `email`, optional `district` shown for Yerevan offline services, and `details` textarea posting `topic: "personal-service"`).
- **FR-007 (Backward-Compatible `/api/lead` Contact Refinement)**: `GenericLeadSubmissionSchema` in `lib/schemas/content-schema.ts` MUST allow `email` to be optional/empty (`""`) ONLY when `contact` has trimmed length `≥ 3` (still validating RFC email format whenever `email` is non-empty, and rejecting with HTTP 400 when both are missing). `app/api/lead/route.ts` MUST format `topic: "personal-service"` cleanly in Telegram dispatch and redact `contact` in logs when `email` is empty.
- **FR-008 (Brand Isolation)**: `ProjectConfig` MUST gain optional `hasPersonalServices?: boolean` (set `true` only for `underundre`). Non-underundre brands (`undreading`, `_template`) MUST NOT render the personal services catalog or add `hy` to their locale switchers unless explicitly configured.
- **FR-009 (SEO & Structured Data)**: `HomeJsonLd` (or dedicated `ServicesJsonLd`) MUST emit valid Schema.org `OfferCatalog` / `Service` entries (with `areaServed: "Yerevan, Armenia"` for offline services and `"Worldwide"` for online services) escaped against `<` injection per spec 006 FR-006, without duplicating `@type: "WebSite"` or breaking existing JSON-LD.
- **FR-010 (Legal & Tax Separation Notice)**: Track 2 `#services` MUST render a persistent localized disclaimer (`legalSeparationNote`) clarifying that personal and local Yerevan services are direct private arrangements settled in AMD/agreed currency and are separate from Track 1 B2B `EU NACE 62.01` / `Upwork Escrow` software contracts.
- **FR-011 (Navigation & Footer Sync)**: `underundreBrand.navigation.items` MUST include a direct anchor link `#services` (`Услуги · Ереван` / `Services · Yerevan` / `Ծառայություններ · Երևան`) and footer column MUST link to `#services` alongside existing Track 1 links.

### Non-Functional Requirements

- **NFR-001 (Build & Unit Test Integrity)**: `pnpm validate` (typecheck) and `pnpm test` (Vitest, including new unit tests for `PersonalServicesDataSchema`, `pick(..., "hy")`, and `/api/lead` email-or-contact refinement) MUST pass with `0` errors across both `underundre` and `undreading` builds.
- **NFR-002 (Performance & Static Prerendering)**: Homepage `/` MUST remain `○ Static` prerendered; total client JS bundle growth MUST be `≤ 12 KB` gzipped; `LCP ≤ 1.5 s`, `CLS = 0`.
- **NFR-003 (Zero New Runtime Dependencies & Zero Runtime AI)**: `0` new npm runtime packages; `0` runtime LLM/AI calls; all service copy, prices, and translations are static build-time artifacts.
- **NFR-004 (Gate V3 Controlled Refresh & Gate V8 Verification)**: Gate V3 baseline (`specs/004-landing-template-updates/qa/baseline/index.html`) MUST be refreshed once after verified build per spec 004 contract. `scripts/verify-gates.mjs` MUST gain Gate V8 validating: (V8.1) `services.json` schema + 6 unique slugs + complete `ru/en/hy` fields; (V8.2) legal separation disclaimer present in rendered HTML; (V8.3) `undreading` brand isolation (zero personal-service leakage and `hy` absent in `undreading` build).
- **NFR-005 (Accessibility & Mobile Ergonomics)**: All filter buttons, service accordions/rules, and `#contact` tabs MUST use semantic `<button>`/`aria-pressed`/`role="tablist"` attributes with ≥44px touch targets on mobile viewports (`375px` width, zero horizontal overflow).

### Security & Threat Mitigation (STRIDE)

- **Spoofing**: Pre-filled Telegram/WhatsApp links point only to Andrei's verified social handles from config/env (`http(s)` allowlisted by Zod); no dynamic redirect parameter.
- **Tampering**: `/api/lead` retains 64 KB payload cap (HTTP 413), Zod strict schema validation, bounded flat scalar metadata (`≤ 20` keys, `≤ 50` char keys, `≤ 500` char string values), and HTML escaping (`escapeHtml`) before Telegram dispatch.
- **Repudiation**: Explicit upfront scope caps, weight/cargo limits, and cancellation/prepayment rules published per service reduce off-platform disputes.
- **Information Disclosure**: No personal home address, vehicle plate number, or raw client phone/email stored in public repo; server logs mask both `email` and `contact` when dispatch falls back to redacted logging.
- **Denial of Service**: Homepage and catalog are 100% static; `/api/lead` retains IP rate limiting (spec 005).
- **Elevation of Privilege**: N/A (no user auth or admin surface introduced).

### Key Entities

- **PersonalServiceItem**: `{ id, modes, status, badge, title, subtitle, priceDisplay, amdApprox, durationOrTurnaround, tiers?, inclusions[], rulesAndLimits[], prefillMessage }` — static, Zod-validated, trilingual (`ru`/`en`/`hy`).
- **PersonalServiceLeadPayload**: `{ email?: string, contact: string, topic: "personal-service", message: string, metadata: { serviceId, serviceCategory, channelType, district?, lang, sourceComponent: "personal-hub", referral?, persona? } }`.

---

## 4. Clarification Log (Phase 2, 2026-12-12)

| # | Topic / Question | Founder Resolution |
|---|---|---|
| Q1 | Site architecture & B2B positioning (`underundre.com/` vs isolated route/brand) | **Conscious pivot**: `underundre.com/` is no longer a sterile B2B-only bureau; it becomes **Andrei's Personal Hub («Личный хаб Андрея»)** hosting both Track 1 B2B engineering and Track 2 personal/Yerevan services on the homepage. Mandatory `business-plan.md` v20.3 → v20.4 update recorded in `business-plan-delta.md`. |
| Q2 | Placement of "Websites & TG Bots (from $100)" | Lives in Track 2 Personal Services alongside the other 5 services, with explicit `$100` minimum-tier scope cap distinguishing it from Track 1 `$350` SpecKit Discovery. |
| Q3 | Lead capture mechanics | **Option A (Dual)**: direct pre-filled Telegram/WhatsApp buttons per card + short personal inquiry tab in `#contact` posting to `/api/lead` (`topic: "personal-service"`). |
| Q4 | Tutoring subjects & locales | **8 subjects (Grades 5–11)**: Core/Exam (Math, Physics, CS, English) + School Program/HW support (Chemistry, Biology, Geography, History). **Add Armenian (`hy`) locale** alongside `ru` and `en`. |
| Q5 | Pricing, transport & duration specifics | **Moped** for grocery courier (`$8–$10` base, `≤10 kg`); **Personal Minivan** for moving/loader (`$20–$25` 1st hr in Yerevan, `$35–$40` 2h+ suburbs/intercity, `$15/h` labor-only); **Shawarma Masterclass 45–60 min** (`$25` client ingredients for 4–6 shawarmas / `$35` turnkey with Andrei bringing ingredients for 4 large shawarmas); **PC** (`$20–$25` config credited to build / `$50–$60` assembly / `$15–$20` diagnostics). |

---

## 5. Success Criteria *(mandatory)*

- **SC-001**: All 6 services render on `underundre.com/#services` with validated RU/EN/HY copy, USD+AMD pricing, inclusions, and edge-case rules; category filter switches in `≤ 1` click with zero network calls.
- **SC-002**: Switching language to `HY` translates all Track 2 content and navigation chrome with zero blank strings; `pick()` fallback unit tests pass for `hy`, `uk`, `en`, `ru`.
- **SC-003**: Clicking "Request on site" on any service card opens the `Personal & Yerevan` tab in `#contact` with that service pre-selected; submitting with only a Telegram handle (no email) returns HTTP 200 and dispatches to Telegram with `topic: "personal-service"` and ≤ 20 metadata keys; submitting with neither email nor contact returns HTTP 400.
- **SC-004**: Existing Track 1 B2B intake (`tco-audit-v20.2b`), `?persona=`, `?ref=`, calculator bridge, `/teardowns`, `/prompts`, and `/referral` pass all existing unit tests without regression.
- **SC-005**: `pnpm validate`, `pnpm test`, and `pnpm verify` (including new Gate V8 and refreshed Gate V3 baseline) pass with 0 errors for both `underundre` and `undreading` builds; bundle growth `≤ 12 KB` gz.
