"use client";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

export default function ContactForm({ ready = false, mode = "external", endpoint }: { ready?: boolean; mode?: "external" | "netlify"; endpoint?: string }) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const sending = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    if (!ready || sending.current) { event.preventDefault(); return; }
    // External services receive a regular HTML POST and show their own confirmation.
    // This also works without JavaScript and avoids depending on provider-specific CORS.
    if (mode === "external") {
      if (String(new FormData(event.currentTarget).get("_gotcha") || "").trim()) {
        event.preventDefault();
        setStatus({ ok: false, message: "Je bericht kon niet worden verstuurd." });
      }
      return;
    }
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true; setPending(true); setStatus(null);
    try {
      if (String(data.get("website") || "").trim()) throw new Error("Je bericht kon niet worden verstuurd.");
      if (mode === "netlify") {
        const body = new URLSearchParams({ "form-name": "shoot-aanvraag", email: String(data.get("email") || "").trim(), message: String(data.get("message") || "").trim(), website: "" });
        const response = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString(), signal: AbortSignal.timeout(15000) });
        if (!response.ok) throw new Error("Versturen lukt nu niet. Probeer het later opnieuw.");
      }
      setStatus({ ok: true, message: "Bedankt! Je bericht is verstuurd. Ik mail je terug." });
      form.reset();
    } catch (error) {
      setStatus({ ok: false, message: error instanceof Error && error.name !== "TimeoutError" && error.name !== "TypeError" ? error.message : "Versturen lukt nu niet. Probeer het later opnieuw." });
    } finally { sending.current = false; setPending(false); }
  }
  return <form name="shoot-aanvraag" className="contact-form" action={mode === "external" ? endpoint : "/__forms.html"} method="POST" onSubmit={submit} aria-busy={pending}>
    <label htmlFor="email">Je e-mailadres</label><input id="email" name="email" type="email" autoComplete="email" placeholder="jij@voorbeeld.nl" required maxLength={254} />
    <label htmlFor="message">Je bericht</label><textarea id="message" name="message" placeholder="Vertel iets over je hond of puppy en je wensen, of stel je vraag…" required maxLength={5000} rows={5} />
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Laat dit veld leeg</label><input id="website" name={mode === "netlify" ? "website" : "_gotcha"} type="text" tabIndex={-1} autoComplete="off" /></div>
    <p className="privacy-note">Je gegevens worden gebruikt om je bericht te beantwoorden.</p>
    <button className="button" type="submit" disabled={pending || !ready}>{pending ? "Bezig met versturen…" : "Verzenden"}</button>
    <div className={`form-status ${status?.ok ? "success" : ""}`} role="status" aria-live="polite">{status?.message}</div>
    {!ready && <p className="preview-note">Het contactformulier is tijdelijk niet beschikbaar.</p>}
  </form>;
}
