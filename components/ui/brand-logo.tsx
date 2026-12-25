import { cn } from "@/lib/cn";
import { NutoneMark } from "./nutone-mark";

export interface BrandLockupProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  showDivider?: boolean;
  className?: string;
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
}

const SIZE_MAP = {
  sm: {
    mark: 44,
    markClass: "w-[41px] sm:w-[44px]",
    title: "text-[12px] sm:text-[13px] tracking-[0.12em]",
    tagline: "text-[7.5px] tracking-[0.16em]",
    divider: "h-5",
    gap: "gap-[7px] sm:gap-[8px]",
  },
  md: {
    mark: 78,
    markClass: "w-[60px] sm:w-[70px] lg:w-[78px]",
    title: "text-[19px] sm:text-[22px] lg:text-[25px] tracking-[0.09em]",
    tagline:
      "text-[7.5px] sm:text-[8.5px] lg:text-[9.5px] tracking-[0.18em] sm:tracking-[0.22em]",
    divider: "h-8 sm:h-10 lg:h-11",
    gap: "gap-[11px] sm:gap-[13px] lg:gap-[15px]",
  },
  lg: {
    mark: 115,
    markClass: "w-[60px] sm:w-[98px] lg:w-[115px]",
    title: "text-[22px] sm:text-[36px] lg:text-[42px] tracking-[0.08em]",
    tagline:
      "text-[7.5px] sm:text-[9.5px] lg:text-[10.5px] tracking-[0.16em] sm:tracking-[0.24em]",
    divider: "h-9 sm:h-12 lg:h-14",
    gap: "gap-2.5 sm:gap-4 lg:gap-5",
  },
};

export function NutoneLogo({
  size = "md",
  showTagline = false,
  showDivider = false,
  className,
  preload,
  fetchPriority,
}: BrandLockupProps) {
  const cfg = SIZE_MAP[size];

  return (
    <div
      className={cn("inline-flex items-center max-w-full", cfg.gap, className)}
    >
      <NutoneMark
        size={cfg.mark}
        className={cfg.markClass}
        preload={preload}
        fetchPriority={fetchPriority}
      />
      {showDivider && (
        <span
          aria-hidden="true"
          className={cn("w-px bg-navy/25 shrink-0", cfg.divider)}
        />
      )}
      <div className="flex flex-col leading-none min-w-0">
        <span
          className={cn(
            "font-display font-bold text-navy uppercase whitespace-nowrap",
            cfg.title,
          )}
        >
          NUTONE
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1.5 font-sans font-medium text-ink-secondary uppercase whitespace-nowrap",
              cfg.tagline,
            )}
          >
            A new tone to your ideas.
          </span>
        )}
      </div>
    </div>
  );
}
