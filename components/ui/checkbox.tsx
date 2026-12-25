"use client";

import { Check, Minus } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface CheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  error?: boolean;
  label?: ReactNode;
  className?: string;
}

export function Checkbox({
  checked,
  indeterminate = false,
  onCheckedChange,
  disabled = false,
  error = false,
  label,
  className,
}: CheckboxProps) {
  const id = useId();
  const active = checked || indeterminate;

  return (
    <label
      htmlFor={id}
      className={cn(
        "inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary select-none",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        className
      )}
    >
      <span className="relative inline-flex h-[17px] w-[17px] shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onCheckedChange?.(e.target.checked)}
          className="peer sr-only"
          aria-checked={indeterminate ? "mixed" : checked}
        />
        <span
          aria-hidden="true"
          className={cn(
            "flex h-full w-full items-center justify-center rounded-[5px] border transition-[color,background-color,border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] peer-focus-visible:shadow-[var(--glow-focus)]",
            active
              ? "bg-signal-blue border-signal-blue text-white shadow-[0_3px_10px_-3px_rgba(65,105,225,0.5)]"
              : error
              ? "bg-white/90 border-error shadow-[0_0_0_2px_rgba(220,38,38,0.12)]"
              : "bg-white/85 border-[var(--color-border-default)] hover:border-signal-blue/60"
          )}
        >
          {indeterminate ? (
            <Minus size={11} strokeWidth={2.8} aria-hidden="true" />
          ) : checked ? (
            <Check size={11} strokeWidth={2.8} aria-hidden="true" />
          ) : null}
        </span>
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
