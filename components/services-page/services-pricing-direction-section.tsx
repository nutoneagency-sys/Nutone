import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PRICING_DIRECTION } from "@/lib/services-page";

export function ServicesPricingDirectionSection() {
  return (
    <section
      id="pricing-direction"
      data-services-section=""
      aria-labelledby="services-pricing-direction-heading"
      className="relative w-full overflow-x-clip px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-28 xl:px-16"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <div
          data-services-reveal=""
          className="nt-glass-panel relative overflow-hidden rounded-[28px] p-7 sm:p-10 lg:p-14"
        >
          {/* Soft upper-right Signal Blue glow accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(65, 105, 225, 0.16) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="inline-flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="h-px w-9 bg-signal-blue/75 sm:w-12"
                />
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-signal-blue sm:text-[12px]">
                  {PRICING_DIRECTION.eyebrow}
                </p>
              </div>

              <h2
                id="services-pricing-direction-heading"
                className="mt-4 text-balance font-display text-[clamp(1.9rem,3.6vw,2.95rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-navy"
              >
                {PRICING_DIRECTION.titlePrefix}
                <br className="hidden sm:inline" />{" "}
                <span className="text-signal-blue">
                  {PRICING_DIRECTION.titleAccent}
                </span>
              </h2>

              <p className="mt-4 max-w-[54ch] text-[15.5px] font-medium leading-[1.64] text-ink-secondary sm:text-[17px]">
                {PRICING_DIRECTION.description}
              </p>
            </div>

            <Link
              href={PRICING_DIRECTION.ctaHref}
              className="nt-focus-ring nt-btn-primary-surface group inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-7 text-[14.5px] font-medium text-white sm:h-[52px] sm:px-8 sm:text-[15px]"
            >
              <span>{PRICING_DIRECTION.ctaLabel}</span>
              <ArrowRight
                size={16}
                strokeWidth={1.85}
                aria-hidden="true"
                className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="relative z-10 mt-10 grid grid-cols-1 gap-8 border-t border-navy/10 pt-8 sm:mt-12 sm:pt-10 md:grid-cols-3 lg:gap-12">
            {PRICING_DIRECTION.points.map((point) => (
              <div key={point.id} className="flex flex-col">
                <span className="font-sans text-[11px] font-semibold tracking-[0.1em] text-signal-blue tabular-nums">
                  {point.index}
                </span>
                <h3 className="mt-2.5 font-display text-[17.5px] font-semibold leading-[1.28] tracking-[-0.018em] text-navy sm:text-[19px]">
                  {point.title}
                </h3>
                <p className="mt-2 text-[14.5px] font-normal leading-[1.6] text-ink-secondary">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
