"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";

export interface FinalCtaContentProps {
  onStartProject: () => void;
  onSeeWork: () => void;
}

export function FinalCtaContent({
  onStartProject,
  onSeeWork,
}: FinalCtaContentProps) {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center text-center">
      <h2
        id="final-cta-heading"
        data-final-cta-heading=""
        className="mt-6 text-balance font-display text-[clamp(2.05rem,5vw,4rem)] font-semibold leading-[1.09] tracking-[-0.012em] text-navy sm:mt-7"
      >
        Got an Idea?
        <br />
        Give It a <span className="text-signal-blue">New Tone.</span>
      </h2>

      <p
        data-final-cta-copy=""
        className="mt-5 max-w-[340px] text-balance text-[15px] font-medium leading-[1.58] text-ink-secondary sm:mt-6 sm:max-w-[600px] sm:text-[17.5px] lg:max-w-[660px] lg:text-[19px]"
      >
        We design and build websites, apps, and digital systems made to stand
        apart &mdash; not blend in. Bring your vision, and let&apos;s turn it
        into something people actually remember.
      </p>

      <div
        data-final-cta-actions=""
        className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:mt-10 sm:gap-9"
      >
        <Button
          variant="secondary"
          size="lg"
          rightIcon={
            <ArrowRight size={17} strokeWidth={1.85} aria-hidden="true" />
          }
          onClick={onStartProject}
          className="group h-12 px-7 text-[14.5px] font-medium sm:h-[54px] sm:px-9 sm:text-[15.5px]"
        >
          Start a Project
        </Button>

        <Button
          variant="ghost"
          size="md"
          onClick={onSeeWork}
          className="relative h-auto rounded-[var(--radius-xs)] !px-0.5 pb-1.5 pt-1 text-[14.5px] font-semibold text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-navy/35 after:transition-colors after:duration-[var(--duration-base)] after:ease-[var(--ease-frequency)] hover:bg-transparent hover:text-signal-blue hover:after:bg-signal-blue sm:text-[15.5px]"
        >
          See Our Work
        </Button>
      </div>
    </div>
  );
}
