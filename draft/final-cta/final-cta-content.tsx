"use client";

import { ArrowRight } from "lucide-react";
import { Button, PlayButton } from "@/components/ui";

export interface FinalCtaContentProps {
  onStartProject: () => void;
  onLearnMore: () => void;
}

export function FinalCtaContent({
  onStartProject,
  onLearnMore,
}: FinalCtaContentProps) {
  return (
    <div className="relative z-20 flex max-w-[660px] flex-col items-start text-left">
      <div
        data-final-cta-eyebrow=""
        className="flex w-full max-w-[420px] items-center gap-4 sm:gap-5"
      >
        <p className="shrink-0 text-[12px] font-semibold uppercase tracking-[0.18em] text-navy/90 sm:text-[13px]">
          Start a Project
        </p>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-navy/38 via-navy/16 to-transparent"
        />
      </div>

      <h2
        id="final-cta-heading"
        data-final-cta-heading=""
        className="mt-5 font-display text-[clamp(2.65rem,6.3vw,5.65rem)] font-semibold leading-[1.03] tracking-[-0.036em] text-navy sm:mt-6"
      >
        Have an <span className="text-signal-blue">Idea</span>
        <br />
        in Mind?
      </h2>

      <p
        data-final-cta-copy=""
        className="mt-5 max-w-[490px] text-[15.5px] font-medium leading-[1.52] text-ink-secondary sm:mt-6 sm:text-[18.5px] lg:text-[20px]"
      >
        Let&apos;s turn your idea into a powerful digital solution.
        <br className="hidden sm:inline" /> Start your project with us today.
      </p>

      <div
        data-final-cta-actions=""
        className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-10 sm:gap-6"
      >
        <Button
          variant="secondary"
          size="lg"
          rightIcon={
            <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
          }
          onClick={onStartProject}
          className="group h-11 px-5 text-[13.5px] font-medium sm:h-[56px] sm:px-9 sm:text-[15.5px]"
        >
          Start a Project
        </Button>

        <span
          aria-hidden="true"
          className="hidden h-9 w-px bg-navy/30 sm:inline-block"
        />

        <div className="group inline-flex items-center gap-2 sm:gap-3">
          <PlayButton
            size="lg"
            aria-label="Learn more about NUTONE"
            onClick={onLearnMore}
            className="h-10 w-10 !border-navy/40 !bg-white/50 text-navy shadow-[var(--shadow-subtle)] backdrop-blur-[var(--blur-glass-sm)] group-hover:!border-navy/70 group-hover:!bg-white/85 group-hover:shadow-[var(--shadow-card)] sm:h-[54px] sm:w-[54px]"
          />
          <Button
            variant="ghost"
            size="md"
            onClick={onLearnMore}
            className="h-auto !px-1 py-2 text-[13.5px] font-semibold text-navy hover:bg-transparent group-hover:text-signal-blue sm:text-[15.5px]"
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}
