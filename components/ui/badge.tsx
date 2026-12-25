"use client";

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "solid"
  | "soft"
  | "lavender"
  | "neutral"
  | "overlay"
  | "success"
  | "warning"
  | "error";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
}

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  solid:
    "bg-signal-blue text-white shadow-[0_4px_12px_-3px_rgba(65,105,225,0.45)]",
  soft: "bg-[var(--color-signal-blue-100)] text-signal-blue-700 border border-[var(--color-signal-blue-200)]/60",
  lavender:
    "bg-[#EAEEFB] text-navy border border-[var(--color-border-subtle)]",
  neutral:
    "bg-[#ECEFF6] text-ink-secondary border border-[var(--color-border-subtle)]",
  overlay:
    "bg-white/18 text-white border border-white/25 backdrop-blur-md",
  success:
    "bg-success-bg text-success-text border border-success-border",
  warning:
    "bg-warning-bg text-warning-text border border-warning-border",
  error:
    "bg-error-bg text-error-text border border-error-border",
};

export function Badge({
  variant = "soft",
  size = "md",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[var(--radius-pill)] font-medium whitespace-nowrap transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)]",
        size === "sm" ? "px-2.5 py-0.5 text-[11px] leading-[1.35]" : "px-3 py-1 text-[12px] leading-[1.25]",
        BADGE_VARIANTS[variant],
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
