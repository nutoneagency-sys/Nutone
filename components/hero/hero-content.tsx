"use client";

import { ArrowRight } from "lucide-react";
import { Button, PlayButton } from "@/components/ui";
import { SectionLink } from "@/components/ui/section-link";

export interface HeroContentProps {
  onWatchIntro: () => void;
}

export function HeroContent({ onWatchIntro }: HeroContentProps) {
  return (
    <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-[26vh] pt-6 mt-25 text-center sm:px-8 sm:pb-[27vh] lg:pb-[28vh] lg:pt-4">
      <h1 className="font-display text-[clamp(2.5rem,7.5vw,5.25rem)] font-semibold leading-[1.06] tracking-[-0.032em] text-navy">
        A New <span className="text-signal-blue">Tone</span>
        <br />
        to Your Ideas.
      </h1>

      <p className="mt-4 max-w-[540px] text-[15px] font-medium leading-[1.52] text-ink-secondary sm:mt-5 sm:text-[18px] lg:text-[19px]">
        A hybrid digital agency and creative studio
        <br className="hidden sm:inline" /> turning ideas into websites, apps,
        and digital systems.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-5 sm:mt-8 sm:gap-7">
        <SectionLink
          href="/#final-cta"
          scrollTarget="final-cta"
          className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-7 text-[14.5px] font-medium text-white select-none sm:h-[52px] sm:px-8 sm:text-[15px]"
        >
          <span>Start a Project</span>
          <ArrowRight
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
          />
        </SectionLink>

        <div className="group inline-flex items-center gap-2.5">
          <PlayButton
            size="lg"
            aria-label="Watch intro"
            onClick={onWatchIntro}
            className="!border-navy/35 !bg-white/45 text-navy shadow-[var(--shadow-subtle)] backdrop-blur-[var(--blur-glass-sm)] group-hover:!border-navy/60 group-hover:!bg-white/80 group-hover:shadow-[var(--shadow-card)] sm:h-12 sm:w-12"
          />
          <Button
            variant="ghost"
            size="md"
            onClick={onWatchIntro}
            className="h-auto !px-1 py-2 text-[14.5px] font-semibold text-navy hover:bg-transparent group-hover:text-signal-blue sm:text-[15px]"
          >
            Watch Intro
          </Button>
        </div>
      </div>
    </div>
  );
}
