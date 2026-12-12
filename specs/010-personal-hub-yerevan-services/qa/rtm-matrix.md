# Requirements Traceability Matrix (RTM): 010-personal-hub-yerevan-services

**Standard**: ISO/IEC/IEEE 29119-2 & SpecKit Constitution §XII
**Feature**: `010-personal-hub-yerevan-services` · **Date**: 2026-12-12
**Coverage**: **16 / 16 (100%)** FR/NFR mapped to executable test cases (`TC-*`)

| Req ID | Type | Risk | Test Case IDs (`qa/test-cases.md`) | Verification Techniques | Target Automated / QA File |
|---|---|---|---|---|---|
| FR-001 | FR | 15 (High) | `TC-001`, `TC-002`, `TC-026` | BVA + Regression + UAT (`UAT-01`) | `scripts/verify-gates.mjs` + Browser QA |
| FR-002 | FR | 12 (Med) | `TC-003`, `TC-004` | EP + Negative Schema Fixtures | `tests/unit/service-schema.test.ts` + Gate V8.1 |
| FR-003 | FR | 9 (Med) | `TC-005`, `TC-006`, `TC-007` | EP + State Check + Zero-Network | `tests/unit/service-schema.test.ts` + Browser QA (`UAT-01`) |
| FR-004 | FR | 16 (High) | `TC-008`, `TC-009`, `TC-010` | BVA (4 locales + missing `hy` fallback) | `tests/unit/pick.test.ts` + Gate V8.1 + `UAT-02` |
| FR-005 | FR | 12 (Med) | `TC-011`, `TC-012` | URL Encoding + XSS Guard + Event Bridge | `tests/unit/service-schema.test.ts` + `UAT-03` |
| FR-006 | FR | 15 (High) | `TC-013`, `TC-021`, `TC-026` | BVA + Dual-Tab Regression + Metadata Bound | `tests/unit/lead-schema.test.ts` + `UAT-03`, `UAT-04` |
| **FR-007** | **FR** | **20 (Critical)** | **`TC-014`, `TC-015`, `TC-016`, `TC-017`, `TC-018`, `TC-019`, `TC-020`** | **Decision Table + State Transition Machine + Exploratory Charter (`EC-01`) + UAT (`UAT-03`, `UAT-04`)** | `tests/unit/lead-schema.test.ts` + Route Handler Test |
| FR-008 | FR | 12 (Med) | `TC-022` | Cross-Brand Build Isolation | `scripts/verify-gates.mjs` (Gate V8.3) |
| FR-009 | FR | 6 (Med) | `TC-023` | Schema JSON-LD Parse + `<`-Escape | `tests/unit/build-json-ld.test.ts` + Gate V8.2 |
| FR-010 | FR | 8 (Med) | `TC-024` | DOM Presence across RU/EN/HY | `scripts/verify-gates.mjs` (Gate V8.2) |
| FR-011 | FR | 4 (Low) | `TC-025` | Smoke DOM Check (Header + Footer) | Browser QA (`UAT-01`) |
| NFR-001 | NFR | 8 (Med) | `TC-027` | Typecheck + Full Vitest CI | `pnpm validate && pnpm test` |
| NFR-002 | NFR | 9 (Med) | `TC-028` | Static Prerender + Bundle Delta (`≤12 KB` gz) + CLS=0 | `pnpm build:underundre` + Browser QA |
| NFR-003 | NFR | 8 (Med) | `TC-028` | Dependency & Zero-AI Audit | `package.json` diff |
| NFR-004 | NFR | 12 (Med) | `TC-022`, `TC-024`, `TC-027` | Gate V3 Refreshed Baseline + Gate V8.1–V8.3 | `pnpm verify --brand underundre` / `undreading` |
| NFR-005 | NFR | 9 (Med) | `TC-026` | A11y (`tablist`, `aria-pressed`, `≥44px`) + `375px` Overflow=0 | Mobile Browser QA (`UAT-01`, `UAT-03`) |
