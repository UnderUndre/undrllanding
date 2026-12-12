# Quickstart & Verification Walkthrough: 010-personal-hub-yerevan-services

## 1. Local Automated Verification

```bash
# TypeScript strict check
pnpm validate

# Full Vitest suite (including service-schema, lead-schema FR-007 Decision Table, pick hy, build-json-ld)
pnpm test

# Build & verify underundre (Gates V1–V8)
pnpm build:underundre
pnpm verify --brand underundre

# Build & verify undreading (cross-brand isolation, Gate V8.3)
pnpm build:undreading
pnpm verify --brand undreading
```

## 2. Browser QA Checklist (`http://localhost:3000`)

1. **Two-Track Homepage Visibility**:
   - Open `/` on desktop (`1440px`) and mobile (`375px`, zero horizontal scroll).
   - Confirm header has `Services · Yerevan` (`#services`), hero retains Track 1 B2B copy + quick access to Track 2, and `#services` renders all 6 services.
2. **Filtering & Guardrails**:
   - Click `All` (6 cards), `Online` (3 cards: Web/TG bots, Tutoring, PC), `Yerevan Offline` (5 cards: Tutoring, PC, Shawarma, Moped, Minivan). Confirm zero network calls in DevTools Network tab.
   - Expand/verify `Rules & limits` on each card (weight caps, minivan photo requirement, shawarma allergen/kitchen disclaimer, `$100` bot scope cap, `<12h` tutoring cancellation, PC 14-day workmanship warranty).
   - Confirm legal/tax separation notice is visible below the grid.
3. **Armenian (`HY`) Localization**:
   - Toggle language switcher: `EN → HY → RU → EN`.
   - In `HY`: confirm all 6 service cards, filter pills, legal notice, header nav, and personal intake tab render clean Armenian glyphs with zero empty labels; confirm B2B sections gracefully fall back without blank blocks.
4. **Dual Intake Flow**:
   - Inspect Telegram button `href` on Shawarma Masterclass card → contains `https://t.me/` + URL-encoded pre-filled message in active language.
   - Click "Quick request" on Minivan Moving card → scrolls to `#contact`, switches to `Personal & Yerevan` tab, pre-selects `Minivan Moving & Loader`, reveals Yerevan `District` field.
   - Submit with `contact: "@test_yerevan"`, empty email, `district: "Kentron"`, message `"Need to move 5 boxes"` → returns HTTP 200 (redacted log / Telegram dispatch with `topic: "personal-service"`).
   - Switch to `B2B Engineering` tab → confirm v20.2b Duplex form + TDABC Odometer still require Work Email and submit `topic: "tco-audit-v20.2b"`.
5. **Paused State Operational Toggle**:
   - Temporarily verify unit/UI handling of `status: "paused"` / `globalOfflineStatus: "paused"` → offline cards display paused badge and disable booking CTA.
