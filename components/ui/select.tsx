"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  defaultOpen?: boolean;
  keepOpen?: boolean;
  menuMode?: "floating" | "inline";
  className?: string;
  "aria-label"?: string;
}

export function Select({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "Select option",
  disabled = false,
  error,
  defaultOpen = false,
  keepOpen = false,
  menuMode = "floating",
  className,
  "aria-label": ariaLabel = "Select option",
}: SelectProps) {
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [internalVal, setInternalVal] = useState<string | undefined>(defaultValue);
  const [open, setOpen] = useState(defaultOpen || keepOpen);
  const selectedVal = value !== undefined ? value : internalVal;
  const selectedOpt = options.find((o) => o.value === selectedVal);
  const isOpen = keepOpen || open;

  useEffect(() => {
    if (!isOpen || keepOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, keepOpen]);

  const handleSelect = (opt: SelectOption) => {
    if (opt.disabled) return;
    if (value === undefined) setInternalVal(opt.value);
    onChange?.(opt.value);
    if (!keepOpen) setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn("relative w-full", className)}>
      <button
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={() => !disabled && !keepOpen && setOpen((o) => !o)}
        className={cn(
          "nt-focus-ring flex h-10 w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border bg-white/85 px-3.5 text-[13px] font-medium transition-[color,background-color,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] backdrop-blur-[var(--blur-glass-sm)] cursor-pointer shadow-[0_2px_6px_-2px_rgba(18,42,108,0.06)]",
          error
            ? "border-error/75 text-navy"
            : isOpen
            ? "border-signal-blue/65 bg-white shadow-[0_0_0_2px_rgba(65,105,225,0.12)] text-navy"
            : "border-[var(--color-border-subtle)] hover:border-[var(--color-border-default)] text-navy",
          disabled && "opacity-55 cursor-not-allowed pointer-events-none"
        )}
      >
        <span className={cn("truncate", !selectedOpt && "text-ink-secondary")}>
          {selectedOpt && !keepOpen ? selectedOpt.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className={cn(
            "shrink-0 text-ink-secondary transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)]",
            isOpen && !keepOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          className={cn(
            "w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/95 bg-white/96 p-1.5 backdrop-blur-[var(--blur-glass-md)] shadow-[var(--shadow-dropdown)]",
            menuMode === "floating"
              ? "absolute left-0 right-0 top-[calc(100%+6px)] z-30"
              : "mt-1.5"
          )}
        >
          {options.map((opt) => {
            const isSelected = opt.value === selectedVal;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                aria-disabled={opt.disabled || undefined}
                onClick={() => handleSelect(opt)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-[13px] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)] select-none",
                  opt.disabled
                    ? "opacity-45 cursor-not-allowed text-ink-muted"
                    : "cursor-pointer",
                  isSelected
                    ? "bg-[var(--color-signal-blue-50)] font-medium text-navy"
                    : "text-ink-secondary hover:bg-off-white hover:text-navy"
                )}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check size={15} strokeWidth={2.25} aria-hidden="true" className="shrink-0 text-signal-blue" />
                )}
              </li>
            );
          })}
        </ul>
      )}

      {error && (
        <p className="mt-1.5 text-[11.5px] font-medium text-error-text">{error}</p>
      )}
    </div>
  );
}
