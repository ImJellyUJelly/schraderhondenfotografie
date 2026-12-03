const GENERIC_ERROR = "Versturen lukt nu niet. Probeer het later opnieuw of mail me rechtstreeks.";
const NOT_READY = "Mailverzending is nog niet geactiveerd. Mail me voorlopig rechtstreeks via jelleschrader@gmail.com.";

/** @param {Record<string, string | undefined>} config */
export function mailReady(config) {
  return Boolean(config.RESEND_API_KEY && config.MAIL_FROM);
}

/**
 * The in-memory throttle is best effort per Worker isolate, not a global quota.
 * No message or email data is retained here or logged.
 * @param {{fetcher?: typeof fetch, now?: () => number}} options
 */
export function createContactHandler({ fetcher = fetch, now = Date.now } = {}) {
  /** @type {Map<string, {count: number, until: number}>} */
  const attempts = new Map();
  /** @param {Request} request @param {Record<string, string | undefined>} config */
  return async function contact(request, config) {
    const reply = (/** @type {number} */ status, /** @type {Record<string, unknown>} */ data) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
    if (request.method !== "POST") return reply(405, { error: "Gebruik het contactformulier om een bericht te versturen." });
    if (request.headers.get("origin") !== new URL(request.url).origin) return reply(403, { error: "Verstuur je bericht via het formulier op de website." });
    if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, { error: "Ongeldig berichtformaat." });
    const ip = request.headers.get("cf-connecting-ip") || "local";
    const time = now();
    for (const [key, value] of attempts) if (value.until <= time) attempts.delete(key);
    const previous = attempts.get(ip);
    if (previous && previous.count >= 5) return reply(429, { error: "Je hebt meerdere berichten verstuurd. Wacht een minuut en probeer het opnieuw." });
    if (!previous && attempts.size >= 10000) return reply(429, { error: "Het is even druk. Probeer het over een minuut opnieuw." });
    attempts.set(ip, { count: (previous?.count || 0) + 1, until: previous?.until || time + 60000 });
    let payload;
    try {
      const reader = request.body?.getReader();
      if (!reader) return reply(400, { error: "Vul je e-mailadres en bericht in." });
      let text = "", size = 0;
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 24000) { await reader.cancel(); return reply(413, { error: "Je bericht is te lang." }); }
        text += decoder.decode(value, { stream: true });
      }
      payload = JSON.parse(text + decoder.decode());
    } catch { return reply(400, { error: "Je bericht kon niet worden gelezen. Probeer het opnieuw." }); }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return reply(400, { error: "Vul je e-mailadres en bericht in." });
    if (payload.website) return reply(400, { error: "Je bericht kon niet worden verstuurd." });
    const email = typeof payload.email === "string" ? payload.email.trim() : "";
    const message = typeof payload.message === "string" ? payload.message.trim() : "";
    if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return reply(400, { error: "Vul een geldig e-mailadres in." });
    if (!message || message.length > 5000) return reply(400, { error: "Vul een bericht in van maximaal 5000 tekens." });
    if (!mailReady(config)) return reply(503, { error: NOT_READY });
    try {
      const response = await fetcher("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${config.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: config.MAIL_FROM, to: ["jelleschrader@gmail.com"], reply_to: email, subject: "Nieuwe aanvraag via Schräder Fotografie", text: `E-mailadres: ${email}\n\n${message}` }),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return reply(502, { error: GENERIC_ERROR });
      const result = await response.json();
      if (!result.id) return reply(502, { error: GENERIC_ERROR });
      return reply(200, { ok: true });
    } catch { return reply(502, { error: GENERIC_ERROR }); }
  };
}
