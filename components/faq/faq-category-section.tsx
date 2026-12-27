"use client";

import { useState } from "react";
import { StatusDot } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { FaqCategoryData } from "@/lib/faq";
import { FaqAccordionItem } from "./faq-accordion-item";

export interface FaqCategorySectionProps {
  category: FaqCategoryData;
  showTopDivider?: boolean;
  isFirst?: boolean;
  isLast?: boolean;
}

export function FaqCategorySection({
  category,
  showTopDivider = false,
  isFirst = false,
  isLast = false,
}: FaqCategorySectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    category.defaultOpenFirst ? (category.items[0]?.id ?? null) : null,
  );

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const headingId = `${category.id}-heading`;

  return (
    <section
      id={category.id}
      data-faq-section=""
      aria-labelledby={headingId}
      className={cn(
        "relative z-10 w-full px-5 sm:px-8 lg:px-14",
        isFirst
          ? "pb-10 sm:pb-14 lg:pb-16"
          : isLast
            ? "pb-16 sm:pb-20 lg:pb-24"
            : "pb-10 sm:pb-14 lg:pb-16",
      )}
    >
      <div className="mx-auto w-full max-w-[920px]">
        {showTopDivider && (
          <div
            aria-hidden="true"
            className="relative mb-14 flex items-center sm:mb-20 lg:mb-24"
          >
            <span className="h-px w-full bg-gradient-to-r from-signal-blue/45 via-navy/12 to-transparent" />
            <span className="absolute -left-1 flex items-center justify-center rounded-full shadow-[var(--glow-signal-dot)]">
              <StatusDot tone="active" halo />
            </span>
          </div>
        )}

        <header
          className={cn(
            "flex flex-col items-start",
            isFirst
              ? "pt-14 sm:pt-20 lg:pt-24"
              : !showTopDivider && "pt-6 sm:pt-8 lg:pt-10",
          )}
        >
          <p
            data-faq-reveal=""
            className="font-sans text-[11.5px] font-medium uppercase leading-[1.5] tracking-[0.12em] text-ink-muted sm:text-[12px]"
          >
            <span>{category.labelPrefix}</span>{" "}
            <span className="whitespace-nowrap">{category.labelCount}</span>
          </p>

          <h2
            id={headingId}
            data-faq-reveal=""
            className="mt-3.5 text-balance font-display text-[clamp(2rem,4.1vw,3.1rem)] font-semibold leading-[1.09] tracking-[-0.028em] text-[#17191C] sm:mt-4"
          >
            {category.titlePrefix}{" "}
            <span className="whitespace-nowrap text-signal-blue">
              {category.titleAccent}
            </span>
            {category.titleSuffix ? ` ${category.titleSuffix}` : null}
          </h2>
        </header>

        <div
          data-faq-reveal=""
          className="mt-7 border-t border-navy/12 sm:mt-8"
        >
          {category.items.map((item) => (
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
