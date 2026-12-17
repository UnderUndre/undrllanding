import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  PersonalServicesDataSchema,
  resolveEffectiveServiceStatus,
} from "@/lib/schemas/service-schema";
import { loadPersonalServicesData } from "@/lib/schemas/service-loaders";
import {
  buildTelegramPrefillUrl,
  buildWhatsAppPrefillUrl,
} from "@/lib/messenger-links";

const EXPECTED_IDS = [
  "web-and-tg-bots",
  "school-tutoring",
  "pc-build-diagnostics",
  "shawarma-masterclass",
  "moped-grocery-courier",
  "minivan-moving-loader",
];

describe("PersonalServicesDataSchema & projects/underundre/data/services.json (TC-003..005)", () => {
  it("loads and validates real underundre services.json with 6 unique trilingual services", () => {
    const data = loadPersonalServicesData("underundre");
    expect(data).not.toBeNull();
    expect(data!.services).toHaveLength(6);
    expect(data!.services.map((s) => s.id)).toEqual(EXPECTED_IDS);

    for (const s of data!.services) {
      expect(s.title.ru.length).toBeGreaterThan(0);
      expect(s.title.en.length).toBeGreaterThan(0);
      expect(s.title.hy.length).toBeGreaterThan(0);
      expect(s.inclusions.length).toBeGreaterThan(0);
      expect(s.rulesAndLimits.length).toBeGreaterThan(0);
    }

    expect(data!.currencyDisclaimer.hy.length).toBeGreaterThan(0);
    expect(data!.legalSeparationNote.hy.length).toBeGreaterThan(0);
  });

  it("returns null for brands without services.json (TC-003 isolation)", () => {
    expect(loadPersonalServicesData("undreading")).toBeNull();
  });

  it("rejects duplicate ids, missing hy locale, empty rules, or non-kebab id (TC-004)", () => {
    const raw = JSON.parse(
      fs.readFileSync(
        path.join(process.cwd(), "projects", "underundre", "data", "services.json"),
        "utf-8",
      ),
    );

    const dup = structuredClone(raw);
    dup.services[1].id = dup.services[0].id;
    expect(PersonalServicesDataSchema.safeParse(dup).success).toBe(false);

    const missingHy = structuredClone(raw);
    missingHy.services[0].title.hy = "";
    expect(PersonalServicesDataSchema.safeParse(missingHy).success).toBe(false);

    const emptyRules = structuredClone(raw);
    emptyRules.services[0].rulesAndLimits = [];
    expect(PersonalServicesDataSchema.safeParse(emptyRules).success).toBe(false);

    const badId = structuredClone(raw);
    badId.services[0].id = "Web_Bots";
    expect(PersonalServicesDataSchema.safeParse(badId).success).toBe(false);
  });

  it("resolves effective service availability across per-service and global offline status (TC-005)", () => {
    // 1. Per-service paused overrides global available
    expect(
      resolveEffectiveServiceStatus(
        { modes: ["online", "offline_yerevan"], status: "paused" },
        "available",
      ),
    ).toEqual({ status: "paused", onlineOnly: false });

    // 2. Offline-only pauses when global offline Yerevan is paused
    expect(
      resolveEffectiveServiceStatus(
        { modes: ["offline_yerevan"], status: "available" },
        "paused",
      ),
    ).toEqual({ status: "paused", onlineOnly: false });

    // 3. Hybrid service stays available online-only when global offline is paused
    expect(
      resolveEffectiveServiceStatus(
        { modes: ["online", "offline_yerevan"], status: "available" },
        "paused",
      ),
    ).toEqual({ status: "available", onlineOnly: true });

    // 4. Busy propagates when service involves offline mode
    expect(
      resolveEffectiveServiceStatus(
        { modes: ["offline_yerevan"], status: "available" },
        "busy",
      ),
    ).toEqual({ status: "busy", onlineOnly: false });
  });
});

describe("messenger-links URL builder security & encoding (TC-011)", () => {
  it("builds encoded https:// Telegram links from URL or @handle", () => {
    const url = buildTelegramPrefillUrl("https://t.me/underundre", "Привет Երևան");
    expect(url).toBe(
      `https://t.me/underundre?text=${encodeURIComponent("Привет Երևան")}`,
    );
    expect(buildTelegramPrefillUrl("@underundre", "Hi!")).toBe(
      "https://t.me/underundre?text=Hi!",
    );
  });

  it("builds encoded https:// WhatsApp links from wa.me URL or phone", () => {
    expect(buildWhatsAppPrefillUrl("https://wa.me/37491000000", "Hello Yerevan")).toBe(
      "https://wa.me/37491000000?text=Hello%20Yerevan",
    );
    expect(buildWhatsAppPrefillUrl("+374 91 000 000", "Test")).toBe(
      "https://wa.me/37491000000?text=Test",
    );
  });

  it("rejects javascript:, http:, and untrusted hosts", () => {
    expect(buildTelegramPrefillUrl("javascript:alert(1)", "hi")).toBeNull();
    expect(buildTelegramPrefillUrl("http://t.me/user", "hi")).toBeNull();
    expect(buildTelegramPrefillUrl("https://evil.example/user", "hi")).toBeNull();
    expect(buildWhatsAppPrefillUrl("javascript:alert(1)", "hi")).toBeNull();
    expect(buildWhatsAppPrefillUrl("https://evil.example/1234567", "hi")).toBeNull();
    expect(buildTelegramPrefillUrl("", "hi")).toBeNull();
    expect(buildTelegramPrefillUrl("https://t.me/user", "   ")).toBeNull();
  });
});
