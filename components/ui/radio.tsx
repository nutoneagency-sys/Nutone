"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface RadioProps {
  checked: boolean;
  onChange?: () => void;
  disabled?: boolean;
  name?: string;
  value?: string;
  label?: ReactNode;
  className?: string;
}

export function Radio({
  checked,
  onChange,
  disabled = false,
  name,
  value,
  label,
  className,
}: RadioProps) {
  const id = useId();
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
          type="radio"
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={() => onChange?.()}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            "flex h-full w-full items-center justify-center rounded-full border bg-white/90 transition-[border-color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] peer-focus-visible:shadow-[var(--glow-focus)]",
            checked
              ? "border-signal-blue shadow-[0_0_0_2px_rgba(65,105,225,0.14)]"
              : "border-[var(--color-border-default)] hover:border-signal-blue/60"
          )}
        >
          <span
            className={cn(
              "h-[8px] w-[8px] rounded-full bg-signal-blue transition-transform duration-[var(--duration-fast)] ease-[var(--ease-frequency)]",
              checked ? "scale-100" : "scale-0"
            )}
          />
        </span>
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
