import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GenericLeadSubmissionSchema } from "@/lib/schemas/content-schema";
import { POST } from "@/app/api/lead/route";

const validBase = { email: "a@b.co", message: "hello there" };

describe("GenericLeadSubmissionSchema metadata bounds (S-07)", () => {
  it("accepts exactly 20 keys and 50-char keys", () => {
    const twenty = Object.fromEntries(
      Array.from({ length: 20 }, (_, i) => [`k${String(i).padStart(2, "0")}`, i])
    );
    expect(Object.keys(twenty).length).toBe(20);
    expect(GenericLeadSubmissionSchema.safeParse({ ...validBase, metadata: twenty }).success).toBe(true);

    const long50 = "k".repeat(50);
    expect(
      GenericLeadSubmissionSchema.safeParse({ ...validBase, metadata: { [long50]: 1 } }).success
    ).toBe(true);
  });

  it("rejects 21 keys and 51-char keys", () => {
    const twentyOne = Object.fromEntries(
      Array.from({ length: 21 }, (_, i) => [`k${String(i).padStart(2, "0")}`, i])
    );
    expect(Object.keys(twentyOne).length).toBe(21);
    expect(GenericLeadSubmissionSchema.safeParse({ ...validBase, metadata: twentyOne }).success).toBe(false);

    const long51 = "k".repeat(51);
    expect(
      GenericLeadSubmissionSchema.safeParse({ ...validBase, metadata: { [long51]: 1 } }).success
    ).toBe(false);
  });

  it("rejects non-finite numbers, accepts finite", () => {
    const bad = { ...validBase, metadata: { score: 1e308 * 10 } }; // Infinity
    const ok = { ...validBase, metadata: { score: 1e308 } };
    expect(GenericLeadSubmissionSchema.safeParse(bad).success).toBe(false);
    expect(GenericLeadSubmissionSchema.safeParse(ok).success).toBe(true);
  });

  it("enforces message/email caps", () => {
    expect(
      GenericLeadSubmissionSchema.safeParse({ ...validBase, message: "x".repeat(2001) }).success
    ).toBe(false);
    expect(
      GenericLeadSubmissionSchema.safeParse({ ...validBase, email: `${"a".repeat(252)}@b.co` }).success
    ).toBe(false);
  });
});

describe("FR-007 Risk-20 Decision Table (email vs contact handle)", () => {
  it("TC-014: accepts valid email with empty contact AND empty/omitted email with contact >= 3 chars", () => {
    expect(
      GenericLeadSubmissionSchema.safeParse({
        email: "founder@acme.io",
        contact: "",
        topic: "tco-audit-v20.2b",
        message: "Need audit",
      }).success
    ).toBe(true);

    expect(
      GenericLeadSubmissionSchema.safeParse({
        email: "",
        contact: "@yerevan_client",
        topic: "personal-service",
        message: "Shawarma masterclass in Kentron",
        metadata: {
          serviceId: "shawarma-masterclass",
          channelType: "telegram",
          district: "Kentron",
          lang: "hy",
          source: "personal-hub-form",
        },
      }).success
    ).toBe(true);

    expect(
      GenericLeadSubmissionSchema.safeParse({
        contact: "+37491000000",
        topic: "personal-service",
        message: "PC build for $900",
      }).success
    ).toBe(true);
  });

  it("TC-015: rejects invalid non-empty email even when contact handle is valid", () => {
    const res = GenericLeadSubmissionSchema.safeParse({
      email: "not-an-email",
      contact: "@valid_handle",
      topic: "personal-service",
      message: "Tutoring inquiry",
    });
    expect(res.success).toBe(false);
  });

  it("TC-016: rejects empty/missing email when contact is absent or < 3 chars", () => {
    expect(
      GenericLeadSubmissionSchema.safeParse({
        email: "",
        contact: "ab",
        topic: "personal-service",
        message: "Delivery request",
      }).success
    ).toBe(false);

    expect(
      GenericLeadSubmissionSchema.safeParse({
        email: "",
        contact: "   ",
        topic: "personal-service",
        message: "Delivery request",
      }).success
    ).toBe(false);
  });
});

describe("POST /api/lead personal-service dispatch & PII hygiene (TC-018..020)", () => {
  const originalEnv = { ...process.env };
  let ipCounter = 10;

  beforeEach(() => {
    ipCounter += 1;
    process.env = { ...originalEnv };
    delete process.env.TELEGRAM_BOT_TOKEN;
    delete process.env.TELEGRAM_NOTIFY_TOKEN;
    delete process.env.TELEGRAM_ALERT_CHAT_ID;
    delete process.env.TELEGRAM_CHAT_ID;
    delete process.env.TELEGRAM_NOTIFY_CHAT_ID;
    delete process.env.LEAD_WEBHOOK_URL;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  function makeReq(payload: unknown) {
    return new Request("http://localhost:3000/api/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-real-ip": `198.51.100.${ipCounter}`,
      },
      body: JSON.stringify(payload),
    });
  }

  it("TC-018: logs redacted PII with email='(none)' and contact='***' in direct fallback mode", async () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    const res = await POST(
      makeReq({
        email: "",
        contact: "@secret_user_123",
        topic: "personal-service",
        message: "Need minivan moving from Komitas",
        metadata: {
          serviceId: "minivan-moving-loader",
          channelType: "telegram",
          district: "Komitas",
        },
      })
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toMatchObject({ success: true, fallback: "direct" });

    const logged = logSpy.mock.calls.map((c) => c.join(" ")).join("\n");
    expect(logged).toContain('"email":"(none)"');
    expect(logged).toContain('"contact":"***"');
    expect(logged).not.toContain("@secret_user_123");
  });

  it("TC-019: formats [NEW PERSONAL / YEREVAN INQUIRY] and escapes HTML XSS in Telegram dispatch", async () => {
    process.env.TELEGRAM_BOT_TOKEN = "test-token";
    process.env.TELEGRAM_ALERT_CHAT_ID = "12345";

    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const res = await POST(
      makeReq({
        email: "",
        contact: "@client<script>",
        topic: "personal-service",
        message: "Need <b>tutoring</b> for grade 9",
        metadata: {
          serviceId: "school-tutoring",
          channelType: "telegram",
          district: "Arabkir",
        },
      })
    );
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    expect(body.text).toContain("[NEW PERSONAL / YEREVAN INQUIRY]");
    expect(body.text).toContain("school-tutoring");
    expect(body.text).toContain("Arabkir");
    expect(body.text).toContain("@client&lt;script&gt;");
    expect(body.text).toContain("&lt;b&gt;tutoring&lt;/b&gt;");
    expect(body.text).not.toContain("<script>");
  });

  it("TC-020: rejects invalid non-empty email via 400 and preserves B2B Duplex Telegram format", async () => {
    const badRes = await POST(
      makeReq({
        email: "bad-email",
        contact: "@valid_user",
        topic: "personal-service",
        message: "Test",
      })
    );
    expect(badRes.status).toBe(400);

    ipCounter += 1;
    process.env.TELEGRAM_BOT_TOKEN = "test-token";
    process.env.TELEGRAM_ALERT_CHAT_ID = "12345";
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const b2bRes = await POST(
      makeReq({
        email: "ceo@company.com",
        contact: "@ceo",
        topic: "tco-audit-v20.2b",
        message: "Audit brief payload",
        metadata: { role: "owner", channelType: "telegram" },
      })
    );
    expect(b2bRes.status).toBe(200);
    const body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    expect(body.text).toContain("[NEW LEAD — DUPLEX PROTOCOL]");
  });
});
