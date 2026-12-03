"use client";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

export default function ContactForm({ ready = false }: { ready?: boolean }) {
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
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)), signal: AbortSignal.timeout(15000) });
      const result = await response.json() as { error?: string; ok?: boolean };
      if (!response.ok || result.ok !== true) throw new Error(result.error || "Versturen lukt nu niet. Probeer het later opnieuw of mail me rechtstreeks.");
      setStatus({ ok: true, message: "Bedankt! Je bericht is verstuurd. Ik mail je terug." });
      form.reset();
    } catch (error) {
      setStatus({ ok: false, message: error instanceof Error && error.name !== "TimeoutError" && error.name !== "TypeError" ? error.message : "Versturen lukt nu niet. Probeer het later opnieuw of mail me rechtstreeks." });
    } finally { sending.current = false; setPending(false); }
  }
  return <form className="contact-form" onSubmit={submit} aria-busy={pending}>
    <label htmlFor="email">Je e-mailadres</label><input id="email" name="email" type="email" autoComplete="email" placeholder="jij@voorbeeld.nl" required maxLength={254} />
    <label htmlFor="message">Je bericht</label><textarea id="message" name="message" placeholder="Vertel iets over je dier en je wensen, of stel je vraag…" required maxLength={5000} rows={5} />
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Laat dit veld leeg</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
    <p className="privacy-note">Je gegevens worden gebruikt om je bericht te beantwoorden.</p>
    <button className="button" type="submit" disabled={pending}>{pending ? "Bezig met versturen…" : "Verzenden"}</button>
    <div className={`form-status ${status?.ok ? "success" : ""}`} role="status" aria-live="polite">{status?.message}</div>
    {!ready && <p className="preview-note">Preview: mailverzending is nog niet geactiveerd.</p>}
  </form>;
}
