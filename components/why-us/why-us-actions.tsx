import { ArrowRight } from "lucide-react";
import { SectionLink } from "@/components/ui/section-link";

export function WhyUsActions() {
  return (
    <div
      data-why-us-actions=""
      className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-6"
    >
      <SectionLink
        href="/#about"
        scrollTarget="about"
        className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-7 text-[14.5px] font-medium text-white select-none sm:h-[52px] sm:px-8 sm:text-[15px]"
      >
        <span>More About Us</span>
        <ArrowRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
        />
      </SectionLink>

      <span
        aria-hidden="true"
        className="hidden h-8 w-px bg-navy/25 sm:inline-block"
      />

      <p className="text-[11.5px] font-semibold uppercase tracking-[0.09em] text-signal-blue sm:text-[12px]">
        A New Frequency. A New Perspective.
      </p>
    </div>
  );
}
