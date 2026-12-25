"use client";

import { cn } from "@/lib/cn";

export interface RangeSliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  showBounds?: boolean;
  formatLabel?: (value: number) => string;
  label?: string;
  className?: string;
}

export function RangeSlider({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  disabled = false,
  showBounds = true,
  formatLabel = (v) => v.toLocaleString("en-US"),
  label = "Range slider",
  className,
}: RangeSliderProps) {
  const clamped = Math.min(max, Math.max(min, value));
  const pct = max > min ? ((clamped - min) / (max - min)) * 100 : 0;

  return (
    <div className={cn("w-full", className)}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={clamped}
        disabled={disabled}
        aria-label={label}
        onChange={(e) => onChange?.(Number(e.target.value))}
        className="nt-slider"
        style={{
          background: `linear-gradient(90deg, var(--color-signal-blue) 0%, var(--color-signal-blue) ${pct}%, var(--color-signal-blue-100) ${pct}%, var(--color-signal-blue-100) 100%)`,
        }}
      />
      {showBounds && (
        <div className="mt-2 flex items-center justify-between text-[12px] font-medium text-ink-secondary tabular-nums">
          <span>{formatLabel(min)}</span>
          <span>{formatLabel(max)}</span>
        </div>
      )}
    </div>
  );
}
