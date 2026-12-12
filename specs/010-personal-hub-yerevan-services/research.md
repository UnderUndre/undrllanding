# Research & Technical Findings: 010-personal-hub-yerevan-services

**Date**: 2026-12-12 | **Feature**: `010-personal-hub-yerevan-services`

## R-01: Existing Multi-Locale Plumbing (`lib/i18n.ts` & `HeaderNav`)
- **Finding**: `components/header-nav.tsx` (lines 55–61) already reads `config.supportedLocales ?? ["ru", "en"]` and cycles through them dynamically (`toggleLang()`). Adding `"hy"` to `underundreBrand.supportedLocales` requires zero brand hardcoding in `HeaderNav`.
- **Gap identified**: `context/lang-context.tsx` (line 27) hardcodes `if (saved === "ru" || saved === "en" || saved === "uk")` and line 38 indexes `translations[lang][key]` without guarding missing keys in secondary locales.
- **Resolution**: Update `LangProvider` to validate `saved` against `["ru", "en", "uk", "hy"]` (intersected with `config.supportedLocales` so `hy` never activates on `undreading`), and add `hy` dictionary in `lib/i18n.ts` with fallback `translations[lang]?.[key] || translations["en"][key] || translations["ru"][key] || key`.

## R-02: `/api/lead` Schema Backward Compatibility (`lib/schemas/content-schema.ts` & `app/api/lead/route.ts`)
- **Finding**: `GenericLeadSubmissionSchema` currently enforces `email: z.string().trim().email().max(255)` unconditionally. Existing consumers:
  - Track 1 B2B (`cta-underundre.tsx`): always sends valid `email` + `contact`.
  - Undreading waitlist (`waitlist-content.tsx`): always sends valid `email` + `contact: ""`.
- **Gap identified**: Local Yerevan clients (minivan moving, moped courier, shawarma masterclass) frequently communicate strictly via Telegram handle (`@username`) or Armenian phone number (`+374...`) without entering an email.
- **Resolution**: Refine `email` to accept `""` or a valid email, and add schema-level `.refine((data) => data.email.length > 0 || data.contact.trim().length >= 3, { path: ["contact"], message: "Provide a valid email or contact handle (at least 3 characters)" })`. In `app/api/lead/route.ts`, update `redactedLeadLog()` to handle empty email safely (`lead.email ? maskEmail(lead.email) : "(none)"`) and format Telegram message header dynamically (`[NEW PERSONAL / YEREVAN INQUIRY]` when `lead.topic === "personal-service"`, else `[NEW LEAD — DUPLEX PROTOCOL]`).

## R-03: Pre-Filled Telegram & WhatsApp Deep Links
- **Finding**: `https://t.me/<username>?text=<url-encoded>` is officially supported across Telegram mobile (iOS/Android), desktop, and web clients (since Telegram 9.x). `https://wa.me/<e164-digits>?text=<url-encoded>` is the official WhatsApp Click-to-Chat format.
- **Security constraint**: Strip trailing slashes and validate base URL via `new URL()` (`https:` only, host in `t.me` / `telegram.me` / `wa.me` / `api.whatsapp.com`); encode text strictly with `encodeURIComponent()` to prevent query-parameter injection.

## R-04: Armenian (`hy`) Font Rendering & Bundle Budget
- **Finding**: `app/layout.tsx` loads `Geist` (`latin` subset only). Modern macOS, Windows, iOS, and Android ship built-in system Armenian fonts (Mshtakan / Noto Sans Armenian / Sylfaen) that automatically act as glyph fallback for Unicode range `U+0530–U+058F` without downloading extra webfont payloads (`0 KB` font overhead, `CLS = 0`).
- **Verification**: Visually confirm Armenian text legibility in browser QA during implementation.

## R-05: Structured Data (`OfferCatalog` / `Service`) & `<`-Escaping
- **Finding**: `lib/seo/build-json-ld.ts` builds pure JSON objects and `lib/seo/json-ld.tsx` serializes them with `.replace(/</g, "\u003c")`.
- **Resolution**: Extend `inLanguage` map with `hy: "hy-AM"` and add `buildServicesJsonLd(slug)` returning a Schema.org `OfferCatalog` whose `itemListElement` items are `Offer` wrapping `Service` with `areaServed` (`"Yerevan, Armenia"` or `["Worldwide", "Yerevan, Armenia"]` based on `modes`).

## R-06: Spikes & Prototype Disposal
- No exploratory runtime spikes are required for this feature; all patterns reuse proven static JSON + Zod + `/api/lead` primitives already in production in specs 003–009.
