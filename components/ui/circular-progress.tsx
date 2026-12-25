"use client";

import { cn } from "@/lib/cn";

export interface CircularProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

export function CircularProgress({
  value,
  size = 86,
  strokeWidth = 6.5,
  label = "Progress",
  className,
}: CircularProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className={cn("inline-flex flex-col items-center gap-1.5", className)}>
      <div
        className="relative inline-flex items-center justify-center"
        style={{ width: size, height: size }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--color-signal-blue-100)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--color-signal-blue)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-500 ease-[var(--ease-frequency)]"
            style={{ filter: "drop-shadow(0 0 6px rgba(65,105,225,0.35))" }}
          />
        </svg>
        <span className="absolute font-display text-[17px] font-semibold tracking-[-0.02em] text-navy tabular-nums">
          {Math.round(clamped)}%
        </span>
      </div>
      {label && (
        <span className="text-[11.5px] font-medium text-ink-secondary">
          {label}
        </span>
      )}
    </div>
  );
}
