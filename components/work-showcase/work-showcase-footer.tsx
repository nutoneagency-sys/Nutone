import { CounterSlashIcon } from "@/components/icons";
import { formatCounter } from "@/lib/projects";

export interface WorkShowcaseFooterProps {
  currentIndex: number;
  totalCount: number;
}

export function WorkShowcaseFooter({
  currentIndex,
  totalCount,
}: WorkShowcaseFooterProps) {
  return (
    <div
      data-showcase-footer=""
      className="mt-10 flex items-center justify-between gap-4 sm:mt-12 lg:mt-20"
    >
      <div className="inline-flex items-center gap-3.5 sm:gap-4">
        {/* <span
          aria-hidden="true"
          className="h-px w-8 bg-signal-blue/75 sm:w-12"
        />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-signal-blue sm:text-[12.5px]">
          Our Portfolio
        </p> */}
      </div>

      <p
        aria-live="polite"
        aria-label={`Project ${currentIndex + 1} of ${totalCount}`}
        className="inline-flex items-center gap-1.5 font-display text-[15px] leading-none tracking-[0.02em] tabular-nums sm:text-[16.5px]"
      >
        <span className="font-semibold text-signal-blue">
          {formatCounter(currentIndex + 1)}
        </span>
        <CounterSlashIcon
          size={15}
          strokeWidth={1.7}
          className="text-signal-blue/80"
        />
        <span className="font-medium text-ink-muted">
          {formatCounter(totalCount)}
        </span>
      </p>
    </div>
  );
}
