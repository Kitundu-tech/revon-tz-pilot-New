"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-1.5 block w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-ink-muted/70 outline-none transition focus:border-accent focus:bg-white focus:ring-3 focus:ring-accent/15";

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
      <div
        className="rounded-2xl border border-accent/25 bg-surface p-7 shadow-sm sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-tint text-accent">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">Application Received</p>
        <h3 className="mt-2 font-serif text-2xl leading-snug text-ink sm:text-3xl">
          Asante{firstName ? `, ${firstName}` : ""}. Your free pilot spot is saved.
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          Dr Boaz&apos;s onboarding team has received your application. Keep an eye on your email and WhatsApp—we&apos;ll
          send your training access, private Tanzania WhatsApp community invite, and next steps shortly.
        </p>
        <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 text-sm sm:flex-row sm:items-center sm:gap-6">
          <a
            href="https://revonglobal.com"
            className="inline-flex items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore revonglobal.com
            <span aria-hidden="true">→</span>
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
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-9"
      noValidate
    >
      <div className="flex items-center justify-between gap-3 border-b border-line pb-5">
        <div>
          <h3 className="text-lg font-semibold text-ink">Free Tanzania Pilot Application</h3>
          <p className="mt-0.5 text-sm text-ink-muted">Takes under 60 seconds · Zero payment required</p>
        </div>
        <span className="shrink-0 rounded-full bg-accent-tint px-3 py-1 text-xs font-semibold text-accent-dark">
          100% Free
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            placeholder="e.g. Amina Hassan"
            className={inputClass}
          />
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
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="whatsapp" className="block text-sm font-medium text-ink">
          WhatsApp number <span className="font-normal text-ink-muted">(for Tanzania community invite)</span>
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

      <div className="mt-5">
        <label htmlFor="storeOrNiche" className="block text-sm font-medium text-ink">
          What do you want to sell, or your current page/store? <span className="text-accent">*</span>
        </label>
        <input
          id="storeOrNiche"
          name="storeOrNiche"
          type="text"
          required
          maxLength={300}
          placeholder="e.g. New to dropshipping — beauty & accessories on Instagram/WhatsApp"
          className={inputClass}
        />
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3.5 text-sm leading-relaxed text-ink transition has-[:checked]:border-accent has-[:checked]:bg-accent-tint/70 hover:border-line-strong">
        <input
          type="checkbox"
          name="confirm"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#0f6b4f]"
        />
        <span>
          I&apos;m based in Tanzania and happy to share an honest review of Revon Global once I see real results.{" "}
          <span className="text-accent">*</span>
        </span>
      </label>

      {/* Honeypot field for bots; hidden from people. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-dark px-6 py-3.5 text-center text-[15px] font-semibold text-white shadow-xs transition hover:bg-accent focus:outline-none focus:ring-3 focus:ring-accent/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{status === "submitting" ? "Submitting your application…" : "Apply for the Free Tanzania Pilot"}</span>
          {status !== "submitting" && <span aria-hidden="true">→</span>}
        </button>
        <p className="text-center text-xs leading-relaxed text-ink-muted">
          100% free pilot · No card or payment details required · Tanzania sellers only
        </p>
      </div>
    </form>
  );
}
