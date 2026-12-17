const TELEGRAM_HOSTS = new Set(["t.me", "www.t.me", "telegram.me", "www.telegram.me"]);
const WHATSAPP_HOSTS = new Set(["wa.me", "www.wa.me", "api.whatsapp.com"]);

/**
 * Builds a strict https:// pre-filled Telegram deep link.
 * Rejects javascript:, data:, http:, or untrusted hosts by returning null.
 */
export function buildTelegramPrefillUrl(
  baseUrlOrHandle: string | undefined | null,
  text: string,
): string | null {
  const raw = (baseUrlOrHandle ?? "").trim();
  const message = text.trim();
  if (!raw || !message) return null;

  let baseUrl: string | null = null;

  if (raw.startsWith("@")) {
    const handle = raw.slice(1);
    if (/^[a-zA-Z0-9_]{3,64}$/.test(handle)) {
      baseUrl = `https://t.me/${handle}`;
    }
  } else if (/^[a-zA-Z0-9_]{3,64}$/.test(raw)) {
    baseUrl = `https://t.me/${raw}`;
  } else {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "https:" && TELEGRAM_HOSTS.has(parsed.hostname.toLowerCase())) {
        const cleanPath = parsed.pathname.replace(/\/+$/, "");
        if (cleanPath && cleanPath !== "/") {
          baseUrl = `${parsed.origin}${cleanPath}`;
        }
      }
    } catch {
      return null;
    }
  }

  if (!baseUrl) return null;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a strict https:// pre-filled WhatsApp deep link.
 * Accepts https://wa.me/<digits>, https://api.whatsapp.com/send?phone=<digits>, or raw phone numbers.
 * Rejects unsafe schemes and unknown hosts by returning null.
 */
export function buildWhatsAppPrefillUrl(
  baseUrlOrPhone: string | undefined | null,
  text: string,
): string | null {
  const raw = (baseUrlOrPhone ?? "").trim();
  const message = text.trim();
  if (!raw || !message) return null;

  if (/^\+?[\d\s()-]{7,20}$/.test(raw)) {
    const digits = raw.replace(/\D/g, "");
    if (digits.length >= 7 && digits.length <= 15) {
      return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
    }
    return null;
  }

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();
    if (!WHATSAPP_HOSTS.has(host)) return null;

    if (host === "api.whatsapp.com") {
      const phone = parsed.searchParams.get("phone")?.replace(/\D/g, "") ?? "";
      if (phone.length < 7 || phone.length > 15) return null;
      return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
    }

    const digits = parsed.pathname.replace(/\//g, "").replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) return null;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  } catch {
    return null;
  }
}
