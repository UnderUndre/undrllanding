# Business Plan Amendment Delta: v20.3 → v20.4 (Personal Hub Pivot)

**Target Document**: `undreplans/docs/projects/underundre/business-plan.md` (currently v20.3)
**Triggered By**: `specs/010-personal-hub-yerevan-services/spec.md` (Founder directive, 2026-12-12)
**SpecKit Pass H Status**: **REQUIRED BEFORE IMPLEMENTATION** — resolves commercial drift between v20.3 sterile-B2B law and the conscious Personal Hub pivot on `underundre.com/`.

---

## Summary of Approved Commercial Deltas

| Area | Business Plan v20.3 | Approved Amendment v20.4 | Rationale |
|---|---|---|---|
| **Site Surface (`underundre.com/`)** | Sterile B2B International Engineering Bureau only (no micro-services, no B2C/local copy). | **Two-Track Personal Hub («Личный хаб Андрея»)**: Track 1 preserves B2B Engineering (`$350` Discovery, `$3,500` FOSS Office, `$4,900–$8,900+` Blueprints); Track 2 adds 6 personal digital & local Yerevan services on the same domain with visual and legal separation. | Conscious founder strategic decision (2026-12-12) to unify personal brand and monetize immediate local/digital demand in Yerevan alongside B2B pipeline. |
| **Price Floors & Billing Model** | Strict `$350–$490` entry floor; *"Ноль почасовой оплаты / Fixed-Price Product Ladder"* globally. | **Track-scoped floors**: Track 1 B2B keeps `$350` Discovery floor, No-Go Floor `≤$6k/yr`, and zero hourly billing. Track 2 Personal Hub introduces transparent micro-builds (`from $100`), hourly tutoring (`$25/h`), fixed PC/shawarma/moped tariffs, and minivan hourly/suburban tiers. | Prevents conflating B2B architectural consulting with personal/local services while keeping explicit `$100` micro-build scope caps so Track 1 `$350` Discovery remains differentiated. |
| **Legal, Escrow & Tax Contour** | Single contour: Armenia LLC 1% High-Tech (`HO-499-N` / `NACE 62.01`) + Upwork Direct Contracts Escrow (`5%`). | **Dual Legal/Settlement Contour**: Track 1 B2B remains under `NACE 62.01` + Upwork/Stripe Escrow. Track 2 non-software/offline Yerevan services MUST NOT be invoiced under `NACE 62.01` / 1% High-Tech IT status or Upwork Escrow; settled privately in AMD (or agreed equivalent) with explicit on-page disclaimer. | Preserves Armenia `HO-499-N` 1% High-Tech tax compliance and prevents invalid `Split-IP` / `NACE 62.01` claims on non-IT local services. |
| **Intake Hydraulics** | Single v20.2b Duplex B2B form (mandatory Work Email + Gate 1–6 + TDABC Odometer). | **Dual-Tab `#contact`**: Tab 1 keeps v20.2b Duplex untouched for B2B leads; Tab 2 adds low-friction personal/local intake (Telegram/WhatsApp handle or phone without mandatory email) + direct pre-filled messenger buttons per service card. | Eliminates B2C/Yerevan form abandonment while keeping B2B lead telemetry (`?ref=`, `?persona=`, TDABC) 100% intact. |
| **WIP / Capacity Governance** | `active_sprints ≤ 2` (Little's Law). | Retains `active_sprints ≤ 2` for Track 1; adds `globalOfflineStatus` & per-service `status: "available" | "busy" | "paused"` toggle in `services.json` so offline Yerevan slots can be paused during active B2B sprints. | Prevents personal offline bookings from starving high-margin B2B delivery SLAs. |

---

## Action Required in `undreplans` Repo

Before running final external reviews / release on `010-personal-hub-yerevan-services`, paste the following row into `§ 0. История Изменений` of `undreplans/docs/projects/underundre/business-plan.md` and bump version to **v20.4**:

```markdown
| **v20.4** | 12.12.2026 | **Two-Track Personal Hub Pivot (`underundre.com/`):**<br>1. Главная `underundre.com/` переведена в двухтрековый личный хаб Андрея: Track 1 сохраняет B2B-бюро (`$350` Discovery / `$3,500` FOSS Office / `$4.9k–$8.9k+` Blueprints, NACE 62.01, Upwork Escrow), Track 2 добавляет 6 личных/локальных услуг (Сайты и TG-боты от `$100`, репетиторство `$25/ч` по 8 предметам, ПК подбор/сборка/диагностика, мастер-класс по шаурме `$25/$35`, курьер на мопеде, перевозки/грузчик на минивэне) с локалью `HY`.<br>2. **Юридико-налоговая изоляция:** Track 2 не биллится по `HO-499-N` / `NACE 62.01` и не использует Upwork Escrow; оффлайн-услуги в Ереване рассчитываются в частном порядке в AMD.<br>3. **Dual-Tab Intake & Capacity Switch:** короткая заявка без обязательного email + прямые TG/WA кнопки и флаг `globalOfflineStatus` для паузы оффлайн-слотов во время B2B-спринтов. | Осознанный пивот основателя (`specs/010-personal-hub-yerevan-services`) |
```
