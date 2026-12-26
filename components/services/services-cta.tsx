import { ArrowRight } from "lucide-react";
import { SectionLink } from "@/components/ui/section-link";

export function ServicesCta() {
  return (
    <div className="mt-10 flex justify-center sm:mt-12 lg:mt-14">
      <SectionLink
        href="/#final-cta"
        scrollTarget="final-cta"
        className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-7 text-[14.5px] font-medium text-white select-none sm:h-[52px] sm:px-8 sm:text-[15px]"
      >
        <span>Explore All Services</span>
        <ArrowRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
        />
      </SectionLink>
    </div>
  );
}
