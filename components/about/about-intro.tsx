import { ArrowRight } from "lucide-react";
import { SectionLink } from "@/components/ui/section-link";

export function AboutIntro() {
  return (
    <div className="flex flex-col items-start text-left">
      <div className="inline-flex items-center gap-3.5 sm:gap-4">
        <span
          aria-hidden="true"
          className="h-px w-10 bg-signal-blue/70 sm:w-12"
        />
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-signal-blue sm:text-[13px]">
          About NUTONE
        </p>
      </div>

      <h2
        id="about-heading"
        className="mt-5 font-display text-[clamp(2.125rem,3.9vw,3.5rem)] font-semibold leading-[1.09] tracking-[-0.028em] text-navy sm:mt-6"
      >
        A New Frequency.
        <br />
        A New <span className="text-signal-blue">Perspective.</span>
      </h2>

      <p className="mt-5 max-w-[490px] text-[15.5px] font-medium leading-[1.62] text-ink-secondary sm:mt-6 sm:text-[17px] lg:text-[17.5px]">
        NUTONE is a hybrid digital agency and creative studio uniting agency
        professionalism, creative thinking, and digital product development to
        turn ideas into meaningful digital solutions.
      </p>

      <div className="mt-7 sm:mt-9">
        <SectionLink
          href="/#process"
          scrollTarget="process"
          className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-7 text-[14.5px] font-medium text-white select-none sm:h-[52px] sm:px-8 sm:text-[15px]"
        >
          <span>Discover Our Approach</span>
          <ArrowRight
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
          />
        </SectionLink>
      </div>
    </div>
  );
}
