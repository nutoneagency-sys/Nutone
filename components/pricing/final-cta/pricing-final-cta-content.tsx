import { ArrowRight } from "lucide-react";
import { PRICING_FINAL_CTA } from "@/lib/pricing";
import { PricingModalTrigger } from "../pricing-modal-trigger";

export function PricingFinalCtaContent() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center text-center">
      <div className="inline-flex items-center gap-3.5 sm:gap-4">
        <span aria-hidden="true" className="h-px w-9 bg-signal-blue/70 sm:w-12" />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-signal-blue sm:text-[12.5px]">
          {PRICING_FINAL_CTA.eyebrow}
        </p>
        <span aria-hidden="true" className="h-px w-9 bg-signal-blue/70 sm:w-12" />
      </div>

      <h2
        id="pricing-final-cta-heading"
        className="mt-6 text-balance font-display text-[clamp(2.1rem,5vw,4rem)] font-semibold leading-[1.09] tracking-[-0.018em] text-navy sm:mt-7"
      >
        {PRICING_FINAL_CTA.titleLineOne}
        <br />
        {PRICING_FINAL_CTA.titleLineTwoPrefix}{" "}
        <span className="text-signal-blue">
          {PRICING_FINAL_CTA.titleLineTwoAccent}
        </span>
      </h2>

      <p className="mt-5 max-w-[540px] text-balance text-[15.5px] font-medium leading-[1.6] text-ink-secondary sm:mt-6 sm:text-[18px] lg:max-w-[600px] lg:text-[19px]">
        {PRICING_FINAL_CTA.copy}
      </p>

      <div className="mt-8 sm:mt-10">
        <PricingModalTrigger
          variant="secondary"
          size="lg"
          rightIcon={
            <ArrowRight size={17} strokeWidth={1.85} aria-hidden="true" />
          }
          className="group h-12 px-8 text-[15px] font-medium sm:h-[54px] sm:px-9 sm:text-[15.5px]"
        >
          {PRICING_FINAL_CTA.buttonLabel}
        </PricingModalTrigger>
      </div>

      <p className="mt-6 text-[13.5px] font-medium text-ink-muted sm:text-[14.5px]">
        {PRICING_FINAL_CTA.supportingLine}
      </p>
    </div>
  );
}
