import FaqAccordion, { type FaqItem } from "./faq-accordion";
import LeadForm from "./lead-form";

const HIGHLIGHT =
  "bg-[linear-gradient(180deg,transparent_58%,#e0a83a_58%,#e0a83a_90%,transparent_90%)] px-1 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]";

const CTA_BTN =
  "inline-flex w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-[#e0a83a] px-6 py-4 text-center text-[16px] font-extrabold text-[#241804] shadow-[0_14px_30px_-10px_rgba(224,168,58,0.65)] transition hover:bg-[#e8b54f] sm:text-[17px]";

const ORDER_STAGES = [
  {
    num: "01",
    label: "Buyer Pays You",
    title: "Customer orders on IG, TikTok, WhatsApp, Jumia, or your store",
    detail: "You collect payment from your Tanzanian buyer first—zero money locked in stock.",
  },
  {
    num: "02",
    label: "Revon Wallet",
    title: "Fund your Revon Global wallet via Mobile Money, Bank, or Card",
    detail: "Only pay the factory cost and shipping after your customer has already paid you.",
  },
  {
    num: "03",
    label: "China Factory QC",
    title: "Verified factory sources item & sends quality-check photos",
    detail: "Inspect real QC photos of your customer's item before anything leaves China.",
  },
  {
    num: "04",
    label: "China → TZ Air Freight",
    title: "Dispatched by air freight to Tanzania with live tracking",
    detail: "Track the parcel from China to Tanzania so you can keep your customer updated.",
  },
  {
    num: "05",
    label: "Keep Your Margin",
    title: "Deliver locally & keep the profit between retail and factory price",
    detail: "Repeat across winning products without renting a warehouse or holding dead stock.",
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
        rest: "Whether you have never sold online before or already run an Instagram/WhatsApp shop, we meet you where you are.",
      },
      {
        lead: "Fast onboarding confirmation.",
        rest: "Your application goes directly to Dr Boaz Mkumbo MD's pilot onboarding queue so we can send your next steps promptly.",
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
        rest: "Stop trying to figure out ecommerce alone from random YouTube videos made for US/UK markets.",
      },
      {
        lead: "Local answers to local questions.",
        rest: "Discuss Tanzanian buyer behavior, pricing in TZS, mobile money flows, and delivery expectations with people building in the same market.",
      },
      {
        lead: "Direct access to updates & pilot check-ins.",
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
        lead: "Pick winning products Tanzanian buyers actually want.",
        rest: "Learn how to spot everyday problem-solving products with healthy local margins—not random gimmicks.",
      },
      {
        lead: "Price properly for real profit.",
        rest: "Calculate China factory cost, air freight, local delivery, and your net margin before you post a single item.",
      },
      {
        lead: "Sell without needing a fancy website first.",
        rest: "Start on Instagram, TikTok, WhatsApp Business, or Jumia—or connect Shopify or WooCommerce if you already have a store.",
      },
    ],
  },
  {
    step: "STEP 04",
    tag: "1-on-1",
    title: "Personal 1-on-1 Coaching to Take Your First Real Step",
    bullets: [
      {
        lead: "You don't just watch lessons—you take action.",
        rest: "Dr Boaz Mkumbo MD works with pilot members 1-on-1 to turn theory into a real product offer and live sales channel.",
      },
      {
        lead: "Fix the exact bottleneck holding you back.",
        rest: "Get direct feedback on your product choice, pricing, content angle, and customer trust flow before you spend time going in circles.",
      },
      {
        lead: "Built for real momentum.",
        rest: "Our goal is simple: help you move from 'thinking about dropshipping' to handling real customer inquiries and orders.",
      },
    ],
  },
  {
    step: "STEP 05",
    tag: "Live Test",
    title: "Test Revon Global's China → Tanzania Supply Chain",
    bullets: [
      {
        lead: "Source directly from verified China factories on revonglobal.com.",
        rest: "Skip sketchy middlemen and see real quality-check photos of your product before dispatch.",
      },
      {
        lead: "Fund your wallet the Tanzanian way.",
        rest: "Top up your Revon Global wallet using mobile money, bank transfer, or card—only after your customer has paid you.",
      },
      {
        lead: "Tracked air freight from China to Tanzania.",
        rest: "Follow every parcel with clear tracking updates so you build long-term trust with repeat local buyers.",
      },
    ],
  },
  {
    step: "STEP 06",
    tag: "Honest Review",
    title: "Get Real Results & Share Your Honest Review",
    bullets: [
      {
        lead: "No fake praise—only real experience.",
        rest: "Once you have gone through the training, coaching, and tested Revon Global on real fulfillment, share your honest review.",
      },
      {
        lead: "Help us build real East African proof.",
        rest: "Your candid feedback improves the platform and shows other Tanzanian entrepreneurs what is genuinely possible.",
      },
      {
        lead: "Keep everything you built.",
        rest: "Your store, your customers, your supplier workflow, and your profits stay 100% yours.",
      },
    ],
  },
];

const BENEFITS = [
  {
    title: "Zero capital trapped in dead stock.",
    body: "Test products with real Tanzanian buyers first. You only order from China after a customer pays you.",
  },
  {
    title: "Sell where Tanzanians already buy.",
    body: "No website required to start—sell on Instagram, TikTok, WhatsApp, or Jumia, or plug into Shopify & WooCommerce.",
  },
  {
    title: "Quality-check photos before shipping.",
    body: "See real QC photos from verified China factories before your customer's order gets on a plane.",
  },
  {
    title: "Built for Tanzanian payment rails.",
    body: "Top up your Revon Global wallet via mobile money, bank transfer, or card—no foreign bank workarounds.",
  },
  {
    title: "Tracked China → Tanzania air freight.",
    body: "Clear parcel tracking from dispatch to arrival so your buyers stay informed and come back for more.",
  },
  {
    title: "A real ecommerce skill you keep.",
    body: "Learn the workflow once with 1-on-1 guidance, then repeat it across new winning products on your own.",
  },
];

const STACK_ITEMS = [
  {
    title: "Complete Tanzania Dropshipping Training",
    badge: "Main Program",
    desc: "Step-by-step playbook covering product selection for Tanzania, profit pricing, and selling on Instagram, TikTok, WhatsApp, Jumia, Shopify, or WooCommerce.",
    price: "FREE ($0)",
    featured: true,
  },
  {
    title: "Private Tanzania WhatsApp Community",
    badge: null,
    desc: "Direct access to our pilot WhatsApp group with Tanzanian sellers sharing progress, asking questions, and solving real order bottlenecks together.",
    price: "FREE ($0)",
    featured: false,
  },
  {
    title: "Personal 1-on-1 Coaching With Dr Boaz Mkumbo MD",
    badge: "Pilot Exclusive",
    desc: "Hands-on 1-on-1 guidance to help you pick your niche, set up your selling channel, and take your first real step without getting stuck.",
    price: "FREE ($0)",
    featured: false,
  },
  {
    title: "Revon Global (revonglobal.com) Platform Walkthrough",
    badge: null,
    desc: "Full guided setup of your Revon Global account: China factory sourcing, QC photo verification, wallet top-ups (mobile money/bank/card), and tracked air freight.",
    price: "FREE ($0)",
    featured: false,
  },
  {
    title: "China → Tanzania Order & Margin Checklist",
    badge: null,
    desc: "Practical checklist for calculating landed cost, setting retail prices in TZS, communicating delivery timelines clearly, and protecting customer trust.",
    price: "FREE ($0)",
    featured: false,
  },
];

const FOR_YOU = [
  "You live in Tanzania and want to build a real online income without locking capital into upfront inventory",
  "You are willing to sell on Instagram, TikTok, WhatsApp, Jumia, Shopify, or WooCommerce—even starting from your phone",
  "You want step-by-step guidance and 1-on-1 coaching instead of guessing from disconnected tutorials",
  "You are ready to actually test revonglobal.com on real China → Tanzania orders",
  "You are happy to share an honest review once you experience real results",
];

const NOT_FOR_YOU = [
  "You are looking for a magic button or passive 'get rich quick' scheme with zero effort",
  "You are not willing to post products, reply to customer inquiries, or follow simple coaching steps",
  "You want someone else to build and run your business while you sit back and watch",
  "You are outside Tanzania or not open to giving honest feedback after testing the platform",
];

const FAQS: FaqItem[] = [
  {
    q: "Is this pilot genuinely 100% free? What is the catch?",
    a: "Yes—100% free ($0) for training, the private Tanzania WhatsApp community, and 1-on-1 coaching. There is no hidden course fee. Here is the honest deal: we are growing Revon Global (revonglobal.com) across Tanzania and East Africa. Instead of paying for hype ads, Dr Boaz Mkumbo MD is investing time to coach pilot sellers directly so you can test Revon Global's China → Tanzania fulfillment and share an honest review when you get real results.",
  },
  {
    q: "How much capital do I need to start?",
    a: "You do not need capital to buy upfront bulk stock. Because dropshipping lets you collect payment from your customer first, you only fund your Revon Global wallet to pay the factory and air freight after an order comes in. You just need a smartphone, internet access, and consistent effort to market your products.",
  },
  {
    q: "Do I need a website, or can I sell on Instagram, WhatsApp, TikTok, or Jumia?",
    a: "You do not need a website to start. Most Tanzanian buyers already shop on Instagram, TikTok, WhatsApp, and Jumia, and our training walks you through selling cleanly on those channels first. If you already run a Shopify or WooCommerce store—or want to build one later—Revon Global supports that too.",
  },
  {
    q: "How do payments work in Tanzania?",
    a: "Your customers pay you directly using the local methods they already trust. When you place the order on revonglobal.com, you top up your Revon Global wallet via mobile money, bank transfer, or card. No complicated foreign bank setup required.",
  },
  {
    q: "How do I know the product from China is good quality before it ships?",
    a: "Revon Global sources through verified China factories and provides quality-check (QC) photos before dispatch. You can confirm the item matches what your customer ordered before it boards China → Tanzania air freight with tracking.",
  },
  {
    q: "I'm a complete beginner. Will I be able to keep up?",
    a: "Yes. The pilot is built specifically as a step-by-step breakdown—from choosing a product and pricing it for Tanzania, to posting your offer, taking your first order, and fulfilling through Revon Global. You also have the private Tanzania WhatsApp community and 1-on-1 coaching so you are never left guessing.",
  },
  {
    q: "Who is leading this pilot?",
    a: "The Tanzania pilot is led by Dr Boaz Mkumbo MD in partnership with Revon Global (revonglobal.com). Our focus is practical, transparent execution—helping Tanzanian sellers build real ecommerce businesses backed by a reliable China → Tanzania supply chain.",
  },
];

export default function HomePage() {
  return (
    <main className="bg-white text-[#111]">
      {/* Top Announcement Bar */}
      <div className="bg-[#111] px-4 py-2.5 text-center text-[12.5px] font-bold tracking-wide text-white sm:text-[13px]">
        TANZANIA PILOT · 100% FREE TRAINING &amp; 1-ON-1 COACHING · LIMITED PILOT COHORT ·{" "}
        <a
          href="#apply"
          className="text-[#e0a83a] underline decoration-[#e0a83a] underline-offset-2 hover:text-[#e8b54f]"
        >
          Apply free below
        </a>
      </div>

      {/* Minimal Crisp Header */}
      <header className="sticky top-0 z-40 border-b border-[#f1f1f1] bg-white/95 px-4 py-3 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <a href="#" className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#111111" />
              <path
                d="M19 46V18h14.5c6.9 0 11.5 3.8 11.5 9.7 0 4.5-2.6 7.7-6.9 8.9L46 46h-8.4l-6.8-8.3H26V46h-7Zm7-14.2h6.8c3.2 0 5.1-1.5 5.1-4.1s-1.9-4-5.1-4H26v8.1Z"
                fill="#FFFFFF"
              />
              <circle cx="47" cy="46" r="4.5" fill="#e0a83a" />
            </svg>
            <div className="leading-tight">
              <span className="block text-[15px] font-extrabold tracking-tight text-[#111]">
                Revon Global
              </span>
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8a8a8a]">
                Tanzania Pilot
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-[13.5px] font-bold text-[#555] md:flex">
            <a href="#how-it-works" className="transition hover:text-[#111]">
              How It Works
            </a>
            <a href="#roadmap" className="transition hover:text-[#111]">
              6-Step Breakdown
            </a>
            <a href="#offer" className="transition hover:text-[#111]">
              What You Get
            </a>
            <a href="#faq" className="transition hover:text-[#111]">
              FAQ
            </a>
          </nav>

          <a
            href="#apply"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#e0a83a] px-4 py-2 text-[13px] font-extrabold text-[#241804] transition hover:bg-[#e8b54f]"
          >
            Join Free Pilot
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      {/* SECTION 1: HERO */}
      <section className="bg-white px-4 pb-16 pt-8 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e1d8] bg-[#f6f4ef] px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#e0a83a]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#111]">
              Led by Dr Boaz Mkumbo MD · Backed by revonglobal.com
            </span>
          </div>

          <h1 className="mt-5 text-balance text-[30px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111] sm:mt-6 sm:text-[54px]">
            Start Dropshipping in Tanzania With Zero Upfront Stock,{" "}
            <span className={HIGHLIGHT}>Guided Step by Step for Free</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-balance text-[16.5px] leading-snug text-[#555] sm:mt-5 sm:text-[19px] sm:leading-relaxed">
            <b className="font-extrabold text-[#111]">Just your phone, your effort, and a real supply chain.</b> No
            capital trapped in inventory, no fake gurus,{" "}
            <i className="text-[#333]">no course fee—100% free during our Tanzania pilot.</i>
          </p>

          <ul className="mx-auto mt-6 grid max-w-xl gap-2.5 text-left text-[15px] font-semibold text-[#333] sm:text-[15.5px]">
            <li className="flex gap-2.5">
              <span className="font-black text-[#111]">✓</span>
              <span>
                <b className="font-extrabold text-[#111]">Free dropshipping training + private Tanzania WhatsApp community</b>{" "}
                for Instagram, TikTok, WhatsApp, Jumia, Shopify &amp; WooCommerce
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-black text-[#111]">✓</span>
              <span>
                <b className="font-extrabold text-[#111]">Personal 1-on-1 coaching</b> with Dr Boaz Mkumbo MD so you
                take your first real step instead of getting stuck alone
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-black text-[#111]">✓</span>
              <span>
                <b className="font-extrabold text-[#111]">China → Tanzania factory fulfillment</b> via{" "}
                <span className="font-extrabold text-[#111]">revonglobal.com</span> with QC photos, mobile
                money/bank/card wallet, and tracked air freight
              </span>
            </li>
          </ul>

          <div className="mt-8 flex flex-col items-center">
            <a href="#apply" className={CTA_BTN}>
              <span>JOIN THE FREE TANZANIA PILOT</span>
              <span aria-hidden="true">→</span>
            </a>
            <p className="mt-3 text-[13px] font-bold text-[#8a8a8a]">
              100% Free ($0) · Zero Stock Needed · Tanzania Sellers Only
            </p>
          </div>
        </div>

        {/* Centerpiece Visual Showcase Frame (VSL-style high-impact walkthrough box) */}
        <div id="how-it-works" className="mx-auto mt-12 max-w-4xl sm:mt-14">
          <div className="overflow-hidden rounded-3xl border-2 border-[#111] bg-[#111] text-white shadow-[0_28px_60px_-24px_rgba(0,0,0,0.4)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e0a83a]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">
                  Visual Order Breakdown · China → Tanzania
                </span>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-bold text-[#e0a83a]">
                Powered by revonglobal.com
              </span>
            </div>

            <div className="p-5 sm:p-8">
              <div className="text-center">
                <p className="text-[19px] font-extrabold tracking-tight text-white sm:text-[24px]">
                  How One Tanzania Dropshipping Order Moves —{" "}
                  <span className="text-[#e0a83a]">Without Buying Stock First</span>
                </p>
                <p className="mx-auto mt-1.5 max-w-2xl text-[14px] text-white/70 sm:text-[15px]">
                  Every step from your customer&apos;s WhatsApp or Instagram message to tracked air freight arriving in
                  Tanzania.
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
            Real workflow on revonglobal.com — no bulk inventory, no blind shipping, no foreign bank hurdles.
          </p>
        </div>
      </section>

      {/* SECTION 2: FOUNDER STORY — DR BOAZ MKUMBO MD & REVON GLOBAL */}
      <section className="bg-[#f6f4ef] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#111] sm:text-[42px]">
            Meet Your Host — Dr Boaz Mkumbo MD &amp;{" "}
            <span className={HIGHLIGHT}>Revon Global</span>
          </h2>

          <div className="mt-8 rounded-3xl border border-[#e5e1d8] bg-white p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-4 border-b border-[#ececec] pb-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#111] text-[22px] font-extrabold tracking-tight text-[#e0a83a]">
                BM
              </div>
              <div>
                <p className="text-[20px] font-extrabold tracking-tight text-[#111]">Dr Boaz Mkumbo MD</p>
                <p className="text-[14px] font-bold text-[#555]">
                  Founder &amp; Host · Revon Global Tanzania Pilot
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[16.5px] leading-relaxed text-[#333] sm:text-[17px]">
              <p>
                <b className="font-extrabold text-[#111]">I&apos;m Dr Boaz Mkumbo MD.</b>
              </p>
              <p>
                Across Tanzania, thousands of smart, hardworking people want to build an ecommerce business—but they hit
                the exact same wall: <b className="font-extrabold text-[#111]">you either risk millions of shillings buying stock upfront</b>{" "}
                that might not sell, or you try foreign dropshipping apps that weren&apos;t built for Tanzanian mobile
                money, local buyers, or reliable China → Tanzania air freight.
              </p>
              <p>
                That is why we built <b className="font-extrabold text-[#111]">Revon Global (revonglobal.com)</b>—a
                direct China → Tanzania sourcing and fulfillment platform where verified factories send you
                quality-check photos before dispatch, you fund orders via mobile money, bank, or card only after your
                customer pays, and every parcel ships by tracked air freight.
              </p>
              <p>
                Right now, we are opening our <b className="font-extrabold text-[#111]">Free Tanzania Pilot</b>. I am
                personally guiding pilot members through the training, our private Tanzania WhatsApp community, and
                1-on-1 coaching at <b className="font-extrabold text-[#111]">$0 cost</b>—so you can test the real
                system, build real momentum, and share an honest review when it works for you.
              </p>
            </div>

            <div className="mt-7 grid gap-3 border-t border-[#ececec] pt-6 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#f6f4ef] p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a8a8a]">Sourcing</p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#111]">Verified China Factories + QC Photos</p>
              </div>
              <div className="rounded-2xl bg-[#f6f4ef] p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a8a8a]">Payments</p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#111]">Mobile Money, Bank &amp; Card Wallet</p>
              </div>
              <div className="rounded-2xl bg-[#f6f4ef] p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a8a8a]">Fulfillment</p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#111]">Tracked China → TZ Air Freight</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OLD WAY VS REVON GLOBAL WAY */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#111] sm:text-[42px]">
            Why Most People Fail at Dropshipping in Tanzania vs.{" "}
            <span className={HIGHLIGHT}>The Revon Global Way</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[16.5px] leading-relaxed text-[#555]">
            <b className="text-[#111]">You don&apos;t have a motivation problem.</b> You have a supply-chain and guidance
            problem. Here is what changes inside the pilot.
          </p>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {/* The Old Way */}
            <div className="rounded-3xl border border-[#ececec] bg-[#f6f4ef] p-6 sm:p-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a8a]">
                The Old Way
              </p>
              <h3 className="mt-1.5 text-[20px] font-extrabold tracking-tight text-[#111]">
                Why Most Tanzanian Beginners Stay Stuck
              </h3>
              <ul className="mt-5 space-y-3.5 text-[15px] leading-snug text-[#444]">
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e5e1d8] text-[12px] font-black text-[#555]">
                    ✕
                  </span>
                  <span>
                    <b className="font-extrabold text-[#111]">Buying bulk stock upfront</b> and hoping customers buy it
                    before your cash runs dry
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e5e1d8] text-[12px] font-black text-[#555]">
                    ✕
                  </span>
                  <span>
                    <b className="font-extrabold text-[#111]">Blind shipping from unknown agents</b> with zero quality
                    checks and angry customers
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e5e1d8] text-[12px] font-black text-[#555]">
                    ✕
                  </span>
                  <span>
                    <b className="font-extrabold text-[#111]">Foreign platforms</b> built for US credit cards, not
                    Tanzanian mobile money or local buyers
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e5e1d8] text-[12px] font-black text-[#555]">
                    ✕
                  </span>
                  <span>
                    <b className="font-extrabold text-[#111]">Overpriced pre-recorded courses</b> that take your money
                    and leave you alone with zero 1-on-1 help
                  </span>
                </li>
              </ul>
            </div>

            {/* The Revon Global Way */}
            <div className="rounded-3xl border-2 border-[#111] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.28)] sm:p-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#a46a30]">
                The Revon Global Way
              </p>
              <h3 className="mt-1.5 text-[20px] font-extrabold tracking-tight text-[#111]">
                Built Specifically for Tanzanian Sellers
              </h3>
              <ul className="mt-5 space-y-3.5 text-[15px] leading-snug text-[#333]">
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111] text-[12px] font-black text-[#e0a83a]">
                    ✓
                  </span>
                  <span>
                    <b className="font-extrabold text-[#111]">Zero upfront stock required</b> — you collect payment from
                    your buyer first, then fulfill
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111] text-[12px] font-black text-[#e0a83a]">
                    ✓
                  </span>
                  <span>
                    <b className="font-extrabold text-[#111]">Real China factory QC photos</b> before dispatch + tracked
                    air freight to Tanzania
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111] text-[12px] font-black text-[#e0a83a]">
                    ✓
                  </span>
                  <span>
                    <b className="font-extrabold text-[#111]">Mobile money, bank, or card wallet</b> on revonglobal.com
                    — sell on IG, TikTok, WhatsApp, Jumia, or your store
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111] text-[12px] font-black text-[#e0a83a]">
                    ✓
                  </span>
                  <span>
                    <b className="font-extrabold text-[#111]">100% Free Training + WhatsApp Community + 1-on-1 Coaching</b>{" "}
                    so you actually launch and fulfill real orders
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE 6-STEP BREAKDOWN (100KADCHALLENGE TIMELINE RUN-SHEET STYLE) */}
      <section id="roadmap" className="bg-[#f6f4ef] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#111] sm:text-[42px]">
            Your Complete <span className={HIGHLIGHT}>6-Step Breakdown</span> From Free Application to Real Fulfilled
            Orders
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[17px] leading-relaxed text-[#555]">
            <b className="text-[#111]">No vague theory. No guesswork.</b> Here is the exact step-by-step path we walk you
            through inside the Free Tanzania Pilot—<i>from your first 60-second signup to your first real customer results.</i>
          </p>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#111] bg-white px-5 py-3.5 text-[#111] sm:px-6">
              <p className="text-[15px] font-extrabold">The Tanzania Pilot Run Sheet</p>
              <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-[#555]">
                6 Steps · 100% Free · Guided 1-on-1
              </p>
            </div>

            <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[31px] before:top-6 before:w-0.5 before:bg-[#e5e1d8] sm:before:left-[47px]">
              {STEPS.map((item) => (
                <li
                  key={item.step}
                  className="relative grid grid-cols-[64px_1fr] gap-3 sm:grid-cols-[96px_1fr] sm:gap-5"
                >
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="rounded-xl bg-[#111] px-2 py-1.5 text-center font-mono text-[11px] font-black leading-none text-white sm:px-3 sm:py-2 sm:text-[13px]">
                      {item.step}
                    </span>
                    <span className="mt-1.5 rounded-full border border-[#e5e1d8] bg-white px-2 py-0.5 text-[10px] font-bold text-[#555] sm:text-[11px]">
                      {item.tag}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-[#ececec] bg-white p-5 sm:p-6">
                    <h3 className="text-[19px] font-extrabold tracking-tight text-[#111] sm:text-[21px]">
                      {item.title}
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {item.bullets.map((b) => (
                        <li
                          key={b.lead}
                          className="flex gap-2.5 text-[15px] leading-snug text-[#444] sm:text-[15.5px]"
                        >
                          <span className="mt-0.5 shrink-0 font-black text-[#111]">→</span>
                          <span>
                            <b className="font-extrabold text-[#111]">{b.lead}</b> {b.rest}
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

      {/* SECTION 5: 6-CARD BENEFIT GRID */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#111] sm:text-[42px]">
            Stop Waiting for Huge Capital and Build a Real{" "}
            <span className={HIGHLIGHT}>Tanzania Ecommerce System</span>
          </h2>

          <div className="mx-auto mt-10 grid max-w-4xl gap-3.5 sm:grid-cols-2">
            {BENEFITS.map((item) => (
              <div key={item.title} className="flex gap-3.5 rounded-2xl border border-[#ececec] bg-white p-5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111] text-[13px] font-black text-white">
                  ✓
                </span>
                <div>
                  <p className="text-[17px] font-extrabold tracking-tight text-[#111]">{item.title}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#555]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: THE HONEST DEAL (BLACK-BORDERED PROMISE CARD) */}
      <section className="bg-[#f6f4ef] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-3xl border-2 border-[#111] bg-white p-7 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#111] text-[20px] font-extrabold text-[#e0a83a]">
              $0
            </div>

            <h2 className="mt-5 text-balance text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-[#111] sm:text-[36px]">
              Why Is Everything 100% Free? <span className={HIGHLIGHT}>Here Is The Honest Deal.</span>
            </h2>

            <div className="mt-6 space-y-3.5 text-[16.5px] leading-relaxed text-[#333] sm:text-[17px]">
              <p>
                <b className="font-extrabold text-[#111]">
                  There is no course fee and no hidden upsell waiting behind this form.
                </b>
              </p>
              <p>
                We are launching the Tanzania Pilot for <b className="font-extrabold text-[#111]">revonglobal.com</b>.
                Instead of pouring money into noisy ads, I would rather invest my time directly into Tanzanian
                sellers—giving you the training, the private WhatsApp community, and{" "}
                <b className="font-extrabold text-[#111]">personal 1-on-1 coaching for free.</b>
              </p>
              <p>
                All we ask in return is simple: <b className="font-extrabold text-[#111]">take real action</b>, test
                Revon Global&apos;s China → Tanzania fulfillment on real orders, and when you get real results,{" "}
                <i className="text-[#111]">share an honest review of your experience.</i>
              </p>
              <p className="pt-1 font-extrabold text-[#111]">
                You build your business. We earn genuine East African proof. Everyone wins.
              </p>
            </div>

            <p className="mt-6 font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-[#8a8a8a]">
              — Dr Boaz Mkumbo MD · Revon Global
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

      {/* SECTION 7: VALUE STACK ("EVERYTHING YOU GET INSIDE THE FREE PILOT") */}
      <section id="offer" className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#111] sm:text-[42px]">
            Everything You Get Inside the{" "}
            <span className={HIGHLIGHT}>Free Tanzania Pilot</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[17px] leading-relaxed text-[#555]">
            <b className="text-[#111]">One 60-second application. $0 pilot fee.</b> Full training, community, 1-on-1
            coaching, and direct access to <i>revonglobal.com</i>.
          </p>

          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-[#ececec] bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]">
            {STACK_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className={`flex gap-4 p-5 sm:p-6 ${
                  item.featured ? "bg-[#f6f4ef]" : idx > 0 ? "border-t border-[#f1f1f1]" : ""
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111] text-[15px] font-black text-white">
                  ✓
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <p className="text-[17.5px] font-extrabold tracking-tight text-[#111] sm:text-[18px]">
                      {item.title}
                    </p>
                    {item.badge && (
                      <span className="rounded-full bg-[#111] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-white">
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

            {/* Stack Total Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#111] bg-[#111] px-6 py-5 text-white">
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

      {/* SECTION 8: WHO THIS IS FOR / NOT FOR */}
      <section className="bg-[#f6f4ef] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#111] sm:text-[42px]">
            This Pilot Is Built for Serious{" "}
            <span className={HIGHLIGHT}>Tanzanian Action-Takers</span>
          </h2>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#ececec] bg-white p-6 sm:p-7">
              <p className="mb-4 text-[18px] font-extrabold text-[#111]">This is for you if:</p>
              <ul className="space-y-3">
                {FOR_YOU.map((line) => (
                  <li key={line} className="flex gap-3 text-[15.5px] leading-snug text-[#333]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111] text-[13px] font-black text-white">
                      ✓
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#ececec] bg-white p-6 sm:p-7">
              <p className="mb-4 text-[18px] font-extrabold text-[#111]">This isn&apos;t for you if:</p>
              <ul className="space-y-3">
                {NOT_FOR_YOU.map((line) => (
                  <li key={line} className="flex gap-3 text-[15.5px] leading-snug text-[#444]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f1eee7] text-[12px] font-black text-[#555]">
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

      {/* SECTION 9: FAQ ACCORDION */}
      <section id="faq" className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-balance text-center text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#111] sm:text-[42px]">
            Questions Tanzanian Sellers Ask{" "}
            <span className={HIGHLIGHT}>Before They Join</span>
          </h2>
          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL DARK HIGH-IMPACT CTA + APPLICATION FORM */}
      <section id="apply" className="bg-[#111] px-4 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#e0a83a]">
            Free Tanzania Pilot Cohort · Open Now
          </p>
          <h2 className="mt-3 text-balance text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px]">
            Stop Waiting for &ldquo;Someday&rdquo; — Take Your First Real Step With Us Today
          </h2>
          <div className="mx-auto mt-5 max-w-2xl space-y-2.5 text-[16.5px] leading-relaxed text-white/85 sm:text-[18px]">
            <p>
              <b className="text-white">Free training. Private Tanzania WhatsApp community. 1-on-1 coaching.</b> Backed
              by <span className="font-bold text-[#e0a83a]">revonglobal.com</span> China → Tanzania fulfillment.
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

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#111] px-4 py-10 text-center text-[13px] text-white/60">
        <div className="mx-auto max-w-3xl space-y-3">
          <p className="font-bold text-white/85">
            Revon Global · Free Tanzania Dropshipping Pilot · Led by Dr Boaz Mkumbo MD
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
              href="mailto:drmd.136@mail.grokbot.com"
              className="underline decoration-white/30 underline-offset-4 transition hover:text-white"
            >
              drmd.136@mail.grokbot.com
            </a>
          </div>
          <p className="mx-auto max-w-xl text-[12px] leading-relaxed text-white/45">
            Results depend on your product selection, marketing consistency, and execution. This pilot provides free
            training, community support, 1-on-1 coaching, and access to revonglobal.com—it is not a guarantee of income.
          </p>
        </div>
      </footer>
    </main>
  );
}
