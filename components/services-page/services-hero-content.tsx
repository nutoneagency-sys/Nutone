import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { SERVICES_HERO } from "@/lib/services-page";
import { ServicesModalTrigger } from "./services-modal-trigger";

export function ServicesHeroContent() {
  return (
    <div className="flex flex-col items-start text-left">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-muted sm:mb-7"
      >
        <Link
          href="/"
          className="nt-focus-ring rounded-[var(--radius-xs)] transition-colors duration-[var(--duration-fast)] hover:text-navy"
        >
          Home
        </Link>
        <ChevronRight
          size={13}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-ink-subtle"
        />
        <span aria-current="page" className="font-semibold text-navy">
          Services
        </span>
      </nav>

      <div className="inline-flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className="h-px w-9 bg-signal-blue/80 sm:w-12"
        />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-signal-blue sm:text-[12px]">
          {SERVICES_HERO.eyebrow}
        </p>
      </div>

      <h1
        id="services-hero-heading"
        className="mt-5 text-balance font-display text-[clamp(2.25rem,4.3vw,4rem)] font-semibold leading-[1.07] tracking-[-0.032em] text-navy sm:mt-6"
      >
        {SERVICES_HERO.titleLineOne}
        <br />
        {SERVICES_HERO.titleLineTwoPrefix}{" "}
        <span className="whitespace-nowrap text-signal-blue">
          {SERVICES_HERO.titleLineTwoAccent}
        </span>
      </h1>

      <p className="mt-5 max-w-[54ch] text-[16px] font-medium leading-[1.65] text-ink-secondary sm:mt-6 sm:text-[18px]">
        {SERVICES_HERO.description}
      </p>

      <div className="mt-8 flex w-full flex-col items-start gap-4 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-7">
        <ServicesModalTrigger
          variant="primary"
          size="lg"
          rightIcon={
            <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
          }
          className="group h-12 w-full px-7 text-[14.5px] font-medium sm:h-[52px] sm:w-auto sm:px-8 sm:text-[15px]"
        >
          {SERVICES_HERO.primaryCta}
        </ServicesModalTrigger>

        <Link
          href={SERVICES_HERO.secondaryHref}
          className="nt-focus-ring relative inline-flex items-center rounded-[var(--radius-xs)] px-0.5 pb-1.5 pt-1 text-[14.5px] font-semibold text-navy transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-navy/35 after:transition-colors after:duration-[var(--duration-base)] after:ease-[var(--ease-frequency)] hover:text-signal-blue hover:after:bg-signal-blue sm:text-[15px]"
        >
          <span>{SERVICES_HERO.secondaryCta}</span>
        </Link>
      </div>

      <p className="mt-7 text-[12.5px] font-medium tracking-[0.04em] text-ink-muted sm:mt-9">
        {SERVICES_HERO.concept}
      </p>
    </div>
  );
}
