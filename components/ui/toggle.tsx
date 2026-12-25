"use client";

import { cn } from "@/lib/cn";

export interface ToggleProps {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md";
  label?: string;
  className?: string;
}

export function Toggle({
  checked,
  onCheckedChange,
  disabled = false,
  size = "md",
  label,
  className,
}: ToggleProps) {
  const trackSize = size === "sm" ? "h-5 w-9" : "h-[24px] w-[42px]";
  const thumbSize = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  const thumbTranslate =
    size === "sm"
      ? checked
        ? "translate-x-[17px]"
        : "translate-x-[2px]"
      : checked
      ? "translate-x-[21px]"
      : "translate-x-[3px]";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label ?? "Toggle switch"}
      disabled={disabled}
      onClick={() => !disabled && onCheckedChange?.(!checked)}
      className={cn(
        "nt-focus-ring relative inline-flex shrink-0 items-center rounded-[var(--radius-pill)] transition-all duration-[var(--duration-base)] ease-[var(--ease-frequency)] cursor-pointer select-none",
        trackSize,
        checked
          ? "bg-signal-blue shadow-[0_4px_12px_-3px_rgba(65,105,225,0.48)]"
          : "bg-navy/14 shadow-[var(--shadow-inset-control)]",
        disabled && "opacity-45 cursor-not-allowed pointer-events-none",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none inline-block rounded-full bg-white shadow-[0_1px_4px_rgba(11,15,26,0.22)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)]",
          thumbSize,
          thumbTranslate
        )}
      />
    </button>
  );
}
