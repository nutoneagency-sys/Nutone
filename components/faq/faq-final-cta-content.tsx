import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FAQ_FINAL_CTA } from "@/lib/faq";
import { FaqModalTrigger } from "./faq-modal-trigger";

export function FaqFinalCtaContent() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center text-center">
      <div className="inline-flex items-center gap-3.5 sm:gap-4">
        <span aria-hidden="true" className="h-px w-9 bg-signal-blue/70 sm:w-12" />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-signal-blue sm:text-[12.5px]">
          {FAQ_FINAL_CTA.eyebrow}
        </p>
        <span aria-hidden="true" className="h-px w-9 bg-signal-blue/70 sm:w-12" />
      </div>

      <h2
        id="faq-final-cta-heading"
        className="mt-6 text-balance font-display text-[clamp(2.1rem,5vw,4rem)] font-semibold leading-[1.09] tracking-[-0.018em] text-navy sm:mt-7"
      >
        {FAQ_FINAL_CTA.titlePrefix}{" "}
        <br />
        {FAQ_FINAL_CTA.titleLineTwoPrefix}{" "}
        <span className="text-signal-blue">{FAQ_FINAL_CTA.titleAccent}</span>
      </h2>

      <p className="mt-5 max-w-[540px] text-balance text-[15.5px] font-medium leading-[1.6] text-ink-secondary sm:mt-6 sm:text-[18px] lg:max-w-[600px] lg:text-[19px]">
        {FAQ_FINAL_CTA.description}
      </p>

      <div className="mt-8 sm:mt-10">
        <FaqModalTrigger
          variant="secondary"
          size="lg"
          rightIcon={
            <ArrowRight size={17} strokeWidth={1.85} aria-hidden="true" />
          }
          className="group h-12 px-8 text-[15px] font-medium sm:h-[54px] sm:px-9 sm:text-[15.5px]"
        >
          {FAQ_FINAL_CTA.primaryCta}
        </FaqModalTrigger>
      </div>

      <p className="mt-6 text-[13.5px] font-medium text-ink-muted sm:text-[14.5px]">
        {FAQ_FINAL_CTA.supportingPrefix}{" "}
        <Link
          href={FAQ_FINAL_CTA.contactHref}
          className="nt-focus-ring whitespace-nowrap rounded-[var(--radius-xs)] font-semibold text-navy underline decoration-navy/30 underline-offset-4 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:text-signal-blue hover:decoration-signal-blue"
        >
          {FAQ_FINAL_CTA.contactLabel}
        </Link>
      </p>
    </div>
  );
}
