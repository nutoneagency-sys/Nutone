"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaqAccordionItem } from "@/components/faq/faq-accordion-item";
import { SERVICES_FAQ_ITEMS } from "@/lib/services-page";
import { ServicesSectionHeader } from "./services-section-header";

export function ServicesFaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    SERVICES_FAQ_ITEMS[0]?.id ?? null,
  );

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="services-faq"
      data-services-section=""
      aria-labelledby="services-faq-heading"
      className="relative w-full overflow-x-clip border-t border-navy/8 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:items-start lg:gap-16 xl:gap-20">
        <div className="lg:sticky lg:top-28">
          <ServicesSectionHeader
            headingId="services-faq-heading"
            eyebrow="FAQ"
            titlePrefix="Questions About"
            titleAccent="Our Services?"
            subtitle="Direct answers on project scope, customization, design inclusion, integrations, and who we partner with."
          />

          <Link
            href="/faq"
            data-services-reveal=""
            className="nt-focus-ring mt-7 inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] text-[14px] font-semibold text-signal-blue underline decoration-signal-blue/35 underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:decoration-signal-blue"
          >
            <span>Browse all FAQs</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <div data-services-reveal="" className="border-t border-navy/12">
          {SERVICES_FAQ_ITEMS.map((item) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
