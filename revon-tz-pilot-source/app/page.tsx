import FaqAccordion from "./faq-accordion";
import LeadForm from "./lead-form";

const trustItems = [
  "Zero course fees",
  "China → Tanzania air freight",
  "1-on-1 coaching",
  "No inventory upfront",
];

const heroOrderPreview = [
  {
    step: "01",
    label: "Buyer pays you",
    detail: "Instagram, WhatsApp, TikTok, or your store",
    badge: "No stock needed",
  },
  {
    step: "02",
    label: "Order on Revon Global",
    detail: "Pay factory + shipping via mobile money, bank, or card",
    badge: "After you get paid",
  },
  {
    step: "03",
    label: "Factory QC photos",
    detail: "Verified China factory checked before dispatch",
    badge: "Photo proof",
  },
  {
    step: "04",
    label: "China → TZ air freight",
    detail: "Tracked delivery to Dar, Arusha, Mwanza, Dodoma & beyond",
    badge: "Live tracking",
  },
];

const journeySteps = [
  {
    n: "01",
    title: "Apply in 60 Seconds (Free)",
    body: "Share your name, email, WhatsApp number, and what you want to sell—or your current Instagram, TikTok, or store link—in the short form below.",
    deliverable: "Pilot review & onboarding email",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 12h6M9 16h4M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Join the Private Tanzania WhatsApp Community",
    body: "Accepted applicants are added to our dedicated Tanzania dropshipping WhatsApp group to learn, ask real questions, and build alongside fellow Tanzanian sellers.",
    deliverable: "Direct access to peers & pilot team",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1.1-4.3A8.5 8.5 0 1 1 21 11.5Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Free Dropshipping Training",
    body: "Learn the exact local playbook—how to pick winning products for Tanzanian buyers, set profitable margins, sell on Instagram, TikTok, WhatsApp, Shopify, or WooCommerce without holding stock, and handle customer orders smoothly.",
    deliverable: "Complete Tanzania selling playbook",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 4 3 8.5 12 13l9-4.5L12 4Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 10.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "04",
    title: "Personal 1-on-1 Coaching",
    body: "We don't leave you guessing with generic videos. We coach you 1-on-1 so you take your first real step—choosing your product, setting up your selling channel, and preparing your first real order.",
    deliverable: "Your product & sales channel live",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0" strokeLinecap="round" />
        <path d="M15.5 10.5a2.5 2.5 0 1 0 0-5M17 19a4.5 4.5 0 0 0-2.5-4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: "05",
    title: "Test Revon Global's China → Tanzania Supply Chain",
    body: "Use revonglobal.com to source from verified China factories, inspect quality-check photos before items ship, pay factory + shipping from your wallet (mobile money, bank, or card) only after your customer pays you, and ship via China → Tanzania air freight with tracking.",
    deliverable: "Verified factory sourcing & tracked air freight",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 12 20.5 7.5M12 12v9M12 12 3.5 7.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "06",
    title: "Get Results & Share Your Honest Review",
    body: "Once you test Revon Global and see real progress, share an honest review or testimonial of your experience to help fellow Tanzanian and East African sellers trust the platform.",
    deliverable: "Your honest story as East Africa expands",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const orderFlowStages = [
  {
    n: "01",
    title: "Customer pays you first",
    body: "Your buyer orders and pays you on Instagram, WhatsApp, TikTok, or your online store—at your retail price.",
  },
  {
    n: "02",
    title: "You order on Revon Global",
    body: "You place the order on revonglobal.com and pay only the factory price + shipping from your wallet via mobile money, bank, or card.",
  },
  {
    n: "03",
    title: "Verified factory + QC photos",
    body: "Revon buys directly from a verified China factory and sends you quality-check photos so you inspect the item before dispatch.",
  },
  {
    n: "04",
    title: "China → Tanzania air freight",
    body: "Your parcel ships from China to Tanzania via air freight with live tracking every step of the way.",
  },
  {
    n: "05",
    title: "Parcel delivered, profit kept",
    body: "Your customer receives their order, you keep your profit margin, and you are never stuck with unsold inventory.",
  },
];

const channels = ["Instagram", "WhatsApp", "TikTok", "Shopify", "WooCommerce", "Jumia"];
const tzCities = ["Dar es Salaam", "Arusha", "Mwanza", "Dodoma", "Zanzibar", "Nationwide TZ"];

const builtForYou = [
  "You are based in Tanzania (Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar, or anywhere nationwide).",
  "You want to start or grow an online business without risking bulk stock capital or warehouse rent.",
  "You sell—or want to start selling—on Instagram, TikTok, WhatsApp, Shopify, WooCommerce, or Jumia.",
  "You are ready to follow the steps, test real products, and share an honest review once you get results.",
];

const notForYou = [
  "You are looking for overnight get-rich-quick promises without putting in real effort.",
  "You are currently based outside Tanzania (other East African countries open right after this pilot).",
  "You are not willing to test the workflow step by step or communicate with your coach.",
];

export default function Home() {
  return (
    <>
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a
            href="https://revonglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-dark text-white shadow-xs">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z" strokeLinejoin="round" />
                <path d="M12 12 20 8.5M12 12v8M12 12 4 8.5" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-tight text-ink">Revon Global</span>
              <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                Tanzania Pilot
              </span>
            </span>
          </a>

          <nav aria-label="Section navigation" className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
            <a href="#why-free" className="transition hover:text-ink">
              Why Free
            </a>
            <a href="#how-it-works" className="transition hover:text-ink">
              6-Step Plan
            </a>
            <a href="#order-flow" className="transition hover:text-ink">
              Order Flow
            </a>
            <a href="#faq" className="transition hover:text-ink">
              FAQ
            </a>
          </nav>

          <a
            href="#apply"
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent-dark px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-accent"
          >
            Apply Free
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-accent-tint/55 via-paper to-paper">
          <div
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-accent/8 blur-3xl"
            aria-hidden="true"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-surface px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-dark shadow-2xs sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-accent-bright" aria-hidden="true" />
                Tanzania Pilot · 100% Free Training &amp; Coaching
              </p>

              <h1 className="mt-6 font-serif text-[2.2rem] font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.35rem]">
                Start dropshipping in Tanzania with zero upfront stock—guided step by step for free.
              </h1>

              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-soft sm:text-[17px]">
                Join Dr Boaz Mkumbo MD&apos;s personal Tanzania pilot, backed by{" "}
                <a
                  href="https://revonglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent-dark underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Revon Global
                </a>
                . Learn how to sell online across Tanzania while Revon handles verified China factory sourcing,
                quality-check photos, and tracked China → Tanzania air freight.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#apply"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-dark px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-accent"
                >
                  Apply for the Free Pilot
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-line-strong bg-surface px-6 py-3.5 text-[15px] font-semibold text-ink transition hover:border-accent/50 hover:bg-accent-tint/40"
                >
                  See the 6-Step Plan
                </a>
              </div>

              {/* Trust Strip */}
              <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-line pt-6 text-sm text-ink-soft sm:flex sm:flex-wrap sm:gap-x-6">
                {trustItems.map((item) => (
                  <li key={item} className="flex items-center gap-2 font-medium text-ink">
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent-dark"
                      aria-hidden="true"
                    >
                      <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M3.5 8.5 6.5 11.5 12.5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Pilot Snapshot Card */}
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-obsidian-line bg-obsidian p-5 text-white shadow-xl sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-obsidian-line pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-bright">
                      Pilot Workflow Preview
                    </p>
                    <h2 className="mt-1 text-base font-semibold text-white sm:text-lg">
                      How One Order Works in Tanzania
                    </h2>
                  </div>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    CN → TZ Air
                  </span>
                </div>

                <ol className="mt-4 space-y-3">
                  {heroOrderPreview.map((row) => (
                    <li
                      key={row.step}
                      className="flex items-start gap-3.5 rounded-xl border border-obsidian-line bg-obsidian-card p-3.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-dark/80 font-mono text-xs font-bold text-emerald-200">
                        {row.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-white">{row.label}</p>
                          <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                            {row.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">{row.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/20 bg-emerald-950/50 px-4 py-3 text-xs text-emerald-100">
                  <span className="font-medium">Zero upfront inventory · Backed by revonglobal.com</span>
                  <a href="#order-flow" className="font-semibold text-emerald-300 hover:underline">
                    Full flow ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why It's 100% Free — The Honest Deal */}
        <section id="why-free" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-xs sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Why It&apos;s 100% Free · The Honest Deal
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                  No paid course. No hidden upsell. Just real results and an honest review.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">
                  Most online programs charge upfront before you ever sell a single product. Dr Boaz Mkumbo MD is doing
                  the exact opposite for this Tanzania pilot: we train you and coach you 1-on-1 for free so you can
                  test{" "}
                  <a
                    href="https://revonglobal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent-dark underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    revonglobal.com
                  </a>{" "}
                  on real orders in Tanzania.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft sm:text-base">
                  Our only ask is simple: once you see real results, share an honest review of your experience so more
                  Tanzanian and East African sellers can trust the platform.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="rounded-2xl border border-line bg-paper p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">01 · Zero Course Fees</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    Training, private Tanzania WhatsApp community, and personal 1-on-1 coaching are 100% free during the
                    pilot.
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-paper p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    02 · Test Real Fulfillment
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    You only pay factory + shipping on Revon Global after a customer pays you—never for bulk stock you
                    might not sell.
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-paper p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    03 · Honest Review After Results
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    When it works for you, your authentic review helps Revon Global expand across Tanzania and East
                    Africa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full 6-Step Customer Journey Breakdown */}
        <section id="how-it-works" className="scroll-mt-20 border-y border-line bg-surface-muted/70 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Step-by-Step Breakdown
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                Your 6-step path from zero stock to fulfilling real orders in Tanzania.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">
                No guesswork. Here is the exact journey we walk through with you—from your 60-second application to
                your first tracked China → Tanzania order.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {journeySteps.map((step) => (
                <article
                  key={step.n}
                  className="flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-2xs transition hover:border-accent/40 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent-tint px-3 py-1 font-mono text-xs font-bold text-accent-dark">
                      STEP {step.n}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-paper text-accent-dark">
                      {step.icon}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold leading-snug text-ink">{step.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">{step.body}</p>

                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      What you get
                    </p>
                    <p className="mt-1 text-xs font-semibold text-accent-dark">{step.deliverable}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-accent/20 bg-accent-tint/70 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-semibold text-ink">Ready to start at Step 01?</p>
                <p className="mt-1 text-sm text-ink-soft">
                  Apply in under a minute and we&apos;ll send your Tanzania pilot onboarding details.
                </p>
              </div>
              <a
                href="#apply"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent-dark px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent"
              >
                Start Step 01 Now
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* How One Order Actually Works in Tanzania — Visual 5-Stage Dark Flow */}
        <section id="order-flow" className="scroll-mt-20 bg-obsidian py-16 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-bright">
                Money &amp; Parcel Flow
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">
                How one order actually moves from China to your customer in Tanzania.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-300 sm:text-base">
                You collect payment first, verify quality with real photos before dispatch, and let Revon Global handle
                factory sourcing and China → Tanzania air freight.
              </p>
            </div>

            <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {orderFlowStages.map((stage) => (
                <li
                  key={stage.n}
                  className="relative flex flex-col rounded-2xl border border-obsidian-line bg-obsidian-card p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-dark font-mono text-xs font-bold text-emerald-200">
                      {stage.n}
                    </span>
                    <span className="text-xs font-medium text-emerald-400/70" aria-hidden="true">
                      Stage {Number(stage.n)}/5
                    </span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold leading-snug text-white">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{stage.body}</p>
                </li>
              ))}
            </ol>

            {/* Channels & Tanzania Reach Strip */}
            <div className="mt-10 grid gap-4 rounded-2xl border border-obsidian-line bg-obsidian-card p-5 sm:p-6 md:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-400">
                  Works with your selling channel
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {channels.map((ch) => (
                    <span
                      key={ch}
                      className="rounded-lg border border-obsidian-line bg-obsidian px-3 py-1.5 text-xs font-medium text-zinc-200"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-400">
                  Built for sellers across Tanzania
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tzCities.map((city) => (
                    <span
                      key={city}
                      className="rounded-lg border border-emerald-500/20 bg-emerald-950/40 px-3 py-1.5 text-xs font-medium text-emerald-200"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who This Pilot Is For / Not For */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Is This Right For You?</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
              Clear expectations before you apply.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Built for you */}
            <div className="rounded-2xl border border-accent/25 bg-surface p-6 shadow-xs sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent-tint px-3.5 py-1 text-xs font-semibold text-accent-dark">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                Built for you if
              </div>
              <ul className="mt-6 space-y-4">
                {builtForYou.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent-dark"
                      aria-hidden="true"
                    >
                      <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M3.5 8.5 6.5 11.5 12.5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Not for you */}
            <div className="rounded-2xl border border-line bg-surface-muted/60 p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3.5 py-1 text-xs font-semibold text-ink-soft">
                <span className="h-2 w-2 rounded-full bg-ink-muted" aria-hidden="true" />
                Not for you if
              </div>
              <ul className="mt-6 space-y-4">
                {notForYou.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-soft">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-ink-muted"
                      aria-hidden="true"
                    >
                      <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Interactive Tanzania FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-line bg-surface-muted/50 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-left sm:text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Common Questions</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                Frequently asked questions about the Tanzania pilot.
              </h2>
            </div>
            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* Application Section */}
        <section id="apply" className="scroll-mt-16 border-t border-line bg-gradient-to-b from-paper to-accent-tint/40 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Apply Free</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                Reserve your free spot in the Tanzania dropshipping pilot.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">
                Whether you are starting from scratch or already selling on Instagram, TikTok, or WhatsApp, we&apos;ll
                walk you through every step personally.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-dark font-mono text-xs font-bold text-white">
                    1
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Submit your details (60 seconds)</p>
                    <p className="mt-0.5 text-sm text-ink-soft">
                      Tell us who you are and what you&apos;d like to sell in Tanzania.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-dark font-mono text-xs font-bold text-white">
                    2
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Receive your onboarding &amp; WhatsApp invite</p>
                    <p className="mt-0.5 text-sm text-ink-soft">
                      We email your training details and add you to the private Tanzania community.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-dark font-mono text-xs font-bold text-white">
                    3
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Start free training &amp; 1-on-1 coaching</p>
                    <p className="mt-0.5 text-sm text-ink-soft">
                      Pick your product, test revonglobal.com, and fulfill your first real order.
                    </p>
                  </div>
                </div>
              </div>

              {/* Founder Reassurance Card */}
              <div className="mt-8 rounded-2xl border border-line bg-surface p-5 shadow-2xs">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Direct from the Founder&apos;s Team
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  &ldquo;This pilot is personally led by Dr Boaz Mkumbo MD and the Revon Global team to help Tanzanian
                  sellers build real online businesses with reliable China → Tanzania fulfillment—zero upfront course
                  fees.&rdquo;
                </p>
                <p className="mt-3 text-xs font-medium text-ink-muted">
                  Questions before applying?{" "}
                  <a
                    href="mailto:drmd.136@mail.grokbot.com"
                    className="font-semibold text-accent-dark underline-offset-4 hover:underline"
                  >
                    drmd.136@mail.grokbot.com
                  </a>
                </p>
              </div>
            </div>

            <LeadForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            <span className="font-semibold text-ink">Revon Global</span> · Free Tanzania Dropshipping Pilot (East Africa
            expansion next) ·{" "}
            <a
              href="https://revonglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-dark underline-offset-4 hover:underline"
            >
              revonglobal.com
            </a>
          </p>
          <a
            href="mailto:drmd.136@mail.grokbot.com"
            className="underline-offset-4 transition hover:text-ink hover:underline"
          >
            drmd.136@mail.grokbot.com
          </a>
        </div>
      </footer>
    </>
  );
}
