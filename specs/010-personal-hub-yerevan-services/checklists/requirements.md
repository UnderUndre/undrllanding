# Specification Quality Checklist: 010-personal-hub-yerevan-services

**Feature Directory**: `specs/010-personal-hub-yerevan-services`
**Date**: 2026-12-12
**Status**: PASSED (Phase 1 + Phase 2 clarify complete)

## 1. Content & Completeness

- [x] **Clear Problem Statement & Business Outcome**: unified personal hub pivot on `underundre.com/` replacing ad-hoc chat explanations for 6 digital/local Yerevan services, with explicit 30–60 day KPIs and owner.
- [x] **Prioritized User Stories**: 4 stories (P1 catalog & filtering, P1 Armenian `hy` trilingual support, P1 dual instant-messenger + short-form intake, P2 pricing matrix & edge-case guardrails) with independent tests and Given-When-Then scenarios.
- [x] **Acceptance Scenarios**: exact numbers, limits, modifiers, and edge cases encoded for all 6 services (Web/TG bots, 8-subject Tutoring, PC Build/Diagnostics, Shawarma Masterclass, Moped Courier, Minivan Moving).
- [x] **Functional Requirements**: FR-001..FR-011, all deterministic and testable.
- [x] **Non-Functional Requirements**: NFR-001..NFR-005 (typecheck/vitest, `≤ 12 KB` gz budget, `○ Static`, `LCP ≤ 1.5 s`, `CLS = 0`, 0 new deps, Gate V3 controlled refresh + Gate V8, mobile a11y ≥44px touch targets).

## 2. Architectural & Compliance Boundaries

- [x] **Zero runtime AI / Zero new runtime deps**: all service data, prices, rules, and `ru/en/hy` translations are static Zod-validated JSON.
- [x] **Legal & Tax Separation**: explicit on-page disclaimer separating Track 2 personal/Yerevan AMD services from Track 1 B2B `EU NACE 62.01` / `HO-499-N` / `Upwork Escrow`.
- [x] **Guessing Ban (Mandate 5) clean**: all displayed figures are Andrei's published service price list, zero guessed client savings.
- [x] **Brand Isolation preserved**: gated by `hasPersonalServices?: boolean`; `undreading` build unaffected (no personal services, no `hy` locale leak).
- [x] **Existing B2B Pipes preserved**: `/api/lead` backward-compatible (email optional only when `contact ≥ 3` chars), metadata `≤ 20` keys, `?ref=`, `?persona=`, and TDABC calculator bridge untouched on Track 1 tab.

## 3. Clarification Log

| # | Question | Resolution |
|---|---|---|
| Q1 | Placement on `underundre.com/` vs separate route/brand | Conscious founder pivot: `underundre.com/` becomes Andrei's Personal Hub (Track 1 B2B + Track 2 Personal/Yerevan). |
| Q2 | Websites & TG bots (`from $100`) placement | Track 2 with explicit `$100` minimum-tier scope cap separating from Track 1 `$350` Discovery. |
| Q3 | Intake flow | Dual: pre-filled Telegram/WhatsApp buttons per card + short personal tab in `#contact` → `/api/lead`. |
| Q4 | Tutoring subjects & locales | 8 subjects (Grades 5–11, split Core/Exam vs School HW support) + Armenian (`hy`) locale added. |
| Q5 | Pricing & transport specifics | Moped courier (`$8–$10` base, `≤10 kg`), Personal Minivan moving (`$20–$25` 1st hr city / `$35–$40` 2h+ suburbs), Shawarma 45–60 min (`$25` base / `$35` turnkey w/ 4 shawarmas), PC (`$20–$25` config credited / `$50–$60` build / `$15–$20` diagnostics). |

## 4. Dependencies & Business Plan Hook

- 003: Schema-driven content layer (`LocalizedText` extended with optional `hy`).
- 004: Gate V3 baseline maintenance contract (one documented refresh for homepage pivot).
- 005: `/api/lead` security, rate-limit, 64 KB cap, bounded metadata (`≤ 20` keys), PII log masking.
- 006: JSON-LD `<`-escape spine extended with `OfferCatalog`/`Service`.
- 009: Persona + referral metadata composition preserved in Track 1 B2B tab.
- **Business Plan**: **UPDATE REQUIRED (`v20.3 → v20.4`)** — exact amendment captured in `specs/010-personal-hub-yerevan-services/business-plan-delta.md`.
