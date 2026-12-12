# Data Model: 010-personal-hub-yerevan-services

**Date**: 2026-12-12 | **Storage**: Static JSON (build-time validated via Zod) + stateless `/api/lead` JSON payload

## 1. `LocalizedText` & `TrilingualText`

```ts
// Extended shared primitive in lib/schemas/content-schema.ts (backward-compatible)
export interface LocalizedText {
  ru: string;
  en: string;
  uk?: string;
  hy?: string; // NEW: Armenian (optional globally; required on Track 2 services)
}

// Strict trilingual primitive in lib/schemas/service-schema.ts (Track 2 catalog)
export interface TrilingualText {
  ru: string; // min(1)
  en: string; // min(1)
  hy: string; // min(1) — enforced by Zod + Gate V8.1
}
```

## 2. `PersonalServicesData` (`projects/underundre/data/services.json`)

```ts
export type ServiceMode = "online" | "offline_yerevan";
export type ServiceStatus = "available" | "busy" | "paused";

export interface ServiceTier {
  label: TrilingualText;      // e.g. "Turnkey (ingredients for 4 shawarmas included)"
  priceDisplay: string;       // e.g. "$35"
  amdApprox?: string;         // e.g. "~14,000 AMD"
  note?: TrilingualText;      // optional short clarifier
}

export interface PersonalServiceItem {
  id: string;                             // kebab-case unique slug (6 items)
  modes: ServiceMode[];                   // non-empty array: ["online"], ["offline_yerevan"], or both
  status: ServiceStatus;                  // "available" | "busy" | "paused"
  badge: TrilingualText;                  // e.g. "Yerevan · Minivan"
  title: TrilingualText;                  // service name
  subtitle: TrilingualText;               // 1-2 sentence value proposition
  priceDisplay: string;                   // headline price, e.g. "from $100", "$25/h", "$20–$25"
  amdApprox?: string;                     // e.g. "~10,000 AMD" (for Yerevan-applicable services)
  durationOrTurnaround: TrilingualText;   // e.g. "45–60 min" / "1–5 days"
  tiers?: ServiceTier[];                  // optional structured sub-tariffs (PC, Shawarma, Minivan, Moped)
  inclusions: TrilingualText[];           // min(1): what is included / subjects covered
  rulesAndLimits: TrilingualText[];       // min(1): explicit scope caps, weight/cargo/cancellation/allergen guardrails
  prefillMessage: TrilingualText;         // pre-filled message for Telegram / WhatsApp deep links
}

export interface PersonalServicesData {
  globalOfflineStatus: ServiceStatus;     // master switch to pause all offline_yerevan services at once
  sectionBadge: TrilingualText;
  sectionTitle: TrilingualText;
  sectionSubtitle: TrilingualText;
  currencyDisclaimer: TrilingualText;     // USD reference + AMD offline settlement note
  legalSeparationNote: TrilingualText;    // explicit non-NACE-62.01 / non-Upwork-Escrow disclaimer (FR-010)
  services: PersonalServiceItem[];        // min(1), unique `id` invariant (6 initial items)
}
```

### Canonical Service Slugs (Initial 6 Items)
1. `web-and-tg-bots` — `modes: ["online"]`
2. `school-tutoring` — `modes: ["online", "offline_yerevan"]`
3. `pc-build-diagnostics` — `modes: ["online", "offline_yerevan"]`
4. `shawarma-masterclass` — `modes: ["offline_yerevan"]`
5. `moped-grocery-courier` — `modes: ["offline_yerevan"]`
6. `minivan-moving-loader` — `modes: ["offline_yerevan"]`

## 3. Effective Availability State Machine

```text
effectiveStatus(service, globalOfflineStatus):
  if service.status === "paused" -> "paused"
  if service.modes.every(m => m === "offline_yerevan") && globalOfflineStatus === "paused" -> "paused"
  if service.status === "busy" -> "busy"
  if service.modes.includes("offline_yerevan") && globalOfflineStatus === "busy" -> "busy"
  else -> "available"
```
*(Hybrid services like `school-tutoring` and `pc-build-diagnostics` remain `"available"` for online delivery even when `globalOfflineStatus === "paused"`, showing a subtle "Online only right now" note.)*

## 4. `PersonalServiceLeadPayload` (`POST /api/lead`)

```ts
export interface PersonalServiceLeadPayload {
  email?: string;                     // optional ("" allowed when contact.trim().length >= 3)
  contact: string;                    // Telegram @handle, WhatsApp/phone, or email (min 3 chars when email empty)
  topic: "personal-service";
  message: string;                    // 3..2000 chars user brief / auto-structured summary
  metadata: {
    sourceComponent: "personal-hub";
    serviceId: string;                // one of the 6 slugs (or "general-personal")
    serviceCategory: "online" | "offline_yerevan" | "hybrid";
    channelType: "telegram" | "whatsapp" | "phone" | "email";
    district?: string;                // Yerevan district (optional, omitted if empty)
    lang: "ru" | "en" | "hy";
    referral?: string;                // composed from spec 007 if present
    persona?: string;                 // composed from spec 009 if present
  }; // max 8 keys (strictly <= 20-key bound of spec 005)
}
```

## 5. `ProjectConfig` Extension (`lib/project-config.ts`)

```ts
export interface ProjectConfig {
  // ...existing fields...
  /** Personal Hub & local Yerevan services catalog enabled (spec 010 FR-008) */
  hasPersonalServices?: boolean;
}
```
