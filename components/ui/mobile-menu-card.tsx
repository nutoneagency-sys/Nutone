"use client";

import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "./button";
import type { NavItem } from "./navbar";
import { NutoneMark } from "./nutone-mark";

export interface MobileMenuCardProps {
  items: NavItem[];
  ctaLabel?: string;
  onClose?: () => void;
  onCtaClick?: () => void;
  onItemClick?: (item: NavItem) => void;
  className?: string;
}

export function MobileMenuCard({
  items,
  ctaLabel = "Get Started",
  onClose,
  onCtaClick,
  onItemClick,
  className,
}: MobileMenuCardProps) {
  return (
    <div
      className={cn(
        "nt-glass-modal flex w-full flex-col rounded-[var(--radius-lg)] p-3.5",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <NutoneMark size={30} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="nt-focus-ring inline-flex h-6 w-6 items-center justify-center rounded-full text-navy/70 transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-navy/[0.06] hover:text-navy cursor-pointer"
        >
          <X size={14} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Menu links" className="mt-3 flex flex-col gap-0.5">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onItemClick?.(item)}
            className={cn(
              "nt-focus-ring flex w-full items-center justify-between rounded-[var(--radius-sm)] px-2 py-1.5 text-left text-[12.5px] font-medium transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] cursor-pointer",
              item.active
                ? "bg-signal-blue-50 text-signal-blue"
                : "text-navy/85 hover:bg-off-white hover:text-navy"
            )}
          >
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-3">
        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={onCtaClick}
          rightIcon={<ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />}
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
