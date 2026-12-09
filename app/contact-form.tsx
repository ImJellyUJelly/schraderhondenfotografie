"use client";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

export default function ContactForm({ ready = false, mode = "email" }: { ready?: boolean; mode?: "email" | "netlify" }) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const sending = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true; setPending(true); setStatus(null);
    try {
      if (String(data.get("website") || "").trim()) throw new Error("Je bericht kon niet worden verstuurd.");
      if (mode === "netlify") {
        const body = new URLSearchParams({ "form-name": "shoot-aanvraag", email: String(data.get("email") || "").trim(), message: String(data.get("message") || "").trim(), website: "" });
        const response = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString(), signal: AbortSignal.timeout(15000) });
        if (!response.ok) throw new Error("Versturen lukt nu niet. Probeer het later opnieuw.");
      } else {
        const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)), signal: AbortSignal.timeout(15000) });
        const result = await response.json() as { error?: string; ok?: boolean };
        if (!response.ok || result.ok !== true) throw new Error(result.error || "Versturen lukt nu niet. Probeer het later opnieuw.");
      }
      setStatus({ ok: true, message: "Bedankt! Je bericht is verstuurd. Ik mail je terug." });
      form.reset();
    } catch (error) {
      setStatus({ ok: false, message: error instanceof Error && error.name !== "TimeoutError" && error.name !== "TypeError" ? error.message : "Versturen lukt nu niet. Probeer het later opnieuw." });
    } finally { sending.current = false; setPending(false); }
  }
  return <form name="shoot-aanvraag" className="contact-form" onSubmit={submit} aria-busy={pending}>
    <label htmlFor="email">Je e-mailadres</label><input id="email" name="email" type="email" autoComplete="email" placeholder="jij@voorbeeld.nl" required maxLength={254} />
    <label htmlFor="message">Je bericht</label><textarea id="message" name="message" placeholder="Vertel iets over je hond of puppy en je wensen, of stel je vraag…" required maxLength={5000} rows={5} />
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Laat dit veld leeg</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
    <p className="privacy-note">Je gegevens worden gebruikt om je bericht te beantwoorden.</p>
    <button className="button" type="submit" disabled={pending}>{pending ? "Bezig met versturen…" : "Verzenden"}</button>
    <div className={`form-status ${status?.ok ? "success" : ""}`} role="status" aria-live="polite">{status?.message}</div>
    {!ready && <p className="preview-note">Preview: mailverzending is nog niet geactiveerd.</p>}
  </form>;
}
