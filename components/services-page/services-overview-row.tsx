import { ArrowDownRight } from "lucide-react";
import type { ServiceGroupId, ServiceOverviewCategory } from "@/lib/services-page";
import { ServicesAnchorLink } from "./services-anchor-link";

export interface ServicesOverviewRowProps {
  category: ServiceOverviewCategory;
}

const WAVE_PATHS: Record<ServiceGroupId, string> = {
  websites: "M2 18 C 14 6, 26 24, 42 10 C 52 2, 58 12, 62 8",
  ecommerce: "M2 14 C 12 22, 22 4, 34 14 C 46 24, 54 6, 62 12",
  "web-apps": "M2 22 C 12 18, 22 14, 32 10 C 42 6, 52 4, 62 2",
  "business-systems": "M2 18 L 16 18 C 22 18, 24 6, 32 6 L 40 6 C 48 6, 50 18, 62 18",
};

export function ServicesOverviewRow({ category }: ServicesOverviewRowProps) {
  return (
    <li
      data-services-reveal=""
      className="group relative border-b border-navy/12 transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)] first:border-t"
    >
      <ServicesAnchorLink
        targetId={category.anchorId}
        className="nt-focus-ring flex flex-col gap-4 rounded-[var(--radius-sm)] py-7 transition-[background-color,padding] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:bg-white/45 sm:grid sm:grid-cols-[72px_minmax(0,1fr)_auto] sm:items-start sm:gap-6 sm:px-4 sm:py-8 lg:grid-cols-[84px_minmax(0,1fr)_auto] lg:gap-8 lg:px-5 lg:py-9"
      >
        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-start sm:gap-3">
          <span className="font-display text-[13px] font-semibold tracking-[0.06em] text-signal-blue tabular-nums">
            {category.letter} &middot; {category.index}
          </span>
          <svg
            width="64"
            height="24"
            viewBox="0 0 64 24"
            fill="none"
            aria-hidden="true"
            className="text-signal-blue/45 transition-colors duration-[var(--duration-base)] group-hover:text-signal-blue"
          >
            <path
              d={WAVE_PATHS[category.id]}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-[1.2] tracking-[-0.022em] text-navy transition-colors duration-[var(--duration-base)] group-hover:text-signal-blue">
              {category.title}
            </h3>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              {category.accentNote}
            </span>
          </div>

          <p className="mt-2.5 text-[13px] font-semibold tracking-[0.01em] text-signal-blue-700">
            {category.scopeTags.join(" · ")}
          </p>

          <p className="mt-3 max-w-[56ch] text-[15px] font-medium leading-[1.6] text-ink-secondary sm:text-[15.5px]">
            {category.description}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-navy/16 bg-white/70 text-navy transition-[color,background-color,border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:border-signal-blue group-hover:bg-signal-blue group-hover:text-white group-hover:shadow-[var(--glow-signal-sm)] sm:mt-1"
        >
          <ArrowDownRight size={17} strokeWidth={1.85} />
        </span>
      </ServicesAnchorLink>
    </li>
  );
}
