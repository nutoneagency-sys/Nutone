"use client";

import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PricingFaqEntry } from "@/lib/pricing";

export interface PricingFaqItemProps {
  item: PricingFaqEntry;
  index: number;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

/**
 * Open hairline-ruled accordion item sitting directly on the luminous canvas
 * (no boxed white container), matching the homepage editorial typography.
 */
export function PricingFaqItem({
  item,
  index,
  isOpen,
  onToggle,
}: PricingFaqItemProps) {
  const triggerId = `pricing-faq-trigger-${item.id}`;
  const panelId = `pricing-faq-panel-${item.id}`;
  const displayIndex = String(index + 1).padStart(2, "0");

  return (
    <div className="border-b border-navy/10 last:border-b-0">
      <h3 className="m-0">
        <button
          id={triggerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(item.id)}
          className="nt-focus-ring group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)] sm:gap-6 sm:py-6"
        >
          <span className="flex items-start gap-3.5 sm:items-center sm:gap-5">
            <span className="mt-0.5 w-6 shrink-0 font-sans text-[12.5px] font-semibold tracking-[0.06em] text-signal-blue tabular-nums sm:mt-0 sm:w-7 sm:text-[13px]">
              {displayIndex}
            </span>
            <span className="font-display text-[17px] font-semibold leading-[1.35] tracking-[-0.018em] text-navy transition-colors duration-[var(--duration-fast)] group-hover:text-signal-blue sm:text-[19.5px]">
              {item.question}
            </span>
          </span>

          <span
            aria-hidden="true"
            className={cn(
              "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[color,background-color,border-color,transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] sm:h-10 sm:w-10",
              isOpen
                ? "rotate-45 border-signal-blue bg-signal-blue text-white shadow-[var(--glow-signal-sm)]"
                : "border-navy/20 bg-white/65 text-navy group-hover:border-signal-blue group-hover:bg-white group-hover:text-signal-blue",
            )}
          >
            <Plus size={17} strokeWidth={2} />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={cn(
          "grid transition-[grid-template-rows,opacity,visibility] duration-[var(--duration-slow)] ease-[var(--ease-frequency)]",
          isOpen
            ? "visible grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="whitespace-pre-line pb-6 pl-[2.375rem] pr-4 text-[15px] font-medium leading-[1.68] text-ink-secondary sm:pb-7 sm:pl-[3rem] sm:pr-14 sm:text-[16px]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
