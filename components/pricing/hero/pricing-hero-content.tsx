import { ArrowDownRight, ArrowRight } from "lucide-react";
import { StatusDot } from "@/components/ui";
import { PRICING_HERO } from "@/lib/pricing";
import { PricingAnchorLink } from "../pricing-anchor-link";
import { PricingModalTrigger } from "../pricing-modal-trigger";

export function PricingHeroContent() {
  return (
    <div className="relative z-20 mx-auto flex w-full max-w-[920px] flex-col items-center pt-10 text-center sm:pt-14 lg:pt-16">
      <div className="inline-flex items-center gap-3.5 sm:gap-4">
        <span aria-hidden="true" className="h-px w-10 bg-navy/22 sm:w-14" />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ink-secondary sm:text-[12.5px]">
          {PRICING_HERO.eyebrow}
        </p>
        <span aria-hidden="true" className="h-px w-10 bg-navy/22 sm:w-14" />
      </div>

      <h1
        id="pricing-hero-heading"
        className="mt-5 text-balance font-display text-[clamp(2.55rem,6.8vw,5.15rem)] font-semibold leading-[1.05] tracking-[-0.032em] text-navy sm:mt-6"
      >
        {PRICING_HERO.titleLineOne}
        <br />
        {PRICING_HERO.titleLineTwoPrefix}{" "}
        <span className="text-signal-blue">{PRICING_HERO.titleLineTwoAccent}</span>
      </h1>

      <p className="mt-5 max-w-[600px] text-balance text-[15.5px] font-medium leading-[1.58] text-ink-secondary sm:mt-6 sm:text-[18.5px]">
        {PRICING_HERO.subtitle}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:mt-9 sm:gap-6">
        <PricingAnchorLink
          targetId="project-pricing"
          className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-7 text-[14.5px] font-medium text-white select-none sm:h-[52px] sm:px-8 sm:text-[15px]"
        >
          <span>{PRICING_HERO.primaryCta}</span>
          <ArrowDownRight
            size={16}
            strokeWidth={1.85}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          />
        </PricingAnchorLink>

        <PricingModalTrigger
          variant="ghost"
          size="lg"
          rightIcon={
            <ArrowRight size={15} strokeWidth={1.9} aria-hidden="true" />
          }
          className="relative h-auto rounded-[var(--radius-xs)] !px-0.5 pb-1.5 pt-1 text-[14.5px] font-semibold text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-navy/35 after:transition-colors after:duration-[var(--duration-base)] after:ease-[var(--ease-frequency)] hover:bg-transparent hover:text-signal-blue hover:after:bg-signal-blue sm:text-[15px]"
        >
          {PRICING_HERO.secondaryCta}
        </PricingModalTrigger>
      </div>

      <p className="mt-6 inline-flex items-center gap-2.5 text-[13px] font-semibold text-ink-secondary sm:mt-7 sm:text-[13.5px]">
        <StatusDot tone="active" halo className="gap-0" />
        <span>{PRICING_HERO.supportingNote}</span>
      </p>
    </div>
  );
}
