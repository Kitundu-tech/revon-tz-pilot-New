import Image from "next/image";
import BrandLockup from "./brand-lockup";
import FaqAccordion, { type FaqItem } from "./faq-accordion";
import LeadForm from "./lead-form";

const HIGHLIGHT =
  "bg-[linear-gradient(180deg,transparent_58%,#e0a83a_58%,#e0a83a_90%,transparent_90%)] px-1 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]";

const CTA_BTN =
  "inline-flex w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-[#e0a83a] px-6 py-4 text-center text-[16px] font-extrabold text-[#241804] shadow-[0_14px_30px_-10px_rgba(224,168,58,0.65)] transition hover:bg-[#e8b54f] sm:text-[17px]";

const ORDER_STAGES = [
  {
    num: "01",
    label: "Verified Stock",
    title: "Choose products that are already in stock",
    detail: "Sellers list only verified in-stock items. Unverified third-party listings that can silently run out of stock stay off the catalog.",
  },
  {
    num: "02",
    label: "Real Media",
    title: "Sell with real product photos and video",
    detail: "Revon Global supplies real product photos and real video footage so buyers see the actual item, not fake stock photos or cartoon graphics.",
  },
  {
    num: "03",
    label: "Buyer Pays You",
    title: "Your Tanzanian customer pays you first",
    detail: "Collect payment on Instagram, TikTok, WhatsApp, Jumia, or your store. You do not lock cash into bulk inventory of your own.",
  },
  {
    num: "04",
    label: "In-Stock Fulfillment",
    title: "Revon Global fulfills from China → Tanzania stock",
    detail: "In-stock fulfillment is used specifically to keep shipping costs lower than one-off factory dispatches after every single order.",
  },
  {
    num: "05",
    label: "Keep Your Margin",
    title: "Deliver locally and keep the difference",
    detail: "You keep the margin between your retail price and the product plus shipping cost, then repeat with other verified in-stock products.",
  },
];

const STEPS = [
  {
    step: "STEP 01",
    tag: "60 sec",
    title: "Apply Free in 60 Seconds",
    bullets: [
      {
        lead: "Zero fees, zero card details.",
        rest: "Fill out the short pilot application below with your name, email, WhatsApp number, and the niche or business idea you want to build.",
      },
      {
        lead: "Open to beginners and active sellers in Tanzania.",
        rest: "Whether you have never sold online before or already run an Instagram or WhatsApp shop, we meet you where you are.",
      },
      {
        lead: "Fast onboarding confirmation.",
        rest: "Your application goes directly to the Revon Global pilot onboarding queue so we can send your next steps promptly.",
      },
    ],
  },
  {
    step: "STEP 02",
    tag: "Day 1",
    title: "Join the Private Tanzania WhatsApp Community",
    bullets: [
      {
        lead: "A focused room of Tanzanian action-takers.",
        rest: "Stop trying to figure out ecommerce alone from random videos made for other markets.",
      },
      {
        lead: "Local answers to local questions.",
        rest: "Discuss Tanzanian buyer behavior, pricing in TZS, mobile money flows, and delivery expectations with people building in the same market.",
      },
      {
        lead: "Direct access to updates and pilot check-ins.",
        rest: "Get timely support when you hit a question instead of getting stuck for weeks.",
      },
    ],
  },
  {
    step: "STEP 03",
    tag: "Free Training",
    title: "Complete the Free Tanzania Dropshipping Training",
    bullets: [
      {
        lead: "Sell verified in-stock products Tanzanian buyers actually want.",
        rest: "Learn how to pick everyday products with healthy local margins from the in-stock catalog, not random gimmicks.",
      },
      {
        lead: "Price properly for real profit.",
        rest: "Calculate product cost, in-stock fulfillment shipping, local delivery, and your net margin before you post a single item.",
      },
      {
        lead: "Sell without needing a fancy website first.",
        rest: "Start on Instagram, TikTok, WhatsApp Business, or Jumia, or connect Shopify or WooCommerce if you already have a store.",
      },
    ],
  },
  {
    step: "STEP 04",
    tag: "1-on-1",
    title: "Personal 1-on-1 Coaching to Take Your First Real Step",
    bullets: [
      {
        lead: "You take action, not just watch lessons.",
        rest: "Revon Global works with pilot members 1-on-1 to turn the training into a real product offer and a live sales channel.",
      },
      {
        lead: "Fix the exact bottleneck holding you back.",
        rest: "Get direct feedback on your product choice, pricing, content angle, and customer trust flow before you spend time going in circles.",
      },
      {
        lead: "Built for real momentum.",
        rest: "The goal is simple: help you move from thinking about dropshipping to handling real customer inquiries and orders.",
      },
    ],
  },
  {
    step: "STEP 05",
    tag: "Live Test",
    title: "Test Revon Global In-Stock Fulfillment",
    bullets: [
      {
        lead: "Sell only verified in-stock products.",
        rest: "You never list unverified third-party supplier items that can disappear without warning.",
      },
      {
        lead: "Use the real photos and video we supply.",
        rest: "Post the actual product media so customers see what they will receive.",
      },
      {
        lead: "Fulfill from China → Tanzania stock.",
        rest: "In-stock fulfillment is how Revon Global keeps shipping costs down while full 3PL fulfillment continues on the roadmap.",
      },
    ],
  },
  {
    step: "STEP 06",
    tag: "Honest Review",
    title: "Get Real Results and Share Your Honest Review",
    bullets: [
      {
        lead: "No fake praise. Only real experience.",
        rest: "Once you have gone through the training, coaching, and tested Revon Global on real fulfillment, share your honest review.",
      },
      {
        lead: "Help us improve the Tanzania offer.",
        rest: "Your candid feedback shows other Tanzanian sellers what the current in-stock workflow actually looks like.",
      },
      {
        lead: "Keep everything you built.",
        rest: "Your store, your customers, your selling workflow, and your profits stay 100% yours.",
      },
    ],
  },
];

const BENEFITS = [
  {
    title: "No bulk stock of your own.",
    body: "You sell first, then fulfill. Revon Global already holds verified in-stock products, so you do not buy cartons upfront.",
  },
  {
    title: "Only verified in-stock products.",
    body: "The catalog is limited to items confirmed in stock. You are not selling unverified third-party listings that can silently run out.",
  },
  {
    title: "Real photos and real video.",
    body: "Sellers receive real product photos and real video footage. No fake stock images and no cartoon graphics.",
  },
  {
    title: "In-stock fulfillment to cut shipping cost.",
    body: "China to Tanzania sourcing plus in-stock fulfillment is the current operating model, chosen specifically to minimize shipping costs.",
  },
  {
    title: "Sell where Tanzanians already buy.",
    body: "Start on Instagram, TikTok, WhatsApp, or Jumia, or plug into Shopify and WooCommerce. A website is optional.",
  },
  {
    title: "A real ecommerce skill you keep.",
    body: "Learn the workflow once with 1-on-1 guidance, then repeat it across other verified in-stock products on your own.",
  },
];

const STACK_ITEMS = [
  {
    title: "Complete Tanzania Dropshipping Training",
    badge: "Main Program",
    desc: "Step-by-step playbook covering verified in-stock product selection for Tanzania, profit pricing, and selling on Instagram, TikTok, WhatsApp, Jumia, Shopify, or WooCommerce.",
    price: "FREE ($0)",
    featured: true,
  },
  {
    title: "Private Tanzania WhatsApp Community",
    badge: null,
    desc: "Direct access to the pilot WhatsApp group with Tanzanian sellers sharing progress, asking questions, and solving real order bottlenecks together.",
    price: "FREE ($0)",
    featured: false,
  },
  {
    title: "Personal 1-on-1 Coaching With Revon Global",
    badge: "Pilot Exclusive",
    desc: "Hands-on 1-on-1 guidance to help you pick a niche, set up your selling channel, and take your first real step without getting stuck.",
    price: "FREE ($0)",
    featured: false,
  },
  {
    title: "Revon Global In-Stock Catalog Walkthrough",
    badge: null,
    desc: "Guided setup for selling verified in-stock products: real photos and video, China to Tanzania in-stock fulfillment, and how orders move after a customer pays you.",
    price: "FREE ($0)",
    featured: false,
  },
  {
    title: "China → Tanzania Order and Margin Checklist",
    badge: null,
    desc: "Practical checklist for calculating landed cost, setting retail prices in TZS, communicating delivery timelines clearly, and protecting customer trust.",
    price: "FREE ($0)",
    featured: false,
  },
];

const FOR_YOU = [
  "You live in Tanzania and want to build a real online income without locking capital into upfront inventory",
  "You are willing to sell verified in-stock products on Instagram, TikTok, WhatsApp, Jumia, Shopify, or WooCommerce",
  "You want step-by-step guidance and 1-on-1 coaching instead of guessing from disconnected tutorials",
  "You are ready to test Revon Global in-stock fulfillment on real China to Tanzania orders",
  "You are happy to share an honest review once you experience real results",
];

const NOT_FOR_YOU = [
  "You are looking for a magic button or a passive get-rich-quick scheme with zero effort",
  "You are not willing to post products, reply to customer inquiries, or follow simple coaching steps",
  "You want someone else to build and run your business while you sit back and watch",
  "You are outside Tanzania or not open to giving honest feedback after testing the platform",
];

const FAQS: FaqItem[] = [
  {
    q: "Is this pilot genuinely 100% free? What is the catch?",
    a: "Yes. Joining the Tanzania pilot costs $0. Training, the private WhatsApp community, and 1-on-1 coaching are free. There is no hidden course fee. Revon Global is opening this pilot so Tanzanian sellers can test the current in-stock fulfillment workflow and share an honest review after they get real results.",
  },
  {
    q: "How much capital do I need to start?",
    a: "You do not need capital to buy upfront bulk stock. You collect payment from your customer first, then fulfill a verified in-stock product through Revon Global. You still need a smartphone, internet access, and consistent effort to market your products.",
  },
  {
    q: "Do I need a website, or can I sell on Instagram, WhatsApp, TikTok, or Jumia?",
    a: "You do not need a website to start. Most Tanzanian buyers already shop on Instagram, TikTok, WhatsApp, and Jumia, and the training walks you through selling on those channels first. If you already run a Shopify or WooCommerce store, or want to build one later, that works too.",
  },
  {
    q: "What products am I allowed to sell?",
    a: "Pilot sellers sell verified in-stock products only. Revon Global does not ask you to list unverified third-party supplier items that can silently run out of stock after a customer has already paid.",
  },
  {
    q: "Will I get real product photos and video?",
    a: "Yes. Revon Global supplies real product photos and real video footage for the in-stock catalog. Sellers are not expected to market with fake stock photos or cartoon graphics.",
  },
  {
    q: "How does fulfillment work today?",
    a: "Revon Global currently sources from China to Tanzania and fulfills from in-stock inventory specifically to minimize shipping costs. Full 3PL fulfillment is still in progress and is on the roadmap. This pilot does not claim that full 3PL is already live.",
  },
  {
    q: "I'm a complete beginner. Will I be able to keep up?",
    a: "Yes. The pilot is a step-by-step path from choosing a verified in-stock product and pricing it for Tanzania, to posting your offer, taking your first order, and fulfilling through Revon Global. You also have the private WhatsApp community and 1-on-1 coaching.",
  },
  {
    q: "Who runs this pilot?",
    a: "The Free Tanzania Dropshipping Pilot is run by Revon Global. The focus is practical, transparent execution: verified in-stock products, real media, and China to Tanzania in-stock fulfillment.",
  },
];

export default function HomePage() {
  return (
    <main className="bg-[#f6f4ef] text-[#1c1c1c]">
      <div className="bg-[#0d0d0d] px-4 py-2.5 text-center text-[12.5px] font-bold tracking-wide text-white sm:text-[13px]">
        TANZANIA PILOT · 100% FREE · $0 TO JOIN · VERIFIED IN-STOCK PRODUCTS ·{" "}
        <a
          href="#apply"
          className="text-[#e0a83a] underline decoration-[#e0a83a] underline-offset-2 hover:text-[#e8b54f]"
        >
          Apply free below
        </a>
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0d0d0d] px-4 py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <a href="#" className="inline-flex items-center" aria-label="Revon Global Tanzania Pilot">
            <BrandLockup preload />
          </a>

          <nav className="hidden items-center gap-6 text-[13.5px] font-bold text-white/70 md:flex">
            <a href="#how-it-works" className="transition hover:text-white">
              How It Works
            </a>
            <a href="#roadmap" className="transition hover:text-white">
              6-Step Breakdown
            </a>
            <a href="#offer" className="transition hover:text-white">
              What You Get
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
            <a
              href="https://revonglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#e0a83a]"
            >
              revonglobal.com
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="https://revonglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-bold text-white/75 underline decoration-white/30 underline-offset-4 transition hover:text-white md:hidden"
            >
              Main site
            </a>
            <a
              href="#apply"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#e0a83a] px-4 py-2 text-[13px] font-extrabold text-[#241804] transition hover:bg-[#e8b54f]"
            >
              Join Free Pilot
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      <section className="bg-[#f6f4ef] px-4 pb-16 pt-8 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e8e2d5] bg-white px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#e0a83a]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1c1c1c]">
              Revon Global · Free Tanzania Pilot · $0 to join
            </span>
          </div>

          <h1 className="mt-5 text-balance text-[30px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0d0d0d] sm:mt-6 sm:text-[54px]">
            Sell Verified In-Stock Products in Tanzania,{" "}
            <span className={HIGHLIGHT}>Guided Step by Step for Free</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-balance text-[16.5px] leading-snug text-[#555] sm:mt-5 sm:text-[19px] sm:leading-relaxed">
            <b className="font-extrabold text-[#1c1c1c]">China to Tanzania sourcing and in-stock fulfillment.</b> Real
            photos, real video, and a catalog limited to products that are actually in stock.{" "}
            <i className="text-[#333]">The Tanzania pilot is 100% free.</i>
          </p>

          <ul className="mx-auto mt-6 grid max-w-xl gap-2.5 text-left text-[15px] font-semibold text-[#333] sm:text-[15.5px]">
            <li className="flex gap-2.5">
              <span className="font-black text-[#0d0d0d]">✓</span>
              <span>
                <b className="font-extrabold text-[#1c1c1c]">Verified in-stock products only</b> so you never sell
                unverified third-party listings that silently run out of stock
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-black text-[#0d0d0d]">✓</span>
              <span>
                <b className="font-extrabold text-[#1c1c1c]">Real product photos and real video footage</b> supplied to
                sellers, with no fake stock photos or cartoon graphics
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-black text-[#0d0d0d]">✓</span>
              <span>
                <b className="font-extrabold text-[#1c1c1c]">In-stock fulfillment to minimize shipping costs</b> on the
                China → Tanzania route, with full 3PL still in progress
              </span>
            </li>
          </ul>

          <div className="mt-8 flex flex-col items-center">
            <a href="#apply" className={CTA_BTN}>
              <span>JOIN THE FREE TANZANIA PILOT</span>
              <span aria-hidden="true">→</span>
            </a>
            <p className="mt-3 text-[13px] font-bold text-[#8a8a8a]">
              100% Free ($0) · Verified In-Stock Products · Tanzania Sellers Only
            </p>
          </div>
        </div>

        <div id="how-it-works" className="mx-auto mt-12 max-w-4xl sm:mt-14">
          <div className="overflow-hidden rounded-3xl border-2 border-[#0d0d0d] bg-[#0d0d0d] text-white shadow-[0_28px_60px_-24px_rgba(0,0,0,0.4)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e0a83a]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">
                  Visual Order Breakdown · China → Tanzania
                </span>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-bold text-[#e0a83a]">
                In-stock fulfillment
              </span>
            </div>

            <div className="p-5 sm:p-8">
              <div className="text-center">
                <p className="text-[19px] font-extrabold tracking-tight text-white sm:text-[24px]">
                  How One Tanzania Order Moves —{" "}
                  <span className="text-[#e0a83a]">From Verified Stock to Your Buyer</span>
                </p>
                <p className="mx-auto mt-1.5 max-w-2xl text-[14px] text-white/70 sm:text-[15px]">
                  Sellers list verified in-stock products, use real media, collect payment, and fulfill through Revon
                  Global without buying bulk inventory of their own.
                </p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-5">
                {ORDER_STAGES.map((stage) => (
                  <div
                    key={stage.num}
                    className="flex flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-4 transition hover:border-[#e0a83a]/60 hover:bg-white/[0.07]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#e0a83a]">{stage.num}</span>
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/80">
                        {stage.label}
                      </span>
                    </div>
                    <p className="mt-3 text-[13.5px] font-extrabold leading-snug text-white">{stage.title}</p>
                    <p className="mt-2 text-[12px] leading-relaxed text-white/65">{stage.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[13px] font-semibold text-[#8a8a8a]">
            Current workflow: verified in-stock products, real media, and China → Tanzania in-stock fulfillment.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0d0d0d] sm:text-[42px]">
            How Revon Global Operates{" "}
            <span className={HIGHLIGHT}>Today</span>
          </h2>

          <div className="mt-8 rounded-3xl border border-[#e8e2d5] bg-[#f6f4ef] p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-4 border-b border-[#e8e2d5] pb-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0d0d0d]">
                <Image
                  src="/assets/revon-mark-gold.png"
                  alt=""
                  width={366}
                  height={380}
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <p className="text-[20px] font-extrabold tracking-tight text-[#0d0d0d]">Revon Global</p>
                <p className="text-[14px] font-bold text-[#555]">
                  China → Tanzania sourcing and in-stock fulfillment
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[16.5px] leading-relaxed text-[#333] sm:text-[17px]">
              <p>
                Revon Global sources products from China to Tanzania and fulfills from in-stock inventory. That in-stock
                model is used specifically to minimize shipping costs for Tanzanian sellers and their customers.
              </p>
              <p>
                Sellers in this pilot sell <b className="font-extrabold text-[#1c1c1c]">verified in-stock products only</b>.
                The catalog does not include unverified third-party supplier listings that can silently run out of stock
                after a buyer has already paid.
              </p>
              <p>
                Every listed product is supported with{" "}
                <b className="font-extrabold text-[#1c1c1c]">real product photos and real video footage</b>. Sellers are
                not asked to market with fake stock photos or cartoon graphics.
              </p>
              <p>
                Full 3PL fulfillment is still in progress and remains on the roadmap. This pilot describes the operation
                as it works today: verified stock, real media, and in-stock fulfillment.
              </p>
            </div>

            <div className="mt-7 grid gap-3 border-t border-[#e8e2d5] pt-6 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a8a8a]">Catalog</p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#1c1c1c]">Verified In-Stock Products Only</p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a8a8a]">Media</p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#1c1c1c]">Real Photos and Real Video</p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a8a8a]">Fulfillment</p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#1c1c1c]">In-Stock China → Tanzania</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f4ef] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0d0d0d] sm:text-[42px]">
            Why Most People Fail at Dropshipping in Tanzania vs.{" "}
            <span className={HIGHLIGHT}>The Revon Global Way</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[16.5px] leading-relaxed text-[#555]">
            <b className="text-[#1c1c1c]">The usual failure is a supply problem.</b> Unverified listings, fake product
            media, and expensive one-off shipping leave sellers stuck. Here is what changes inside the pilot.
          </p>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-[#e8e2d5] bg-white p-6 sm:p-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a8a]">
                The Old Way
              </p>
              <h3 className="mt-1.5 text-[20px] font-extrabold tracking-tight text-[#0d0d0d]">
                Why Most Tanzanian Beginners Stay Stuck
              </h3>
              <ul className="mt-5 space-y-3.5 text-[15px] leading-snug text-[#444]">
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8e2d5] text-[12px] font-black text-[#555]">
                    ✕
                  </span>
                  <span>
                    <b className="font-extrabold text-[#1c1c1c]">Buying bulk stock upfront</b> and hoping customers buy it
                    before your cash runs dry
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8e2d5] text-[12px] font-black text-[#555]">
                    ✕
                  </span>
                  <span>
                    <b className="font-extrabold text-[#1c1c1c]">Selling unverified supplier listings</b> that can silently
                    run out of stock after a customer pays
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8e2d5] text-[12px] font-black text-[#555]">
                    ✕
                  </span>
                  <span>
                    <b className="font-extrabold text-[#1c1c1c]">Fake stock photos or cartoon graphics</b> that do not
                    match the product your buyer receives
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8e2d5] text-[12px] font-black text-[#555]">
                    ✕
                  </span>
                  <span>
                    <b className="font-extrabold text-[#1c1c1c]">One-off factory shipping</b> that pushes costs up on every
                    small Tanzania order
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-[#0d0d0d] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.28)] sm:p-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#a46a30]">
                The Revon Global Way
              </p>
              <h3 className="mt-1.5 text-[20px] font-extrabold tracking-tight text-[#0d0d0d]">
                Built for Tanzanian Sellers Today
              </h3>
              <ul className="mt-5 space-y-3.5 text-[15px] leading-snug text-[#333]">
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-[12px] font-black text-[#e0a83a]">
                    ✓
                  </span>
                  <span>
                    <b className="font-extrabold text-[#1c1c1c]">No bulk stock of your own</b> — you collect payment from
                    your buyer first, then fulfill
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-[12px] font-black text-[#e0a83a]">
                    ✓
                  </span>
                  <span>
                    <b className="font-extrabold text-[#1c1c1c]">Verified in-stock products only</b> — never unverified
                    third-party listings that can vanish
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-[12px] font-black text-[#e0a83a]">
                    ✓
                  </span>
                  <span>
                    <b className="font-extrabold text-[#1c1c1c]">Real photos and real video</b> supplied for every product
                    you sell
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-[12px] font-black text-[#e0a83a]">
                    ✓
                  </span>
                  <span>
                    <b className="font-extrabold text-[#1c1c1c]">In-stock fulfillment to minimize shipping cost</b> on
                    China → Tanzania orders
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0d0d0d] sm:text-[42px]">
            Your Complete <span className={HIGHLIGHT}>6-Step Breakdown</span> From Free Application to Real Fulfilled
            Orders
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[17px] leading-relaxed text-[#555]">
            <b className="text-[#1c1c1c]">No vague theory. No guesswork.</b> Here is the path inside the Free Tanzania
            Pilot, from your first 60-second signup to your first real customer order.
          </p>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#0d0d0d] bg-[#f6f4ef] px-5 py-3.5 text-[#1c1c1c] sm:px-6">
              <p className="text-[15px] font-extrabold">The Tanzania Pilot Run Sheet</p>
              <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-[#555]">
                6 Steps · 100% Free · Guided 1-on-1
              </p>
            </div>

            <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[31px] before:top-6 before:w-0.5 before:bg-[#e8e2d5] sm:before:left-[47px]">
              {STEPS.map((item) => (
                <li
                  key={item.step}
                  className="relative grid grid-cols-[64px_1fr] gap-3 sm:grid-cols-[96px_1fr] sm:gap-5"
                >
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="rounded-xl bg-[#0d0d0d] px-2 py-1.5 text-center font-mono text-[11px] font-black leading-none text-white sm:px-3 sm:py-2 sm:text-[13px]">
                      {item.step}
                    </span>
                    <span className="mt-1.5 rounded-full border border-[#e8e2d5] bg-white px-2 py-0.5 text-[10px] font-bold text-[#555] sm:text-[11px]">
                      {item.tag}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-[#e8e2d5] bg-[#f6f4ef] p-5 sm:p-6">
                    <h3 className="text-[19px] font-extrabold tracking-tight text-[#0d0d0d] sm:text-[21px]">
                      {item.title}
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {item.bullets.map((b) => (
                        <li
                          key={b.lead}
                          className="flex gap-2.5 text-[15px] leading-snug text-[#444] sm:text-[15.5px]"
                        >
                          <span className="mt-0.5 shrink-0 font-black text-[#0d0d0d]">→</span>
                          <span>
                            <b className="font-extrabold text-[#1c1c1c]">{b.lead}</b> {b.rest}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 text-center">
              <a href="#apply" className={CTA_BTN}>
                <span>START STEP 01 — APPLY FREE NOW</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f4ef] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0d0d0d] sm:text-[42px]">
            Stop Waiting for Huge Capital and Sell{" "}
            <span className={HIGHLIGHT}>Verified In-Stock Products</span>
          </h2>

          <div className="mx-auto mt-10 grid max-w-4xl gap-3.5 sm:grid-cols-2">
            {BENEFITS.map((item) => (
              <div key={item.title} className="flex gap-3.5 rounded-2xl border border-[#e8e2d5] bg-white p-5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-[13px] font-black text-white">
                  ✓
                </span>
                <div>
                  <p className="text-[17px] font-extrabold tracking-tight text-[#0d0d0d]">{item.title}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#555]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-3xl border-2 border-[#0d0d0d] bg-[#f6f4ef] p-7 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0d0d0d] text-[20px] font-extrabold text-[#e0a83a]">
              $0
            </div>

            <h2 className="mt-5 text-balance text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-[#0d0d0d] sm:text-[36px]">
              Why Is Everything 100% Free? <span className={HIGHLIGHT}>Here Is The Honest Deal.</span>
            </h2>

            <div className="mt-6 space-y-3.5 text-[16.5px] leading-relaxed text-[#333] sm:text-[17px]">
              <p>
                <b className="font-extrabold text-[#1c1c1c]">
                  There is no course fee and no hidden upsell waiting behind this form.
                </b>
              </p>
              <p>
                Revon Global is opening the Free Tanzania Pilot so local sellers can test verified in-stock products,
                real media, and China → Tanzania in-stock fulfillment. Joining costs{" "}
                <b className="font-extrabold text-[#1c1c1c]">$0</b>.
              </p>
              <p>
                All we ask in return is simple: <b className="font-extrabold text-[#1c1c1c]">take real action</b>, test
                the current fulfillment workflow on real orders, and when you get real results,{" "}
                <i className="text-[#1c1c1c]">share an honest review of your experience.</i>
              </p>
              <p className="pt-1 font-extrabold text-[#1c1c1c]">
                You build your business. Revon Global learns what works in Tanzania. Everyone wins.
              </p>
            </div>

            <p className="mt-6 font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-[#8a8a8a]">
              — Revon Global
            </p>
          </div>

          <div className="mt-8 text-center">
            <a href="#apply" className={CTA_BTN}>
              <span>CLAIM YOUR FREE PILOT SPOT</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section id="offer" className="bg-[#f6f4ef] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0d0d0d] sm:text-[42px]">
            Everything You Get Inside the{" "}
            <span className={HIGHLIGHT}>Free Tanzania Pilot</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[17px] leading-relaxed text-[#555]">
            <b className="text-[#1c1c1c]">One 60-second application. $0 pilot fee.</b> Training, community, 1-on-1
            coaching, and a walkthrough of verified in-stock selling.
          </p>

          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-[#e8e2d5] bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]">
            {STACK_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className={`flex gap-4 p-5 sm:p-6 ${
                  item.featured ? "bg-[#e8e2d5]/60" : idx > 0 ? "border-t border-[#e8e2d5]" : ""
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-[15px] font-black text-white">
                  ✓
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <p className="text-[17.5px] font-extrabold tracking-tight text-[#0d0d0d] sm:text-[18px]">
                      {item.title}
                    </p>
                    {item.badge && (
                      <span className="rounded-full bg-[#0d0d0d] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-white">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#555]">{item.desc}</p>
                  <span className="mt-2.5 inline-block rounded-full bg-[#e0a83a]/25 px-3 py-1 text-[12px] font-extrabold text-[#241804] sm:hidden">
                    {item.price}
                  </span>
                </div>
                <span className="hidden shrink-0 self-start rounded-full bg-[#e0a83a]/25 px-3.5 py-1 text-[13px] font-extrabold text-[#241804] sm:inline-block">
                  {item.price}
                </span>
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#0d0d0d] bg-[#0d0d0d] px-6 py-5 text-white">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#e0a83a]">
                  Tanzania Pilot Cohort
                </p>
                <p className="mt-0.5 text-[19px] font-extrabold tracking-tight">
                  Total Pilot Cost Today: FREE ($0)
                </p>
              </div>
              <a
                href="#apply"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#e0a83a] px-5 py-3 text-[14px] font-extrabold text-[#241804] transition hover:bg-[#e8b54f]"
              >
                Apply Free Now
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0d0d0d] sm:text-[42px]">
            This Pilot Is Built for Serious{" "}
            <span className={HIGHLIGHT}>Tanzanian Action-Takers</span>
          </h2>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e8e2d5] bg-[#f6f4ef] p-6 sm:p-7">
              <p className="mb-4 text-[18px] font-extrabold text-[#0d0d0d]">This is for you if:</p>
              <ul className="space-y-3">
                {FOR_YOU.map((line) => (
                  <li key={line} className="flex gap-3 text-[15.5px] leading-snug text-[#333]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-[13px] font-black text-white">
                      ✓
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#e8e2d5] bg-[#f6f4ef] p-6 sm:p-7">
              <p className="mb-4 text-[18px] font-extrabold text-[#0d0d0d]">This isn&apos;t for you if:</p>
              <ul className="space-y-3">
                {NOT_FOR_YOU.map((line) => (
                  <li key={line} className="flex gap-3 text-[15.5px] leading-snug text-[#444]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8e2d5] text-[12px] font-black text-[#555]">
                      ✕
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#f6f4ef] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0d0d0d] sm:text-[42px]">
            Questions Tanzanian Sellers Ask{" "}
            <span className={HIGHLIGHT}>Before They Join</span>
          </h2>
          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      <section id="apply" className="bg-[#0d0d0d] px-4 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#e0a83a]">
            Free Tanzania Pilot Cohort · Open Now
          </p>
          <h2 className="mt-3 text-balance text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px]">
            Apply Free and Start Selling Verified In-Stock Products
          </h2>
          <div className="mx-auto mt-5 max-w-2xl space-y-2.5 text-[16.5px] leading-relaxed text-white/85 sm:text-[18px]">
            <p>
              <b className="text-white">Free training. Private Tanzania WhatsApp community. 1-on-1 coaching.</b> Backed
              by Revon Global in-stock fulfillment from China to Tanzania.
            </p>
            <p className="text-[15.5px] text-white/70">
              Fill out the 60-second application below to lock in your free pilot spot.
            </p>
          </div>

          <div className="mx-auto mt-9 max-w-xl">
            <LeadForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0d0d0d] px-4 py-10 text-center text-[13px] text-white/60">
        <div className="mx-auto flex max-w-3xl flex-col items-center space-y-4">
          <BrandLockup />
          <p className="font-bold text-white/85">
            Revon Global · Free Tanzania Dropshipping Pilot
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href="https://revonglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 underline-offset-4 transition hover:text-white"
            >
              revonglobal.com
            </a>
            <a
              href="mailto:sales@revonglobal.com"
              className="underline decoration-white/30 underline-offset-4 transition hover:text-white"
            >
              sales@revonglobal.com
            </a>
          </div>
          <p className="mx-auto max-w-xl text-[12px] leading-relaxed text-white/45">
            Results depend on your product selection, marketing consistency, and execution. This pilot provides free
            training, community support, 1-on-1 coaching, and access to Revon Global in-stock fulfillment. It is not a
            guarantee of income. Full 3PL fulfillment is still in progress.
          </p>
        </div>
      </footer>
    </main>
  );
}
