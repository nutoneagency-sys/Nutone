"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  error?: string;
  helperText?: string;
  shape?: "rounded" | "pill";
  size?: "sm" | "md";
  visualState?: "default" | "focus" | "error";
  wrapperClassName?: string;
}

export function Input({
  leftIcon,
  rightSlot,
  error,
  helperText,
  shape = "rounded",
  size = "md",
  visualState = "default",
  disabled,
  className,
  wrapperClassName,
  ...rest
}: InputProps) {
  const hasError = Boolean(error) || visualState === "error";
  const isFocused = visualState === "focus";

  return (
    <div className={cn("w-full", wrapperClassName)}>
      <div
        className={cn(
          "relative flex w-full items-center border bg-white/75 backdrop-blur-[var(--blur-glass-sm)] transition-all duration-[var(--duration-fast)] ease-[var(--ease-frequency)] shadow-[0_1px_2px_rgba(11,15,26,0.03)]",
          shape === "pill"
            ? "rounded-[var(--radius-pill)]"
            : "rounded-[var(--radius-md)]",
          size === "sm" ? "h-9 px-3 text-[12.5px]" : "h-10 px-3.5 text-[13px]",
          hasError
            ? "border-error/70 focus-within:border-error focus-within:shadow-[var(--glow-error-focus)]"
            : isFocused
            ? "border-signal-blue bg-white/95 shadow-[var(--glow-focus)]"
            : "border-[var(--color-border-subtle)] hover:border-[var(--color-border-default)] focus-within:border-signal-blue focus-within:bg-white/95 focus-within:shadow-[var(--glow-focus)]",
          disabled && "opacity-55 bg-off-white/80 cursor-not-allowed"
        )}
      >
        {leftIcon && (
          <span className="mr-2.5 inline-flex shrink-0 text-ink-muted">
            {leftIcon}
          </span>
        )}
        <input
          disabled={disabled}
          aria-invalid={hasError || undefined}
          className={cn(
            "w-full min-w-0 bg-transparent text-navy placeholder:text-ink-subtle outline-none disabled:cursor-not-allowed",
            className
          )}
          {...rest}
        />
        {rightSlot && (
          <span className="ml-2 inline-flex shrink-0 items-center text-ink-muted">
            {rightSlot}
          </span>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 text-[11.5px] font-medium text-error-text">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-[11.5px] text-ink-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
