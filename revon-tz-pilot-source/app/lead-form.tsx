"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-1.5 block w-full rounded-xl border border-[#d9d4ca] bg-[#faf8f4] px-4 py-3 text-[15px] font-medium text-[#1c1c1c] placeholder:text-[#8a8a8a] outline-none transition focus:border-[#0d0d0d] focus:bg-white focus:ring-3 focus:ring-[#e0a83a]/30";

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
        setError(json.error ?? "Something went wrong. Please try again, or email sales@revonglobal.com.");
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
        className="rounded-3xl border-2 border-[#0d0d0d] bg-white p-7 text-left text-[#1c1c1c] sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#e0a83a] text-[20px] font-black text-[#241804]">
          ✓
        </div>
        <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a8a8a]">
          Pilot Application Received
        </p>
        <h3 className="mt-2 text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-[#0d0d0d] sm:text-[30px]">
          Thank you{firstName ? `, ${firstName}` : ""}. Your free Tanzania pilot spot is saved.
        </h3>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#444]">
          Revon Global has received your application. Keep an eye on your email and
          WhatsApp. We will send your free training access, private Tanzania WhatsApp community invite, and next steps
          shortly.
        </p>
        <div className="mt-7 flex flex-col gap-3 border-t border-[#ececec] pt-6 text-[14px] font-bold sm:flex-row sm:items-center sm:gap-6">
          <a
            href="https://revonglobal.com"
            className="inline-flex items-center gap-1.5 text-[#1c1c1c] underline decoration-[#e0a83a] decoration-2 underline-offset-4 hover:text-[#a46a30]"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore revonglobal.com
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="mailto:sales@revonglobal.com"
            className="text-[#555] underline-offset-4 hover:text-[#1c1c1c] hover:underline"
          >
            Questions? sales@revonglobal.com
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl bg-white p-6 text-left text-[#1c1c1c] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] sm:p-9"
      noValidate
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ececec] pb-5">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a8a]">
            Step 01 · 60-Second Application
          </p>
          <h3 className="mt-1 text-[20px] font-extrabold tracking-tight text-[#0d0d0d] sm:text-[22px]">
            Claim Your Free Tanzania Pilot Spot
          </h3>
        </div>
        <span className="shrink-0 rounded-full bg-[#0d0d0d] px-3.5 py-1 text-[12px] font-extrabold uppercase tracking-wider text-white">
          FREE ($0)
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-[13.5px] font-extrabold text-[#1c1c1c]">
            Full name <span className="text-[#a46a30]">*</span>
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
          <label htmlFor="email" className="block text-[13.5px] font-extrabold text-[#1c1c1c]">
            Email address <span className="text-[#a46a30]">*</span>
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

      <div className="mt-4">
        <label htmlFor="whatsapp" className="block text-[13.5px] font-extrabold text-[#1c1c1c]">
          WhatsApp number <span className="font-semibold text-[#8a8a8a]">(for private Tanzania community invite)</span>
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

      <div className="mt-4">
        <label htmlFor="storeOrNiche" className="block text-[13.5px] font-extrabold text-[#1c1c1c]">
          Your niche, idea, or current store/page <span className="text-[#a46a30]">*</span>
        </label>
        <input
          id="storeOrNiche"
          name="storeOrNiche"
          type="text"
          required
          maxLength={300}
          placeholder="e.g. Beginner — want to sell beauty or phone accessories on Instagram & WhatsApp"
          className={inputClass}
        />
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e5e1d8] bg-[#f6f4ef] px-4 py-3.5 text-[14px] leading-snug text-[#333] transition has-[:checked]:border-[#0d0d0d] has-[:checked]:bg-[#faf6ec] hover:border-[#d9d4ca]">
        <input
          type="checkbox"
          name="confirm"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#0d0d0d]"
        />
        <span>
          <b className="font-extrabold text-[#1c1c1c]">I&apos;m based in Tanzania</b> and happy to test{" "}
          <span className="font-bold text-[#1c1c1c]">Revon Global</span> and share an honest review once I see real
          results. <span className="text-[#a46a30]">*</span>
        </span>
      </label>

      {/* Honeypot field for bots; hidden from people. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p
          className="mt-4 rounded-xl border border-[#b3402a]/30 bg-[#f6e3dd] px-4 py-3 text-[14px] font-semibold text-[#7f2b1a]"
          role="alert"
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#e0a83a] px-6 py-4 text-center text-[16px] font-extrabold text-[#241804] shadow-[0_14px_30px_-10px_rgba(224,168,58,0.65)] transition hover:bg-[#e8b54f] focus:outline-none focus:ring-3 focus:ring-[#e0a83a]/50 disabled:cursor-not-allowed disabled:opacity-60 sm:text-[17px]"
        >
          <span>{status === "submitting" ? "Submitting Your Application…" : "JOIN THE FREE TANZANIA PILOT"}</span>
          {status !== "submitting" && <span aria-hidden="true">→</span>}
        </button>
        <p className="text-center text-[12.5px] font-semibold text-[#8a8a8a]">
          100% Free ($0) · No card required · Zero upfront stock needed · Tanzania only
        </p>
      </div>
    </form>
  );
}
