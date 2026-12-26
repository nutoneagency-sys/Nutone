"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { scheduleScrollTriggerRefresh } from "@/lib/gsap";
import { PRICING_FAQ } from "@/lib/pricing";
import { PricingModalTrigger } from "../pricing-modal-trigger";
import { PricingSectionHeader } from "../pricing-section-header";
import { PricingFaqItem } from "./pricing-faq-item";

export function PricingFaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    PRICING_FAQ.items[0]?.id ?? null,
  );

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
    scheduleScrollTriggerRefresh(320);
  };

  return (
    <section
      id="pricing-faq"
      data-pricing-section=""
      aria-labelledby="pricing-faq-heading"
      className="relative w-full scroll-mt-10 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16 xl:gap-20">
        <div className="flex flex-col items-start">
          <PricingSectionHeader
            headingId="pricing-faq-heading"
            eyebrow={PRICING_FAQ.eyebrow}
            titlePrefix={PRICING_FAQ.titlePrefix}
            titleAccent={PRICING_FAQ.titleAccent}
            subtitle={PRICING_FAQ.subtitle}
            align="left"
          />

          <div data-pricing-reveal="" className="mt-8">
            <PricingModalTrigger
              variant="secondary"
              size="lg"
              rightIcon={
                <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
              }
              className="group h-12 px-7"
            >
              Ask About Your Project
            </PricingModalTrigger>
          </div>
        </div>

        <div
          data-pricing-reveal=""
          className="border-y border-navy/10"
        >
          {PRICING_FAQ.items.map((item, idx) => (
            <PricingFaqItem
              key={item.id}
              item={item}
              index={idx}
              isOpen={openId === item.id}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
