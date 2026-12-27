import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SERVICES_FINAL_CTA } from "@/lib/services-page";
import { ServicesModalTrigger } from "./services-modal-trigger";

export function ServicesFinalCtaContent() {
  return (
    <div className="relative z-10 mx-auto flex max-w-[780px] flex-col items-center text-center">
      <div className="inline-flex items-center gap-3.5 sm:gap-4">
        <span
          aria-hidden="true"
          className="h-px w-9 bg-signal-blue/75 sm:w-12"
        />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-signal-blue sm:text-[12px]">
          {SERVICES_FINAL_CTA.eyebrow}
        </p>
        <span
          aria-hidden="true"
          className="h-px w-9 bg-signal-blue/75 sm:w-12"
        />
      </div>

      <h2
        id="services-final-cta-heading"
        className="mt-5 text-balance font-display text-[clamp(2.25rem,5vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-navy sm:mt-6"
      >
        {SERVICES_FINAL_CTA.titlePrefix}{" "}
        <span className="text-signal-blue">
          {SERVICES_FINAL_CTA.titleAccent}
        </span>
      </h2>

      <p className="mt-5 max-w-[46ch] text-[16px] font-medium leading-[1.64] text-ink-secondary sm:mt-6 sm:text-[18.5px]">
        {SERVICES_FINAL_CTA.description}
      </p>

      <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:mt-10 sm:w-auto sm:flex-row sm:gap-6">
        <ServicesModalTrigger
          variant="primary"
          size="lg"
          rightIcon={
            <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
          }
          className="group h-12 w-full px-8 text-[15px] font-medium sm:h-[54px] sm:w-auto sm:px-9"
        >
          {SERVICES_FINAL_CTA.primaryCta}
        </ServicesModalTrigger>

        <Link
          href={SERVICES_FINAL_CTA.secondaryHref}
          className="nt-focus-ring inline-flex h-12 w-full items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border-navy)]/80 bg-white/60 px-8 text-[15px] font-medium text-navy transition-[color,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:border-navy hover:bg-white/90 sm:h-[54px] sm:w-auto sm:px-9"
        >
          {SERVICES_FINAL_CTA.secondaryCta}
        </Link>
      </div>
    </div>
  );
}
