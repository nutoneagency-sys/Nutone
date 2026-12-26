import { StatusDot } from "@/components/ui";
import type { PaymentMilestone } from "@/lib/pricing";

export interface PaymentStructureTimelineProps {
  milestones: readonly PaymentMilestone[];
}

/**
 * Open-canvas monumental 50/50 split echoing ApproachProcess concentric nodes
 * and sweeping Signal Blue frequency ribbon (no outer white box).
 */
export function PaymentStructureTimeline({
  milestones,
}: PaymentStructureTimelineProps) {
  const [first, second] = milestones;

  return (
    <div data-pricing-reveal="" className="relative mx-auto w-full max-w-[1160px]">
      {/* Delicate sweeping curved ribbon linking the two 50% milestones on desktop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1160 120"
        className="pointer-events-none mx-auto mb-2 hidden h-[86px] w-full max-w-[920px] overflow-visible md:block"
      >
        <defs>
          <linearGradient id="ntPayArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0B0F1A" stopOpacity="0.35" />
            <stop offset="48%" stopColor="#4169E1" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#8EACF5" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path
          d="M 110 88 C 330 6, 830 6, 1050 88"
          fill="none"
          stroke="url(#ntPayArcGrad)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="110" cy="88" r="11" fill="#FFFFFF" fillOpacity="0.92" />
        <circle cx="110" cy="88" r="4.5" fill="#0B0F1A" />
        <circle cx="580" cy="27" r="4" fill="#4169E1" fillOpacity="0.55" />
        <circle cx="1050" cy="88" r="11" fill="#FFFFFF" fillOpacity="0.92" />
        <circle cx="1050" cy="88" r="4.5" fill="#4169E1" />
      </svg>

      <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-10">
        {/* Phase 01 */}
        <div className="relative flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 left-1/2 h-[200px] w-[200px] -translate-x-1/2 rounded-full border border-navy/10 bg-[radial-gradient(circle,rgba(255,255,255,0.68)_0%,rgba(229,238,254,0.22)_58%,transparent_75%)] sm:-top-8 sm:h-[220px] sm:w-[220px]"
          />
          <span className="relative z-10 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-navy/80">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-navy"
            />
            <span>Phase 01 &middot; Start</span>
          </span>
          <p className="relative z-10 mt-4 font-display text-[clamp(4.25rem,8.4vw,6.75rem)] font-semibold leading-none tracking-[-0.04em] text-navy tabular-nums">
            {first.percentage}
          </p>
          <h3 className="relative z-10 mt-4 font-display text-[23px] font-semibold tracking-[-0.02em] text-navy sm:text-[26px]">
            {first.title}
          </h3>
          <p className="relative z-10 mt-2 max-w-[300px] text-[15.5px] font-medium leading-[1.55] text-ink-secondary">
            {first.description}
          </p>
        </div>

        {/* Minimal center split marker */}
        <div
          aria-hidden="true"
          className="mx-auto flex items-center justify-center md:h-44 md:flex-col"
        >
          <span className="h-px w-20 bg-gradient-to-r from-transparent via-signal-blue/45 to-transparent md:h-full md:w-px md:bg-gradient-to-b" />
        </div>

        {/* Phase 02 */}
        <div className="relative flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 left-1/2 h-[200px] w-[200px] -translate-x-1/2 rounded-full border border-signal-blue/18 bg-[radial-gradient(circle,rgba(235,242,254,0.78)_0%,rgba(65,105,225,0.09)_58%,transparent_75%)] sm:-top-8 sm:h-[220px] sm:w-[220px]"
          />
          <span className="relative z-10 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-signal-blue">
            <StatusDot tone="active" halo className="gap-0" />
            <span>Phase 02 &middot; Handover</span>
          </span>
          <p className="relative z-10 mt-4 font-display text-[clamp(4.25rem,8.4vw,6.75rem)] font-semibold leading-none tracking-[-0.04em] text-signal-blue tabular-nums">
            {second.percentage}
          </p>
          <h3 className="relative z-10 mt-4 font-display text-[23px] font-semibold tracking-[-0.02em] text-navy sm:text-[26px]">
            {second.title}
          </h3>
          <p className="relative z-10 mt-2 max-w-[300px] text-[15.5px] font-medium leading-[1.55] text-ink-secondary">
            {second.description}
          </p>
        </div>
      </div>
    </div>
  );
}
