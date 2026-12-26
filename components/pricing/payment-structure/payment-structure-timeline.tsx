import type { PaymentMilestone } from "@/lib/pricing";

export interface PaymentStructureTimelineProps {
  label: string;
  meta: string;
  milestones: readonly PaymentMilestone[];
}

/**
 * Track 1: Short / standard projects (up to 1 month) — refined symmetrical
 * glass balance-arc ("ميزان") where each 50% frosted sphere comfortably frames
 * all text inside concentric rings, suspended from a precision central fulcrum.
 */
export function PaymentStructureTimeline({
  label,
  meta,
  milestones,
}: PaymentStructureTimelineProps) {
  const [first, second] = milestones;

  return (
    <div data-pricing-reveal="" className="relative mx-auto w-full max-w-[1160px]">
      {/* Track header */}
      <div className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:mb-12 sm:flex-nowrap">
        <div className="inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-navy"
          />
          <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-navy sm:text-[14px]">
            {label}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="hidden h-px flex-1 bg-gradient-to-r from-navy/16 via-signal-blue/25 to-transparent sm:block"
        />
        <span className="pl-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted sm:shrink-0 sm:pl-0 sm:text-[11.5px]">
          {meta}
        </span>
      </div>

      {/* Desktop precision SVG balance beam connecting the two equal orbs */}
      <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-[1100px] md:block">
        <svg
          viewBox="0 0 1100 116"
          className="block aspect-[1100/116] w-full overflow-visible"
        >
          <defs>
            <linearGradient
              id="ntBalanceBeamGrad"
              gradientUnits="userSpaceOnUse"
              x1="275"
              y1="68"
              x2="825"
              y2="68"
            >
              <stop offset="0%" stopColor="#0B0F1A" stopOpacity="0.54" />
              <stop offset="44%" stopColor="#2543A0" stopOpacity="0.68" />
              <stop offset="56%" stopColor="#4169E1" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#6385ED" stopOpacity="0.64" />
            </linearGradient>

            <linearGradient
              id="ntBalanceDropLeft"
              gradientUnits="userSpaceOnUse"
              x1="275"
              y1="68"
              x2="275"
              y2="116"
            >
              <stop offset="0%" stopColor="#0B0F1A" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#0B0F1A" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient
              id="ntBalanceDropRight"
              gradientUnits="userSpaceOnUse"
              x1="825"
              y1="68"
              x2="825"
              y2="116"
            >
              <stop offset="0%" stopColor="#4169E1" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#4169E1" stopOpacity="0.28" />
            </linearGradient>
          </defs>

          {/* Subtle center equilibrium mast */}
          <line
            x1="550"
            y1="8"
            x2="550"
            y2="66"
            stroke="#4169E1"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Secondary whisper-light echo curve */}
          <path
            d="M 275 74 Q 550 -14 825 74"
            fill="none"
            stroke="#4169E1"
            strokeOpacity="0.17"
            strokeWidth="1"
          />

          {/* Primary symmetrical balance arc */}
          <path
            d="M 275 68 Q 550 4 825 68"
            fill="none"
            stroke="url(#ntBalanceBeamGrad)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />

          {/* Vertical suspension lines straight down to each orb's apex (25% / 75% of 1100px) */}
          <line
            x1="275"
            y1="68"
            x2="275"
            y2="116"
            stroke="url(#ntBalanceDropLeft)"
            strokeWidth="1.35"
          />
          <line
            x1="825"
            y1="68"
            x2="825"
            y2="116"
            stroke="url(#ntBalanceDropRight)"
            strokeWidth="1.35"
          />

          {/* Left anchor node */}
          <circle cx="275" cy="68" r="8" fill="#FFFFFF" fillOpacity="0.95" stroke="#0B0F1A" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="275" cy="68" r="3.2" fill="#0B0F1A" />

          {/* Right anchor node */}
          <circle cx="825" cy="68" r="8" fill="#FFFFFF" fillOpacity="0.95" stroke="#4169E1" strokeOpacity="0.34" strokeWidth="1" />
          <circle cx="825" cy="68" r="3.2" fill="#4169E1" />

          {/* Central fulcrum pivot circle */}
          <circle cx="550" cy="36" r="18" fill="#FFFFFF" fillOpacity="0.96" stroke="#4169E1" strokeOpacity="0.26" strokeWidth="1.2" />
          <circle cx="550" cy="36" r="13" fill="#EEF3FE" />
          <circle cx="550" cy="36" r="4" fill="#4169E1" />
        </svg>

        {/* Crisp balanced pill centered right under the fulcrum */}
        <span className="absolute left-1/2 top-[62%] -translate-x-1/2 whitespace-nowrap rounded-[var(--radius-pill)] border border-[var(--color-border-blue)]/35 bg-white/90 px-3.5 py-0.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-signal-blue shadow-[var(--shadow-subtle)] backdrop-blur-sm tabular-nums">
          Balanced &middot; 100%
        </span>
      </div>

      {/* Symmetrical frosted glass spheres — sized generously so all copy stays neatly inside */}
      <div className="relative mx-auto grid w-full max-w-[1100px] grid-cols-1 items-center justify-items-center gap-0 md:grid-cols-2">
        {/* Subtle desktop center equilibrium axis floating between the two orbs */}
        <span
          aria-hidden="true"
          className="hidden md:pointer-events-none md:absolute md:bottom-8 md:left-1/2 md:top-8 md:block md:w-px md:-translate-x-1/2 md:bg-gradient-to-b md:from-transparent md:via-signal-blue/22 md:to-transparent"
        />

        {/* Phase 01 orb */}
        <div className="relative flex h-[288px] w-[288px] flex-col items-center justify-center rounded-full border border-navy/14 bg-[radial-gradient(circle_at_36%_26%,#FFFFFF_0%,#F8FAFF_56%,#ECF1FC_100%)] px-8 text-center shadow-[0_26px_54px_-22px_rgba(11,15,26,0.18),0_2px_10px_rgba(11,15,26,0.03),inset_0_2px_0_rgba(255,255,255,1)] sm:h-[312px] sm:w-[312px] md:-mt-px">
          {/* Apex anchor dot seated directly on the orb rim */}
          <span
            aria-hidden="true"
            className="absolute -top-1.5 left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-navy shadow-[0_3px_10px_-2px_rgba(11,15,26,0.45)] md:block"
          />
          {/* Inner concentric optical glass rim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 rounded-full border border-navy/[0.06]"
          />

          <span className="relative z-10 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/75">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-navy" />
            <span>Phase 01 &middot; Start</span>
          </span>

          <p className="relative z-10 mt-3 font-display text-[clamp(3.3rem,5vw,4.35rem)] font-semibold leading-none tracking-[-0.04em] text-navy tabular-nums">
            {first.percentage}
          </p>

          <h4 className="relative z-10 mt-3.5 font-display text-[20px] font-semibold tracking-[-0.02em] text-navy sm:text-[22px]">
            {first.title}
          </h4>

          <p className="relative z-10 mt-1.5 max-w-[218px] text-balance text-[13.5px] font-medium leading-[1.48] text-ink-secondary sm:text-[14px]">
            {first.description}
          </p>
        </div>

        {/* Mobile vertical balance connector */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center md:hidden"
        >
          <span className="h-7 w-px bg-gradient-to-b from-navy/30 to-signal-blue/45" />
          <span className="rounded-[var(--radius-pill)] border border-[var(--color-border-blue)]/35 bg-white/92 px-3 py-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-signal-blue shadow-[var(--shadow-subtle)] tabular-nums">
            50 + 50 = 100%
          </span>
          <span className="h-7 w-px bg-gradient-to-b from-signal-blue/45 to-signal-blue/70" />
        </div>

        {/* Phase 02 orb */}
        <div className="relative flex h-[288px] w-[288px] flex-col items-center justify-center rounded-full border border-signal-blue/30 bg-[radial-gradient(circle_at_64%_24%,#FFFFFF_0%,#F2F6FF_48%,#DDE8FE_100%)] px-8 text-center shadow-[0_28px_60px_-20px_rgba(65,105,225,0.28),0_2px_10px_rgba(65,105,225,0.06),inset_0_2px_0_rgba(255,255,255,1)] sm:h-[312px] sm:w-[312px] md:-mt-px">
          {/* Apex anchor dot seated directly on the orb rim */}
          <span
            aria-hidden="true"
            className="absolute -top-1.5 left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-signal-blue shadow-[var(--glow-signal-dot)] md:block"
          />
          {/* Inner concentric optical glass rim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 rounded-full border border-signal-blue/14"
          />

          <span className="relative z-10 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-signal-blue">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-signal-blue shadow-[0_0_0_3px_rgba(65,105,225,0.18)]"
            />
            <span>Phase 02 &middot; Handover</span>
          </span>

          <p className="relative z-10 mt-3 font-display text-[clamp(3.3rem,5vw,4.35rem)] font-semibold leading-none tracking-[-0.04em] text-signal-blue tabular-nums">
            {second.percentage}
          </p>

          <h4 className="relative z-10 mt-3.5 font-display text-[20px] font-semibold tracking-[-0.02em] text-navy sm:text-[22px]">
            {second.title}
          </h4>

          <p className="relative z-10 mt-1.5 max-w-[218px] text-balance text-[13.5px] font-medium leading-[1.48] text-ink-secondary sm:text-[14px]">
            {second.description}
          </p>
        </div>
      </div>
    </div>
  );
}
