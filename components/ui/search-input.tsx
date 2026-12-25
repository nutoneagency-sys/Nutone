"use client";

import { Search, X } from "lucide-react";
import { Input, type InputProps } from "./input";

export interface SearchInputProps
  extends Omit<InputProps, "type" | "leftIcon" | "rightSlot"> {
  onClear?: () => void;
}

export function SearchInput({
  value,
  onClear,
  shape = "pill",
  placeholder = "Search...",
  ...rest
}: SearchInputProps) {
  const showClear =
    Boolean(onClear) && typeof value === "string" && value.length > 0;
  return (
    <Input
      type="search"
      value={value}
      shape={shape}
      placeholder={placeholder}
      leftIcon={<Search size={15} strokeWidth={1.75} aria-hidden="true" />}
      rightSlot={
        showClear ? (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="nt-focus-ring inline-flex h-5 w-5 items-center justify-center rounded-full bg-navy/8 text-ink-secondary transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-navy/15 hover:text-navy cursor-pointer"
          >
            <X size={11} strokeWidth={2.2} aria-hidden="true" />
          </button>
        ) : null
      }
      {...rest}
    />
  );
}
