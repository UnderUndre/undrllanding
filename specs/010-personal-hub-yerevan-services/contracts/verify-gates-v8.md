# Contract: Verification Gate V8 (`scripts/verify-gates.mjs`)

**Spec**: `specs/010-personal-hub-yerevan-services/spec.md` (NFR-004)
**Target Script**: `scripts/verify-gates.mjs`

Gate V8 extends existing CI gates V1–V7 and executes on every `pnpm verify --brand <brand>` run.

## V8.1 — Personal Services Data Integrity (`underundre` only)
- **Trigger**: Active brand has `projects/<brand>/data/services.json` (required when `brand === "underundre"`).
- **Checks**:
  1. `projects/underundre/data/services.json` parses as valid JSON.
  2. Contains `services` array with `length === 6` and 6 unique kebab-case `id` values (`web-and-tg-bots`, `school-tutoring`, `pc-build-diagnostics`, `shawarma-masterclass`, `moped-grocery-courier`, `minivan-moving-loader`).
  3. Every service entry has non-empty `ru`, `en`, and `hy` strings in `title`, `subtitle`, `badge`, `durationOrTurnaround`, `prefillMessage`, plus non-empty `inclusions[]` and `rulesAndLimits[]` (each with `ru/en/hy`).
  4. Top-level `currencyDisclaimer` and `legalSeparationNote` contain non-empty `ru`, `en`, and `hy` strings.
  5. Rendered `.next/server/app/index.html` contains `id="services"` and all 6 service titles (default EN SSR output).
- **Fail Condition**: Missing file, schema violation, duplicate slug, missing `hy` translation, or missing `#services` section in prerendered HTML.

## V8.2 — Legal & Tax Separation & Structured Data (`underundre` only)
- **Checks**:
  1. Prerendered `index.html` contains the Track 2 legal separation notice (`NACE 62.01` separation / private AMD settlement text from `legalSeparationNote.en`).
  2. Prerendered `index.html` JSON-LD includes `"hy-AM"` in `WebSite.inLanguage` and contains `"OfferCatalog"` with `"Yerevan, Armenia"`.
  3. Zero unescaped `<script` sequences inside JSON-LD blocks (spec 006 invariant preserved).

## V8.3 — Cross-Brand Isolation (`undreading` build)
- **Trigger**: `brand === "undreading"`.
- **Checks**:
  1. Prerendered `index.html` does NOT contain `id="services"`, `"shawarma"`, `"minivan"`, or `"moped"`.
  2. `projects/undreading/brand.ts` does NOT include `"hy"` in `supportedLocales` and does NOT set `hasPersonalServices: true`.
  3. `projects/undreading/data/services.json` does NOT exist.

## Gate V3 Maintenance Note
- Because Spec 010 intentionally updates `underundre.com/` homepage DOM (Personal Hub pivot), `specs/004-landing-template-updates/qa/baseline/index.html` MUST be refreshed once in task `T011` after all automated tests and manual browser QA pass. Subsequent builds must remain byte-identical against the refreshed baseline.
