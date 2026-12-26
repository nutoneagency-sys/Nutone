import { Minus } from "lucide-react";
import { CheckMarkIcon } from "@/components/icons";

export interface MonthlyCareScopePanelProps {
  includedHeading: string;
  included: readonly string[];
  notIncludedHeading: string;
  notIncluded: readonly string[];
}

/**
 * Open two-column editorial scope comparison directly on the canvas with
 * a delicate gradient divider (zero outer white card clutter).
 */
export function MonthlyCareScopePanel({
  includedHeading,
  included,
  notIncludedHeading,
  notIncluded,
}: MonthlyCareScopePanelProps) {
  return (
    <div
      data-pricing-reveal=""
      className="mt-14 grid grid-cols-1 gap-10 border-t border-navy/10 pt-10 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-12 md:pt-12"
    >
      {/* Included column */}
      <div>
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-signal-blue shadow-[var(--glow-signal-dot)]"
          />
          <h3 className="font-display text-[19px] font-semibold tracking-[-0.018em] text-navy">
            {includedHeading}
          </h3>
        </div>

        <ul className="mt-6 flex flex-col gap-4">
          {included.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3.5 text-[15.5px] font-medium leading-[1.52] text-navy"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal-blue text-white shadow-[0_3px_10px_-3px_rgba(65,105,225,0.48)]"
              >
                <CheckMarkIcon size={11} strokeWidth={2.75} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Subtle center divider echoing AboutDivider */}
      <div
        aria-hidden="true"
        className="hidden h-full w-px bg-gradient-to-b from-transparent via-signal-blue/40 to-transparent md:block"
      />

      {/* Not included column */}
      <div>
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-silver-500"
          />
          <h3 className="font-display text-[19px] font-semibold tracking-[-0.018em] text-ink-secondary">
            {notIncludedHeading}
          </h3>
        </div>

        <ul className="mt-6 flex flex-col gap-4">
          {notIncluded.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3.5 text-[15.5px] font-medium leading-[1.52] text-ink-secondary"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-navy/18 bg-white/70 text-ink-muted"
              >
                <Minus size={11} strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
