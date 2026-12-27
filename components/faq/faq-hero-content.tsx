import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { StatusDot } from "@/components/ui";
import { FAQ_HERO } from "@/lib/faq";
import { FaqModalTrigger } from "./faq-modal-trigger";

export function FaqHeroContent() {
  return (
    <div className="flex flex-col items-start text-left">
      <div className="inline-flex items-center gap-3.5">
        <span aria-hidden="true" className="h-px w-9 bg-signal-blue/75 sm:w-12" />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-signal-blue sm:text-[12px]">
          {FAQ_HERO.eyebrow}
        </p>
      </div>

      <h1
        id="faq-hero-heading"
        className="mt-5 text-balance font-display text-[clamp(2.55rem,5.4vw,4.65rem)] font-semibold leading-[1.05] tracking-[-0.032em] text-[#17191C] sm:mt-6"
      >
        {FAQ_HERO.titleLineOne}{" "}
        <br />
        {FAQ_HERO.titleLineTwoPrefix}{" "}
        <span className="text-signal-blue">{FAQ_HERO.titleLineTwoAccent}</span>
      </h1>

      <p className="mt-5 max-w-[52ch] text-[16px] font-medium leading-[1.64] text-ink-secondary sm:mt-6 sm:text-[18px]">
        {FAQ_HERO.subtitle}
      </p>

      <div className="mt-8 flex w-full flex-col items-start gap-4 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-7">
        <FaqModalTrigger
          variant="secondary"
          size="lg"
          rightIcon={
            <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
          }
          className="group h-12 w-full px-7 text-[14.5px] font-medium sm:h-[52px] sm:w-auto sm:px-8 sm:text-[15px]"
        >
          {FAQ_HERO.primaryCta}
        </FaqModalTrigger>

        <Link
          href={FAQ_HERO.servicesHref}
          className="nt-focus-ring relative inline-flex items-center rounded-[var(--radius-xs)] px-0.5 pb-1.5 pt-1 text-[14.5px] font-semibold text-[#17191C] transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-navy/35 after:transition-colors after:duration-[var(--duration-base)] after:ease-[var(--ease-frequency)] hover:text-signal-blue hover:after:bg-signal-blue sm:text-[15px]"
        >
          <span>{FAQ_HERO.secondaryCta}</span>
        </Link>
      </div>

      {/* Quiet factual index line separated by a subtle hairline */}
      <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-navy/10 pt-5 text-[13px] font-semibold tracking-[0.02em] text-ink-secondary sm:mt-11 sm:text-[13.5px]">
        <span className="inline-flex items-center gap-2">
          <StatusDot tone="active" halo className="gap-0" />
          <span>{FAQ_HERO.totalTopicsLabel}</span>
        </span>
        <span aria-hidden="true" className="h-3.5 w-px bg-navy/18" />
        <span className="tabular-nums">{FAQ_HERO.totalQuestionsLabel}</span>
      </div>
    </div>
  );
}
