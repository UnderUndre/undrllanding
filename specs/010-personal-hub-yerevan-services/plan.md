# Implementation Plan: 010-personal-hub-yerevan-services

**Branch**: `feature/010-personal-hub-yerevan-services` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)
**Requirements Audit**: PASS (`requirements-audit.md`, 0 violations across all 4 ISO 29148 pillars)
**Business Plan Amendment**: [business-plan-delta.md](business-plan-delta.md) (`business-plan.md` v20.3 → v20.4)

## Summary

Pivot `underundre.com/` into **Andrei's Personal Hub («Личный хаб Андрея»)** — a two-track static homepage preserving all existing Track 1 B2B Engineering sections (`SpecKit Discovery $350`, `FOSS Office $3,500`, TDABC calculator, teardowns, prompts, Upwork Escrow, NACE 62.01) while adding:
1. **Track 2 Personal & Yerevan Services Catalog (`#services`)**: 6 Zod-validated services (`web-and-tg-bots`, `school-tutoring`, `pc-build-diagnostics`, `shawarma-masterclass`, `moped-grocery-courier`, `minivan-moving-loader`) with USD + AMD pricing, multi-tier ladders, inclusions, explicit edge-case guardrails, client-side format filters (`All` / `Online` / `Yerevan Offline`), availability toggles (`available` / `busy` / `paused`), and legal/tax separation notice.
2. **Trilingual Localization Including Armenian (`RU / EN / HY`)**: Extend `Language` + `pick()` (`hy → en → ru → ""`), `LocalizedTextSchema`, `LangProvider`, `HeaderNav` cycling (`["ru", "en", "hy"]`), and complete `ru/en/hy` translations for all Track 2 content and hub chrome while keeping `undreading` isolated on `["ru", "en", "uk"]`.
3. **Zero-Friction Dual Intake**: Direct pre-filled Telegram/WhatsApp buttons per service card + dual-tab `#contact` (`B2B Engineering` untouched + `Personal & Yerevan` short form) backed by a backward-compatible refinement to `GenericLeadSubmissionSchema` (`valid(email) OR contact.length >= 3`).
4. **Structured Data & Verification Gates**: Schema.org `OfferCatalog`/`Service` JSON-LD (`areaServed`, `<`-escape), controlled Gate V3 baseline refresh, and new Gate V8 (V8.1–V8.3).

## Technical Context

**Language/Version**: TypeScript 5.7 strict, Next.js 15.1.11 App Router, React 19
**Primary Dependencies**: Existing stack only (Tailwind CSS v4, Zod v4, Vitest 3.2) — `0` new runtime dependencies (NFR-003)
**Storage**: Static JSON (`projects/underundre/data/services.json`), `localStorage` (`app_lang`, `undr.persona`, `undr.ref`), `/api/lead` stateless dispatch to Telegram/Webhook
**Testing**: `pnpm validate`, `pnpm test` (Vitest unit suite), `pnpm verify` (Gates V1–V8)
**Target Platform**: Static prerender (`○ Static`) on VPS / Docker; mobile (`375px+`) and desktop browsers
**Performance Goals**: Homepage remains `○ Static`; client JS bundle delta `≤ 12 KB` gz; `LCP ≤ 1.5 s`; `CLS = 0`
**Constraints**: Track 1 B2B zero regression (`?ref=`, `?persona=`, calculator bridge, Duplex v20.2b); `/api/lead` bounded metadata `≤ 20` keys; brand isolation (`undreading` unaffected); Armenian `hy` zero empty-string renders
**Security Surface**: Backward-compatible `/api/lead` refinement (`email` optional when `contact ≥ 3` chars), strict PII redaction in `redactedLeadLog`, HTML escaping before Telegram dispatch, `encodeURIComponent` on pre-filled messenger URLs, `http(s)` allowlist in Zod
**Database Migration Trigger**: N/A (stateless JSON + lead dispatch; no DB)

## Constitution Check

| Principle | Status | Notes |
|---|---|---|
| I Source of Truth | PASS | Schema-driven JSON in `projects/underundre/data/services.json`; zero hardcoded service data in JSX |
| IV SemVer 0.x | PASS | No package major bump |
| V Token Economy | PASS | Modular `service-schema.ts`, `service-loaders.ts`, `personal-services-section.tsx` |
| VI Cross-AI Review Gate | PENDING | Run `/speckit.analyze` after full-plan; apply `business-plan-delta.md` to `business-plan.md` v20.4 before implementation |
| VII Artifact Versioning | PASS | Spec, checklist, audit, RTM, plan, contracts, tasks versioned under `specs/010-personal-hub-yerevan-services/` |
| VII-B Business Plan Alignment | PASS (with v20.4 delta) | Conscious founder pivot documented in `business-plan-delta.md`; legal/tax boundary explicitly enforced (FR-010) |
| XII QA Contour | PASS | Preliminary RTM drafted (FR-007 Risk 20 Decision Table + State Transition + Negative tests); Gate V8 extends V1–V7 |
| XV Narrative | PASS | First-person voice («я», «I», «ես») throughout Personal Hub copy |

## Project Structure

```text
lib/i18n.ts                                         # MODIFY: Language += "hy", pick() hy→en→ru, hy translations for nav/footer/chrome
lib/schemas/content-schema.ts                       # MODIFY: LocalizedTextSchema += hy?, GenericLeadSubmissionSchema email-or-contact refinement
lib/schemas/service-schema.ts                       # NEW: TrilingualTextSchema, ServiceTierSchema, PersonalServiceItemSchema, PersonalServicesDataSchema
lib/schemas/service-loaders.ts                      # NEW: loadPersonalServicesData(slug) (server-only node:fs, slug uniqueness check)
lib/project-config.ts                               # MODIFY: ProjectConfig += hasPersonalServices?: boolean
lib/messenger-links.ts                              # NEW: pure buildTelegramPrefillUrl() & buildWhatsAppPrefillUrl() with encodeURIComponent & scheme guard
lib/seo/build-json-ld.ts                            # MODIFY: inLanguage += hy: "hy-AM", add buildServicesJsonLd(slug) (OfferCatalog/Service)
lib/seo/json-ld.tsx                                 # MODIFY: export ServicesJsonLd component (< -escaped)
context/lang-context.tsx                            # MODIFY: persist & restore "hy", safe fallback on translations[lang]
app/api/lead/route.ts                               # MODIFY: format personal-service topic cleanly, redact contact/email when email is empty
projects/underundre/data/services.json              # NEW: 6 personal & Yerevan services (RU/EN/HY, USD+AMD, tiers, inclusions, rules, status)
projects/underundre/brand.ts                        # MODIFY: hasPersonalServices: true, supportedLocales: ["ru","en","hy"], nav/footer #services link
projects/underundre/config.tsx                      # MODIFY: mount <PersonalServicesSection /> directly after <Pricing /> + <ServicesJsonLd />
projects/underundre/components/hero-underundre.tsx  # MODIFY: add subtle Track 2 quick-jump CTA to #services (Personal & Yerevan Hub)
projects/underundre/components/personal-services-section.tsx  # NEW: server wrapper loading services.json -> client view
projects/underundre/components/personal-services-view.tsx     # NEW: filterable 6-card grid, status badges, expandable rules, TG/WA + on-site bridge
projects/underundre/components/cta-underundre.tsx             # MODIFY: dual-tab #contact (B2B Duplex untouched + Personal/Yerevan short form + bridge event)
projects/underundre/locales.ts                      # MODIFY: add Personal Hub badge/subcopy hints and personal-form trilingual labels
.env.example                                        # MODIFY: declare NEXT_PUBLIC_SOCIAL_WHATSAPP=
scripts/verify-gates.mjs                            # MODIFY: add Gate V8 (V8.1 services schema/6 slugs/RU-EN-HY, V8.2 legal disclaimer, V8.3 undreading isolation)
tests/unit/service-schema.test.ts                   # NEW: PersonalServicesDataSchema + real services.json + resolveEffectiveServiceStatus + messenger URL tests
tests/unit/lead-schema.test.ts                      # MODIFY: FR-007 Decision Table + app/api/lead/route.ts POST handler formatting & PII redaction tests
tests/unit/pick.test.ts                             # MODIFY: add "hy" locale resolution & fallback tests
tests/unit/build-json-ld.test.ts                    # MODIFY: add hy-AM inLanguage & OfferCatalog/Service JSON-LD tests
specs/004-landing-template-updates/qa/baseline/index.html # REFRESH: controlled single refresh after verified Personal Hub homepage build
```

## Phase 1 Design Decisions

1. **DD-1 (Zero-Bloat Server→Client Split for `#services`)**: `personal-services-section.tsx` is a Server Component that reads and validates `projects/underundre/data/services.json` via `loadPersonalServicesData(config.slug)` (`node:fs` stays strictly server-side) and passes plain serializable props to `personal-services-view.tsx` (matching the 003/008/009 pattern).
2. **DD-2 (Cross-Section Service Pre-Selection Bridge)**: Clicking "Оставить заявку на сайте" on any service card dispatches a lightweight browser `CustomEvent("undr:personal-service-select", { detail: { serviceId } })` and smooth-scrolls to `#contact` (mirroring `undr:calculator-apply` from spec 008). `CtaUnderundre` listens to this event, activates the `personal` tab, pre-selects `serviceId`, and focuses the contact input — zero React context bloat, zero URL pollution.
3. **DD-3 (Backward-Compatible `/api/lead` Contact Invariant — FR-007)**: `GenericLeadSubmissionSchema` makes `email` optional (`z.union([z.literal(""), z.string().trim().email().max(255)]).optional().default("")`) and enforces a top-level `.refine((d) => d.email.length > 0 || d.contact.trim().length >= 3)` with explicit path `"contact"`. Result:
   - Existing B2B callers sending valid `email` + `contact` pass identically.
   - Existing waitlist callers sending valid `email` + empty `contact` pass identically.
   - New personal/Yerevan callers sending `email: ""` + `contact: "@handle"` (or `+374...`) pass cleanly.
   - Invalid non-empty email (`"not-an-email"`) still fails with HTTP 400.
   - Empty `email` AND empty/short `contact` (`< 3` chars) fails with HTTP 400.
4. **DD-4 (Armenian `hy` Translation Strategy without Bloating Bundle)**: All Track 2 service data (`services.json`), navigation chrome, footer labels, `#services` UI, and the personal intake tab ship native Armenian (`hy`). Legacy deep B2B prose (e.g., long FAQ paragraphs or teardown bodies) stays `ru/en` and safely falls back `hy → en → ru` via `pick()` and `LangContext.t()` — keeping client JS bundle delta well under `12 KB` gz while ensuring zero empty strings.
5. **DD-5 (Messenger Deep Links Derived Safely from Existing Social Config)**: `lib/messenger-links.ts` builds `https://t.me/<handle>?text=<encoded>` from `NEXT_PUBLIC_SOCIAL_TELEGRAM` (or `config.social?.telegram`) and optional `https://wa.me/<digits>?text=<encoded>` from `NEXT_PUBLIC_SOCIAL_WHATSAPP` (declared in `.env.example`, or `config.social?.whatsapp`). If WhatsApp is unconfigured, only the Telegram button + on-site button render — never a broken link.
6. **DD-6 (Homepage Placement & Visual Separation)**: `<PersonalServicesSection />` mounts directly after `<Pricing />` in `projects/underundre/config.tsx`, paired with a crisp Track 2 quick-jump anchor CTA (`#services`) in `projects/underundre/components/hero-underundre.tsx` and header `#services` nav item. This preserves Track 1 B2B narrative flow while giving Yerevan/personal visitors 1-click access above the fold.
7. **DD-7 (Gate V3 Controlled Refresh + Gate V8)**: After all code changes pass `pnpm validate && pnpm test && pnpm build:underundre && pnpm build:undreading`, refresh `specs/004-landing-template-updates/qa/baseline/index.html` once and verify Gates V1–V8 green on both brands.

## Deployment Readiness

- Pre-merge gates:
  1. `pnpm validate` (TypeScript strict, 0 errors)
  2. `pnpm test` (Vitest unit suite including FR-007 Decision Table, `service-schema`, `pick("hy")`, `build-json-ld`)
  3. `pnpm build:underundre && pnpm verify --brand underundre` (Gates V1–V8 green)
  4. `pnpm build:undreading && pnpm verify --brand undreading` (Gates V1–V8 green, zero personal-service or `hy` leakage)
- Operational rollback: `git revert` restores pre-010 state; pausing all offline Yerevan bookings requires only flipping `"globalOfflineStatus": "paused"` in `projects/underundre/data/services.json`.
