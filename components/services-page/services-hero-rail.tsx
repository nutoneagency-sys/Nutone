import { ArrowDownRight } from "lucide-react";
import { SERVICE_OVERVIEW_CATEGORIES } from "@/lib/services-page";
import { ServicesAnchorLink } from "./services-anchor-link";

export function ServicesHeroRail() {
  return (
    <nav
      aria-label="Service categories"
      className="relative z-10 mx-auto mt-12 w-full max-w-[1320px] border-t border-navy/10 pt-5 sm:mt-14 lg:mt-16"
    >
      <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 sm:gap-x-8">
        {SERVICE_OVERVIEW_CATEGORIES.map((category) => (
          <li key={category.id}>
            <ServicesAnchorLink
              targetId={category.anchorId}
              className="nt-focus-ring group flex items-baseline justify-between gap-2 rounded-[var(--radius-xs)] py-1 text-left transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)]"
            >
              <span className="flex min-w-0 items-baseline gap-2.5">
                <span className="font-sans text-[11px] font-semibold tracking-[0.08em] text-signal-blue tabular-nums">
                  {category.index}
                </span>
                <span className="truncate font-display text-[13.5px] font-semibold tracking-[-0.01em] text-navy transition-colors duration-[var(--duration-fast)] group-hover:text-signal-blue sm:text-[14px]">
                  {category.title}
                </span>
              </span>
              <ArrowDownRight
                size={14}
                strokeWidth={1.85}
                aria-hidden="true"
                className="shrink-0 text-ink-subtle transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-signal-blue"
              />
            </ServicesAnchorLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
