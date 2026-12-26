"use client";

import { ArrowRight } from "lucide-react";
import { SectionLink } from "@/components/ui/section-link";
import { WorkShowcaseNavButtons } from "./work-showcase-nav-buttons";

export interface WorkShowcaseCopyProps {
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function WorkShowcaseCopy({
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: WorkShowcaseCopyProps) {
  return (
    <div className="flex max-w-[440px] flex-col items-start">
      <div
        data-showcase-eyebrow=""
        className="inline-flex items-center gap-3.5 sm:gap-4"
      >
        <span
          data-showcase-eyebrow-line=""
          aria-hidden="true"
          className="h-px w-10 origin-left bg-signal-blue/80 sm:w-12"
        />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-signal-blue sm:text-[12.5px]">
          Selected Work
        </p>
      </div>

      <h2
        id="work-showcase-heading"
        data-showcase-heading=""
        className="mt-5 font-display text-[clamp(2.35rem,4.7vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-navy sm:mt-6"
      >
        Digital Work.
        <span className="block ">Real <span className="text-signal-blue">Impact.</span></span>
      </h2>

      <p
        data-showcase-description=""
        className="mt-5 max-w-[350px] text-[15.5px] font-medium leading-[1.56] text-ink-secondary sm:mt-6 sm:text-[17.5px]"
      >
        Where strategy, design, and technology become real digital work.
      </p>

      <div
        data-showcase-controls=""
        className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
      >
        <div className="hidden items-center gap-4 lg:flex">
          <WorkShowcaseNavButtons
            canGoPrev={canGoPrev}
            canGoNext={canGoNext}
            onPrev={onPrev}
            onNext={onNext}
          />

          <span
            aria-hidden="true"
            className="mx-1 inline-block h-8 w-px bg-navy/25"
          />
        </div>

        <SectionLink
          href="/#final-cta"
          scrollTarget="final-cta"
          className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-11 items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-6 text-[14.5px] font-medium text-white select-none sm:h-12 sm:px-7 sm:text-[15px]"
        >
          <span>Explore All Work</span>
          <ArrowRight
            size={16}
            strokeWidth={1.8}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
          />
        </SectionLink>
      </div>
    </div>
  );
}
