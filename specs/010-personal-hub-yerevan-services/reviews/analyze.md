# SpecKit Analyze: 010-personal-hub-yerevan-services

**Reviewer**: analyze (self-consistency audit — post-remediation pass #2)
**Reviewed at**: 2026-12-12T08:04:00-08:00
**Commit**: working-tree (no git HEAD in container)
**Artifacts**: `spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/service-schema.ts`, `contracts/verify-gates-v8.md`, `quickstart.md`, `tasks.md`, `requirements-audit.md`, `qa/preliminary-rtm.md`, `qa/rtm-matrix.md`, `qa/test-cases.md`, `qa/uat-scenarios.md`, `business-plan-delta.md`, external `business-plan.md` (v20.3)

## Findings

| ID | Category | Severity | Location(s) | Summary | Recommendation |
|---|---|---|---|---|---|
| H1 | Commercial Drift (Pass H — External Repo Sync) | CRITICAL | `spec.md:L11-21`, external `business-plan.md` (v20.3) vs `business-plan-delta.md` | All in-repo artifacts are 100% consistent with the founder's Personal Hub pivot (2026-12-12), and `business-plan-delta.md` now includes the ready-to-paste v20.4 changelog block. However, the canonical `business-plan.md` lives in the external `undreplans` repo and is still at **v20.3** (`$350` B2B floor, sterile B2B surface) until pasted/committed there. | Paste the v20.4 block from `business-plan-delta.md` into `undreplans/docs/projects/underundre/business-plan.md`, OR proceed to `/speckit.implement` with explicit owner `--override "Founder Personal Hub pivot approved 2026-12-12; v20.4 delta authored"`. |
| G1 | Agent Routing (Pass G) | LOW | `tasks.md:T002` | `T002 [SETUP]` edits `context/lang-context.tsx` (React client context) alongside pure TS modules `lib/i18n.ts` and `lib/schemas/content-schema.ts`. Same-concern cohesion across locale plumbing; zero file-conflict risk. | Accept as-is. |

### Resolved Since Pass #1
- **`D1` (CRITICAL — §XII RTM & Risk 20)**: **RESOLVED** — generated `qa/rtm-matrix.md` (16/16 FR/NFR → `TC-001..TC-028`), `qa/test-cases.md` (FR-007 Risk-20 Decision Table R1–R6 + State Transition Machine + Exploratory Charter `EC-01`), and `qa/uat-scenarios.md` (`UAT-01..UAT-04`), linked in `T008`, `T009`, `T011`.
- **`F1` (MEDIUM — Plan DD-6 vs Tasks T007)**: **RESOLVED** — added `projects/underundre/components/hero-underundre.tsx` and explicit post-`<Pricing />` mount order in `config.tsx` to both `plan.md` and `tasks.md` (`T007`).
- **`C1` (MEDIUM — Env Contract)**: **RESOLVED** — added `.env.example` (`NEXT_PUBLIC_SOCIAL_WHATSAPP=`) to `plan.md` and `tasks.md` (`T001`).
- **`E1` (MEDIUM — Route Handler Test)**: **RESOLVED** — expanded `T008` (`TC-018..TC-020`) to directly test `app/api/lead/route.ts` `POST` handler for `personal-service` Telegram HTML formatting, XSS escaping, and `redactedLeadLog()` masking with empty email.
- **`F2` & `M1` (LOW — `onlineOnlyNotice` & `resolveEffectiveServiceStatus` test)**: **RESOLVED** — added `onlineOnlyNotice` and pure `resolveEffectiveServiceStatus()` to `contracts/service-schema.ts`, `T001`, `T003`, `T006`, and 4-case unit test (`TC-005`) in `T009`.

## Coverage Summary

| Requirement Key | Has Task? | Task IDs | Test Cases (`qa/rtm-matrix.md`) |
|---|---|---|---|
| `FR-001` personal-hub-homepage-composition | Yes | T006, T007 | `TC-001`, `TC-002`, `TC-026`, `UAT-01` |
| `FR-002` zod-validated-personal-services-catalog | Yes | T001, T003, T009 | `TC-003`, `TC-004` |
| `FR-003` interactive-filter-and-availability-states | Yes | T001, T006, T009 | `TC-005`, `TC-006`, `TC-007` |
| `FR-004` armenian-hy-locale-support | Yes | T002, T007, T009 | `TC-008`, `TC-009`, `TC-010`, `UAT-02` |
| `FR-005` dual-action-per-service-card | Yes | T001, T006, T007, T009 | `TC-011`, `TC-012`, `UAT-03` |
| `FR-006` dual-tab-contact-intake | Yes | T007, T008 | `TC-013`, `TC-021`, `TC-026`, `UAT-03`, `UAT-04` |
| `FR-007` backward-compatible-api-lead-refinement | Yes | T002, T004, T008 | `TC-014..TC-020`, `EC-01`, `UAT-03`, `UAT-04` |
| `FR-008` brand-isolation-has-personal-services | Yes | T001, T007, T010 | `TC-022` (Gate V8.3) |
| `FR-009` seo-offer-catalog-service-json-ld | Yes | T005, T009 | `TC-023` (Gate V8.2) |
| `FR-010` legal-tax-separation-notice | Yes | T003, T006, T010 | `TC-024` (Gate V8.2) |
| `FR-011` navigation-and-footer-sync | Yes | T002, T007 | `TC-025` |
| `NFR-001` build-and-unit-test-integrity | Yes | T008, T009, T011 | `TC-027` |
| `NFR-002` performance-static-bundle-budget | Yes | T006, T011 | `TC-028` |
| `NFR-003` zero-new-runtime-deps-and-ai | Yes | T001, T011 | `TC-028` |
| `NFR-004` gate-v3-refresh-and-gate-v8 | Yes | T010, T011 | `TC-022`, `TC-024`, `TC-027` |
| `NFR-005` accessibility-and-mobile-ergonomics | Yes | T006, T007, T011 | `TC-026` |

## Constitution Alignment Issues

- **Principle XII (QA Contour — RTM & Risk ≥ 20)**: **PASS** — 100% FR/NFR traced to `TC-001..TC-028`; FR-007 Risk 20 has full Decision Table + State Transition Machine + Exploratory Charter (`EC-01`) + UAT (`UAT-03`, `UAT-04`).
- **Principle XII.4 (Evidence-Backed Completion)**: **PASS** (pre-implementation; all 11 tasks `[ ]`).
- **Principle VII-B (Business Plan Alignment)**: Pending external repo sync **`H1`** (`undreplans/docs/projects/underundre/business-plan.md` v20.3 → v20.4).
- **Agent Routing (Pass G)**: **PASS** — single-arrow DAG, 0 cycles, 0 orphans, 0 shared-file conflicts, `[SEC]`/`[E2E]` strictly downstream of implementation.

## Commercial / Business Plan Alignment

- **Plan files loaded**: external `business-plan.md` (v20.3) + in-repo `specs/010-personal-hub-yerevan-services/business-plan-delta.md` (ready-to-apply v20.4 amendment).
- **Focus / hard laws checked**: v20.3 sterile B2B floor vs founder's explicit Personal Hub pivot (2026-12-12); legal/tax separation (`FR-010`) cleanly isolates `NACE 62.01` / `HO-499-N` from private AMD services.
- **Findings**: **H1 (CRITICAL — external repo sync only)** until the v20.4 row in `business-plan-delta.md` is pasted into `undreplans/docs/projects/underundre/business-plan.md` or explicitly overridden by founder.

## Unmapped Tasks

- None (11/11 tasks mapped; 28/28 test cases mapped).

## Metrics

- Total Requirements: 16 (11 FR + 5 NFR)
- Total Tasks: 11
- Total Test Cases: 28 (`TC-001..TC-028`) + 4 UAT (`UAT-01..UAT-04`) + 1 Exploratory Charter (`EC-01`)
- Coverage % (requirements with ≥1 task & ≥1 TC): 100%
- Ambiguity count: 0
- Duplication count: 0
- CRITICAL count: 1 (`H1` — external `undreplans` repo sync only; 0 in-repo blockers)
- HIGH count: 0
- MEDIUM count: 0
- LOW count: 1 (`G1`)

## VERDICT

```yaml
verdict: CRITICAL
reviewer: analyze
reviewed_at: 2026-12-12T08:04:00-08:00
commit: working-tree
critical_count: 1
high_count: 0
medium_count: 0
low_count: 1
notes: "All in-repo spec/plan/tasks/QA checks PASS (0 in-repo CRITICAL/HIGH/MEDIUM). Only external undreplans business-plan.md v20.4 sync (H1) remains — apply business-plan-delta.md or proceed with founder --override."
```
