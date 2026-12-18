"use client";

import { useState } from "react";

export type FaqItem = {
  q: string;
  a: string;
};

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border bg-white transition ${
              isOpen ? "border-[#d9d4ca] shadow-[0_10px_28px_-20px_rgba(0,0,0,0.22)]" : "border-[#e8e2d5] hover:border-[#d9d4ca]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="text-[16px] font-extrabold leading-snug tracking-tight text-[#1c1c1c] sm:text-[17px]">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[20px] font-black leading-none text-[#1c1c1c] transition-transform duration-200 ${
                  isOpen ? "rotate-45 bg-[#f6f4ef]" : "bg-transparent"
                }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <p className="text-[15.5px] leading-relaxed text-[#444]">{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
