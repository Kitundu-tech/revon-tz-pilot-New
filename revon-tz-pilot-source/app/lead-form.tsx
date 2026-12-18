"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-2 block w-full rounded-md border border-line-strong bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15";

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [firstName, setFirstName] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      storeOrNiche: String(data.get("storeOrNiche") ?? ""),
      whatsapp: String(data.get("whatsapp") ?? ""),
      confirm: data.get("confirm") === "on",
      company: String(data.get("company") ?? ""),
    };
    if (!payload.confirm) {
      setError("Please confirm that you are based in Tanzania and happy to share an honest review if you succeed.");
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error ?? "Something went wrong. Please try again, or email drmd.136@mail.grokbot.com.");
        setStatus("error");
        return;
      }
      setFirstName(payload.name.trim().split(/\s+/)[0] ?? "");
      setStatus("success");
    } catch {
      setError("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-line bg-paper p-8 sm:p-10" role="status" aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">You&apos;re in</p>
        <h3 className="mt-3 font-serif text-2xl leading-snug text-ink sm:text-3xl">
          Thank you{firstName ? `, ${firstName}` : ""}. Your spot is saved.
        </h3>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
          We&apos;ve received your signup for the free Tanzania dropshipping training. We&apos;ll email you the training
          details, WhatsApp community access, and next steps shortly.
        </p>
        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-[15px] sm:flex-row sm:items-center sm:gap-6">
          <a
            href="https://revonglobal.com"
            className="font-medium text-accent underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse the Revon Global catalog →
          </a>
          <a
            href="mailto:drmd.136@mail.grokbot.com"
            className="text-ink-soft underline-offset-4 hover:text-ink hover:underline"
          >
            Questions? drmd.136@mail.grokbot.com
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-paper p-6 sm:p-10" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink">
            Full name <span className="text-accent">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" maxLength={120} className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink">
            Email address <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="whatsapp" className="block text-sm font-medium text-ink">
          WhatsApp number <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          placeholder="+255 7XX XXX XXX"
          className={inputClass}
        />
      </div>

      <div className="mt-6">
        <label htmlFor="storeOrNiche" className="block text-sm font-medium text-ink">
          Your experience, niche, or store link <span className="text-accent">*</span>
        </label>
        <input
          id="storeOrNiche"
          name="storeOrNiche"
          type="text"
          required
          maxLength={300}
          placeholder="e.g. “new to dropshipping” or instagram.com/yourshop"
          className={inputClass}
        />
      </div>

      <label className="mt-8 flex cursor-pointer items-start gap-3 rounded-md border border-line bg-white px-4 py-3 text-[15px] leading-relaxed text-ink transition has-[:checked]:border-accent has-[:checked]:bg-accent-tint/60 hover:border-line-strong">
        <input type="checkbox" name="confirm" required className="mt-1 h-4 w-4 shrink-0 accent-[#0f6b4f]" />
        <span>
          I&apos;m based in Tanzania and happy to share an honest review if I succeed. <span className="text-accent">*</span>
        </span>
      </label>

      {/* Honeypot field for bots; hidden from people. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center rounded-md bg-ink px-6 py-3.5 text-center text-[15px] font-medium text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:self-start"
        >
          {status === "submitting" ? "Sending…" : "Join the free Tanzania dropshipping training"}
        </button>
        <p className="text-xs leading-relaxed text-ink-muted">Free. No payment details needed. Tanzania pilot only.</p>
      </div>
    </form>
  );
}
