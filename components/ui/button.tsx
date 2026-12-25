"use client";

import { LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "auth-primary"
  | "auth-secondary";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonVisualState = "default" | "hover" | "active" | "focus";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: "pill" | "rounded";
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  visualState?: ButtonVisualState;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "nt-btn-primary-surface text-white border border-transparent",
  secondary:
    "nt-btn-secondary-surface text-white border border-transparent",
  outline:
    "bg-white/45 text-navy border border-[var(--color-border-navy)]/80 hover:bg-white/80 hover:border-navy active:bg-signal-blue-50/70 shadow-[0_1px_2px_rgba(11,15,26,0.03)]",
  ghost:
    "bg-transparent text-navy border border-transparent hover:bg-navy/[0.05] active:bg-navy/[0.09]",
  "auth-primary":
    "nt-btn-secondary-surface text-white border border-transparent",
  "auth-secondary":
    "bg-white/75 text-navy border border-[var(--color-border-subtle)] shadow-[var(--shadow-subtle)] hover:bg-white hover:border-[var(--color-border-default)] active:bg-off-white",
};

const FORCED_STATE_CLASSES: Record<
  ButtonVariant,
  Partial<Record<ButtonVisualState, string>>
> = {
  primary: {
    hover: "!bg-[linear-gradient(135deg,#5a81f2_0%,#4169e1_52%,#3156c5_100%)] !shadow-[var(--glow-signal-lg)] -translate-y-px",
    active: "!bg-[linear-gradient(135deg,#355ed4_0%,#2a4ec2_100%)] !shadow-[var(--glow-signal-sm)] translate-y-[0.5px]",
    focus: "!shadow-[var(--glow-focus),var(--glow-signal-md)]",
  },
  secondary: {
    hover: "!bg-[linear-gradient(180deg,#1b253d_0%,#101728_100%)] !shadow-[0_12px_26px_-6px_rgba(11,15,26,0.44)] -translate-y-px",
    active: "!bg-[#060911] translate-y-[0.5px]",
    focus: "!shadow-[var(--glow-focus),var(--glow-navy-sm)]",
  },
  outline: {
    hover: "!bg-white/85 !border-navy -translate-y-px",
    active: "!bg-signal-blue-50/80 translate-y-[0.5px]",
    focus: "!shadow-[var(--glow-focus)]",
  },
  ghost: {
    hover: "!bg-navy/[0.06]",
    active: "!bg-navy/[0.11]",
    focus: "!shadow-[var(--glow-focus)]",
  },
  "auth-primary": {
    hover: "!bg-[linear-gradient(180deg,#1b253d_0%,#101728_100%)] -translate-y-px",
    active: "!bg-[#060911]",
    focus: "!shadow-[var(--glow-focus)]",
  },
  "auth-secondary": {
    hover: "!bg-white !border-[var(--color-border-default)]",
    active: "!bg-off-white",
    focus: "!shadow-[var(--glow-focus)]",
  },
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-[12.5px] gap-1.5",
  md: "h-10 px-5 text-[13.5px] gap-2",
  lg: "h-11 px-6 text-[14.5px] gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  shape,
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  visualState = "default",
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const resolvedShape =
    shape ??
    (variant === "auth-primary" || variant === "auth-secondary"
      ? "rounded"
      : "pill");
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "nt-focus-ring inline-flex items-center justify-center font-medium whitespace-nowrap transition-[color,background-color,background-position,border-color,box-shadow,transform,translate,scale,opacity] duration-[var(--duration-base)] ease-[var(--ease-frequency)] cursor-pointer select-none",
        resolvedShape === "pill"
          ? "rounded-[var(--radius-pill)]"
          : "rounded-[var(--radius-md)]",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && "w-full",
        visualState !== "default" && FORCED_STATE_CLASSES[variant][visualState],
        isDisabled &&
          "opacity-55 cursor-not-allowed !shadow-none pointer-events-none",
        className
      )}
      {...rest}
    >
      {loading ? (
        <LoaderCircle size={15} strokeWidth={1.75} aria-hidden="true" className="animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!loading && rightIcon && (
        <span className="inline-flex shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      )}
    </button>
  );
}
