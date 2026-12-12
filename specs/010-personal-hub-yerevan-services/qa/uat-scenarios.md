# User Acceptance Test (UAT) Scenarios: 010-personal-hub-yerevan-services

**Date**: 2026-12-12 · **Owner**: Andrei · **Sign-Off Target**: `T011`

## UAT-01 — Yerevan Visitor Evaluates Minivan Moving & Moped Courier (US1, US4)
- **Precondition**: Visitor opens `underundre.com/` on mobile (`375px`) in Russian.
- **Steps**:
  1. Tap `Услуги · Ереван` (`#services`) in hero quick-jump or header.
  2. Tap filter `Ереван оффлайн` → confirm 5 cards appear (no network request).
  3. Open `Правила и ограничения` on **Грузчик и перевозки на минивэне** and **Личный закупщик на мопеде**.
- **Pass Criteria**:
  - Minivan card clearly shows `$20–$25 (~8 000–10 000 AMD)` first hour in Yerevan, `$35–$40` suburbs `≥2h`, `$15/ч` labor-only, `≤45–50 кг` solo weight cap, and mandatory cargo photo rule.
  - Moped card clearly shows `$8–$10 (~3 200–4 000 AMD)` base, `≤10 кг` cargo limit, and `>$15–$20` grocery prepayment rule.
  - Legal separation notice (AMD private settlement, not NACE 62.01 / Upwork Escrow) is visible; zero horizontal scroll on `375px`.

## UAT-02 — Armenian-Speaking Parent Checks Tutoring & Shawarma Masterclass in `HY` (US2, US4)
- **Precondition**: Visitor opens `underundre.com/` and clicks language toggle until `HY` is active.
- **Steps**:
  1. Inspect **Репетиторство** card and **Мастер-класс по шаурме** card in Armenian (`hy`).
  2. Reload page and verify `HY` preference persists.
- **Pass Criteria**:
  - Tutoring card displays `$25/ч (~10 000 AMD)`, all 8 subjects split into Core/Exam (Math, Physics, CS, English) and School Program (Chemistry, Biology, Geography, History), `<12h` cancellation rule, and parent-only booking for minors — all in Armenian with zero empty labels.
  - Shawarma card displays `45–60 мин`, `$25` base (client ingredients) and `$35` turnkey (4 large shawarmas included), plus allergen & private-kitchen disclaimer in Armenian.

## UAT-03 — Email-Less Local Inquiry & Pre-Filled Telegram Booking (US3, FR-007 Risk 20)
- **Precondition**: Visitor is on `#services` in `EN` or `RU`.
- **Steps**:
  1. Inspect Telegram button URL on **Сборка ПК** card → verify `https://t.me/...` contains encoded service name.
  2. Click "Leave a request / Оставить заявку" on **Мастер-класс по шаурме** card.
  3. Leave `Email` blank, enter Telegram `@yerevan_guest`, District `Kentron`, and short note → submit.
  4. Attempt a second submission with BOTH `Email` and `Contact` empty.
- **Pass Criteria**:
  - Step 2 smoothly scrolls to `#contact`, selects `Personal & Yerevan` tab, and pre-selects `shawarma-masterclass`.
  - Step 3 succeeds (HTTP 200, confirmation screen shown, Telegram dispatch receives `topic: "personal-service"`, server log masks contact with `***`).
  - Step 4 is blocked client-side and returns HTTP 400 if sent directly to `/api/lead`.

## UAT-04 — Track 1 B2B Regression Check (US1, US3, FR-006, FR-007)
- **Precondition**: International CTO visits `underundre.com/?persona=cto&ref=alice`.
- **Steps**:
  1. Verify Hero renders `cto` persona copy and Track 1 pricing (`$350` SpecKit Discovery, `$3,500` FOSS Office) is intact.
  2. Apply TDABC calculator → scroll to `#contact` → confirm `B2B Engineering` tab is active with team/hours hydrated.
  3. Submit B2B form with Work Email → verify HTTP 200 with `topic: "tco-audit-v20.2b"`, `metadata.referral = "alice"`, `metadata.persona = "cto"`, total metadata keys `≤ 20`.
- **Pass Criteria**: Zero regression to any existing B2B conversion, attribution, or telemetry feature.
