"use client";

import { cn } from "@/lib/cn";

export interface LinearProgressProps {
  value: number;
  showValue?: boolean;
  label?: string;
  className?: string;
}

export function LinearProgress({
  value,
  showValue = true,
  label = "Progress",
  className,
}: LinearProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={cn("w-full", className)}>
      {showValue && (
        <div className="mb-1.5 flex items-center justify-end">
          <span className="text-[11.5px] font-medium text-ink-secondary tabular-nums">
            {Math.round(clamped)}%
          </span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="h-[6px] w-full overflow-hidden rounded-[var(--radius-pill)] bg-[var(--color-signal-blue-100)]"
      >
        <div
          className="h-full rounded-[var(--radius-pill)] bg-gradient-to-r from-[var(--color-signal-blue-600)] to-[var(--color-signal-blue-400)] transition-[width] duration-500 ease-[var(--ease-frequency)]"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
