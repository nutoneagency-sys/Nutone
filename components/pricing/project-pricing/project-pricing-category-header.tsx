export interface ProjectPricingCategoryHeaderProps {
  label: string;
  countLabel: string;
  subtitle?: string;
}

export function ProjectPricingCategoryHeader({
  label,
  countLabel,
  subtitle,
}: ProjectPricingCategoryHeaderProps) {
  return (
    <div data-pricing-reveal="" className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 sm:flex-nowrap sm:gap-x-5">
        <div className="inline-flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-signal-blue shadow-[var(--glow-signal-dot)]"
          />
          <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-navy sm:whitespace-nowrap sm:text-[14px] sm:tracking-[0.15em]">
            {label}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="hidden h-px flex-1 bg-gradient-to-r from-navy/16 via-signal-blue/25 to-transparent sm:block"
        />
        <span className="pl-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted tabular-nums sm:shrink-0 sm:pl-0 sm:text-[11.5px]">
          {countLabel}
        </span>
      </div>

      {subtitle && (
        <p className="pl-5 text-[14.5px] font-medium leading-[1.55] text-ink-secondary sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
