"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is the training and 1-on-1 coaching really 100% free?",
    a: "Yes—100% free during the Tanzania pilot. There are no course fees, no hidden upsells, and no upfront subscription required to join. Dr Boaz Mkumbo MD is running this pilot so Tanzanian sellers can learn the real workflow, test revonglobal.com on real products, and share an honest review once they see real results.",
  },
  {
    q: "Do I need capital to buy stock upfront?",
    a: "No. You do not buy bulk inventory or rent a warehouse. You only place an order on Revon Global after a customer in Tanzania pays you—then you pay the factory price plus shipping from your wallet and keep the profit margin.",
  },
  {
    q: "Do I need a Shopify website before I join?",
    a: "Not at all. Many Tanzanian sellers start right on Instagram, TikTok, or WhatsApp, while others use Shopify, WooCommerce, or Jumia. In the free training and 1-on-1 coaching, we help you set up the selling channel that fits where you are today.",
  },
  {
    q: "How do payments and shipping from China to Tanzania work on Revon Global?",
    a: "Once your customer pays you, you fund your Revon Global wallet using mobile money, bank transfer, or card and submit the order. Revon purchases directly from a verified China factory, sends you quality-check photos before dispatch, and ships via China → Tanzania air freight with live tracking.",
  },
  {
    q: "What happens right after I submit my application?",
    a: "Your details go straight to Dr Boaz's pilot onboarding team. We review your submission, email you the pilot onboarding instructions, and send your invite to the private Tanzania dropshipping WhatsApp community so you can begin training and schedule your 1-on-1 coaching step.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-xs">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.q} className="transition-colors">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-surface-muted/60 sm:px-7 sm:py-6"
            >
              <span className="text-[15px] font-semibold leading-snug text-ink sm:text-base">{item.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                  isOpen
                    ? "border-accent bg-accent text-white rotate-45"
                    : "border-line-strong bg-paper text-ink-soft"
                }`}
                aria-hidden="true"
              >
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3.5v9M3.5 8h9" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-[15px] leading-relaxed text-ink-soft sm:px-7 sm:pb-7">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
