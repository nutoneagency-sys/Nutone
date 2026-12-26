import { cn } from "@/lib/cn";

export interface LongTermMilestoneItem {
  id: string;
  index: string;
  title: string;
  caption: string;
}

export interface PaymentStructureMilestonesProps {
  label: string;
  meta: string;
  description: string;
  milestones: readonly LongTermMilestoneItem[];
}

/**
 * Track 2: Projects extending beyond one month — illustrative orbital
 * milestone frequency track without inventing unapproved percentage splits.
 */
export function PaymentStructureMilestones({
  label,
  meta,
  description,
  milestones,
}: PaymentStructureMilestonesProps) {
  return (
    <div
      data-pricing-reveal=""
      className="relative mx-auto mt-20 w-full max-w-[1160px] border-t border-navy/10 pt-14 sm:mt-24 sm:pt-16"
    >
      {/* Track header */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:flex-nowrap">
        <div className="inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-signal-blue shadow-[var(--glow-signal-dot)]"
          />
          <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-navy sm:text-[14px]">
            {label}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="hidden h-px flex-1 bg-gradient-to-r from-navy/16 via-signal-blue/30 to-transparent sm:block"
        />
        <span className="pl-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-blue sm:shrink-0 sm:pl-0 sm:text-[11.5px]">
          {meta}
        </span>
      </div>

      <p className="mt-4 max-w-[700px] text-[15px] font-medium leading-[1.6] text-ink-secondary sm:text-[16px]">
        {description}
      </p>

      {/* Connected milestone track */}
      <div className="relative mt-12 sm:mt-14">
        {/* Continuous horizontal Signal Blue wave hairline across desktop nodes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[28px] hidden h-[2px] bg-[linear-gradient(90deg,#0B0F1A_0%,#2543A0_34%,#4169E1_68%,#8EACF5_100%)] opacity-55 md:block"
        />

        {/* Subtle vertical connecting line on mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-7 left-[27px] top-7 w-[2px] bg-[linear-gradient(180deg,#0B0F1A_0%,#4169E1_65%,#8EACF5_100%)] opacity-45 md:hidden"
        />

        <ol className="grid grid-cols-1 gap-7 md:grid-cols-4 md:gap-5">
          {milestones.map((item, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === milestones.length - 1;

            return (
              <li
                key={item.id}
                className="relative flex items-center gap-5 md:flex-col md:items-center md:gap-0 md:text-center"
              >
                {/* Concentric orbital milestone node */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border font-display text-[15px] font-semibold tabular-nums backdrop-blur-sm transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:scale-[1.06]",
                    isLast
                      ? "border-signal-blue bg-signal-blue text-white shadow-[var(--glow-signal-md)]"
                      : isFirst
                        ? "border-navy/25 bg-white/95 text-navy shadow-[0_10px_24px_-10px_rgba(11,15,26,0.22),0_0_0_5px_rgba(255,255,255,0.75)]"
                        : "border-signal-blue/40 bg-white/95 text-signal-blue shadow-[0_10px_24px_-10px_rgba(65,105,225,0.28),0_0_0_5px_rgba(238,243,254,0.85)]",
                  )}
                >
                  {item.index}
                </span>

                <div className="min-w-0 flex-1 md:mt-5">
                  <h4 className="font-display text-[18px] font-semibold tracking-[-0.018em] text-navy sm:text-[19px]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[13.5px] font-medium text-ink-secondary sm:text-[14px]">
                    {item.caption}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
