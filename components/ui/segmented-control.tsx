"use client";

import { Fragment } from "react";
import { cn } from "@/lib/cn";

export interface SegmentedOption<T extends string = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange?: (value: T) => void;
  disabled?: boolean;
  size?: "sm" | "md";
  showDividers?: boolean;
  className?: string;
  "aria-label"?: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  disabled = false,
  size = "md",
  showDividers = false,
  className,
  "aria-label": ariaLabel = "View selector",
}: SegmentedControlProps<T>) {
  const activeIndex = options.findIndex((opt) => opt.value === value);

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] border border-white/95 bg-white/80 p-1 shadow-[var(--shadow-subtle)] backdrop-blur-[var(--blur-glass-sm)]",
        disabled && "opacity-55 pointer-events-none",
        className,
      )}
    >
      {options.map((opt, index) => {
        const active = opt.value === value;
        const optDisabled = disabled || opt.disabled;
        const showDividerAfter =
          showDividers &&
          index < options.length - 1 &&
          index !== activeIndex &&
          index + 1 !== activeIndex;

        return (
          <Fragment key={opt.value}>
            <button
              type="button"
              role="radio"
              aria-checked={active}
              disabled={optDisabled}
              onClick={() => !optDisabled && onChange?.(opt.value)}
              className={cn(
                "nt-focus-ring rounded-[var(--radius-pill)] font-medium whitespace-nowrap transition-all duration-[var(--duration-base)] ease-[var(--ease-frequency)] cursor-pointer select-none",
                size === "sm"
                  ? "px-3.5 py-1.5 text-[12px]"
                  : "px-5 py-2 text-[13px]",
                active
                  ? "nt-btn-primary-surface text-white"
                  : "text-navy hover:text-signal-blue-700",
              )}
            >
              {opt.label}
            </button>
            {showDividerAfter && (
              <span
                aria-hidden="true"
                className="hidden h-4 w-px shrink-0 bg-navy/12 md:block"
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
