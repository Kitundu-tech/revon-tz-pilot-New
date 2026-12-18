import LeadForm from "./lead-form";

const CTA = "Join the free Tanzania dropshipping training";

const included = [
  {
    title: "Free dropshipping training",
    body: "Learn how dropshipping works in Tanzania and how to source and fulfill straight from China with Revon Global. Nothing to buy.",
  },
  {
    title: "WhatsApp community access",
    body: "Join the pilot WhatsApp community to ask questions, share progress, and learn alongside other Tanzanian members.",
  },
  {
    title: "One-to-one coaching",
    body: "Personal guidance so every member takes their first real step, from picking a product to setting up a sales channel.",
  },
  {
    title: "Test the revonglobal.com model",
    body: "Pick vetted products from revonglobal.com and fulfill real orders to Tanzanian customers through Revon.",
  },
  {
    title: "Share your success story",
    body: "If it works for you, share an honest review. Real success stories become social proof on revonglobal.com before we expand across East Africa.",
  },
];

const steps = [
  {
    n: "1",
    t: "Free Training",
    d: "Learn the exact China-to-Tanzania dropshipping workflow with Dr Boaz and the Revon Global team. Nothing to buy.",
  },
  {
    n: "2",
    t: "Test the Model",
    d: "Pick vetted products from revonglobal.com, launch your store or social sales channel in Tanzania, and fulfill real orders.",
  },
  {
    n: "3",
    t: "Share Your Review",
    d: "Once you see results, give us an honest review to help build trust on revonglobal.com before we expand across East Africa.",
  },
];

export default function Home() {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <a href="https://revonglobal.com" className="flex items-baseline gap-2" target="_blank" rel="noopener noreferrer">
            <span className="text-[15px] font-semibold tracking-tight text-ink">Revon Global</span>
            <span className="hidden text-sm text-ink-muted sm:inline">/ Tanzania Pilot</span>
          </a>
          <a
            href="#join"
            className="text-sm font-medium text-ink-soft underline-offset-4 transition hover:text-ink hover:underline"
          >
            Join the training
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pt-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Tanzania-only pilot · free training for aspiring dropshippers
          </p>
          <h1 className="mt-7 max-w-3xl font-serif text-[2.35rem] leading-[1.12] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.5rem]">
            Learn dropshipping in Tanzania—free training, real products, zero course fees.
          </h1>
          <p className="mt-7 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
            We&apos;re running a Tanzania-only pilot for revonglobal.com. Join our free training, learn how to source and
            fulfill straight from China with Revon Global, and test the business model with us. All we ask: if it works
            for you, share an honest review for our website.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#join"
              className="inline-flex items-center justify-center rounded-md bg-ink px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-accent-dark"
            >
              {CTA}
            </a>
            <a href="#how" className="text-[15px] text-ink-soft underline-offset-4 hover:text-ink hover:underline">
              How the free pilot works →
            </a>
          </div>
        </section>

        <section id="how" className="scroll-mt-10 border-y border-line bg-white">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">How the free pilot works</p>
            <div className="mt-10 grid gap-10 sm:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n}>
                  <span className="font-serif text-lg text-accent">{s.n}</span>
                  <h2 className="mt-2 text-[15px] font-semibold text-ink">{s.t}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">What you get</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
              Everything in the pilot is free.
            </h2>
          </div>
          <dl className="mt-12 divide-y divide-line border-y border-line">
            {included.map((item, i) => (
              <div key={item.title} className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr_2fr] sm:gap-6">
                <span className="font-mono text-xs text-ink-muted sm:pt-1">{String(i + 1).padStart(2, "0")}</span>
                <dt className="text-[15px] font-semibold text-ink">{item.title}</dt>
                <dd className="text-[15px] leading-relaxed text-ink-soft">{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="join" className="scroll-mt-6 border-t border-line bg-white">
          <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">Join</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink">{CTA}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                Fill in a few short fields. We&apos;ll email you the training details and next steps, including access to
                the WhatsApp community.
              </p>
              <dl className="mt-8 space-y-4 border-t border-line pt-6 text-sm">
                <div>
                  <dt className="font-medium text-ink">Who it&apos;s for</dt>
                  <dd className="mt-1 text-ink-soft">
                    People in Tanzania who want to learn dropshipping or work with Dr Boaz.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-ink">What it costs</dt>
                  <dd className="mt-1 text-ink-soft">Nothing. The training, community, and coaching are free.</dd>
                </div>
                <div>
                  <dt className="font-medium text-ink">What we ask</dt>
                  <dd className="mt-1 text-ink-soft">An honest review if the model works for you.</dd>
                </div>
              </dl>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Revon Global · Free Tanzania Pilot (East Africa expansion next) ·{" "}
            <a href="https://revonglobal.com" className="underline-offset-4 hover:text-ink hover:underline" target="_blank" rel="noopener noreferrer">
              revonglobal.com
            </a>
          </p>
          <a href="mailto:drmd.136@mail.grokbot.com" className="underline-offset-4 hover:text-ink hover:underline">
            drmd.136@mail.grokbot.com
          </a>
        </div>
      </footer>
    </>
  );
}
