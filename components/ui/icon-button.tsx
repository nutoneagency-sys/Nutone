"use client";

import { LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type IconButtonVariant = "primary" | "surface" | "tinted" | "outline";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: "sm" | "md" | "lg";
  shape?: "circle" | "rounded";
  loading?: boolean;
  "aria-label": string;
}

const ICON_BTN_VARIANTS: Record<IconButtonVariant, string> = {
  primary:
    "nt-btn-primary-surface text-white border border-transparent",
  surface:
    "bg-white/85 text-navy border border-white/95 shadow-[var(--shadow-subtle)] hover:bg-white hover:shadow-[var(--shadow-card)] active:bg-off-white",
  tinted:
    "bg-[#EBF0FC]/90 text-navy border border-white/80 shadow-[0_4px_12px_-4px_rgba(65,105,225,0.16)] hover:bg-[#DFE8FB] hover:text-signal-blue-700 active:bg-[#D2DFFA]",
  outline:
    "bg-transparent text-navy border border-[var(--color-border-default)] hover:bg-white/70 hover:border-navy/40 active:bg-off-white",
};

const ICON_BTN_SIZES = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-11 w-11",
};

export function IconButton({
  variant = "surface",
  size = "md",
  shape = "circle",
  loading = false,
  disabled = false,
  className,
  children,
  type = "button",
  ...rest
}: IconButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "nt-focus-ring inline-flex items-center justify-center shrink-0 transition-[color,background-color,background-position,border-color,box-shadow,transform,translate,scale,opacity] duration-[var(--duration-base)] ease-[var(--ease-frequency)] cursor-pointer select-none",
        shape === "circle"
          ? "rounded-[var(--radius-pill)]"
          : "rounded-[var(--radius-md)]",
        ICON_BTN_VARIANTS[variant],
        ICON_BTN_SIZES[size],
        isDisabled &&
          "opacity-50 cursor-not-allowed !shadow-none pointer-events-none",
        className
      )}
      {...rest}
    >
      {loading ? <LoaderCircle size={15} strokeWidth={1.75} aria-hidden="true" className="animate-spin" /> : children}
    </button>
  );
}
