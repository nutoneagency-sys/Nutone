"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ChipProps {
  children: ReactNode;
  onRemove?: () => void;
  disabled?: boolean;
  className?: string;
}

export function Chip({ children, onRemove, disabled, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-border-subtle)] bg-[#EBF0FB]/90 py-1 pr-3 text-[12.5px] font-medium text-navy shadow-[0_2px_6px_-2px_rgba(18,42,108,0.08)] transition-[color,background-color,border-color,box-shadow,opacity] duration-[var(--duration-fast)] ease-[var(--ease-frequency)]",
        onRemove ? "pl-1.5" : "pl-3",
        disabled && "opacity-50 pointer-events-none",
        className
      )}
    >
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          disabled={disabled}
          aria-label="Remove tag"
          className="nt-focus-ring inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-navy/8 text-navy transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-navy/16 active:bg-navy/22 cursor-pointer"
        >
          <X size={10} strokeWidth={2.3} aria-hidden="true" />
        </button>
      )}
      <span>{children}</span>
    </span>
  );
}
