"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { NutoneLogo } from "./brand-logo";
import { Button } from "./button";
import { MobileMenuCard } from "./mobile-menu-card";

export interface NavItem {
  label: string;
  href?: string;
  hasDropdown?: boolean;
  active?: boolean;
}

export interface NavbarProps {
  items: NavItem[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  onItemClick?: (item: NavItem) => void;
  compact?: boolean;
  className?: string;
}

export function Navbar({
  items,
  ctaLabel = "Get Started",
  onCtaClick,
  onItemClick,
  compact = false,
  className,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={cn("relative w-full", className)}>
      <header className="flex w-full items-center justify-between gap-2 rounded-[var(--radius-pill)] border border-white/95 bg-white/85 px-3 py-1.5 shadow-[var(--shadow-nav)] backdrop-blur-[var(--blur-glass-md)]">
        <NutoneLogo size="sm" className="shrink-0" />

        <nav
          aria-label="Primary preview navigation"
          className={cn(
            "items-center",
            compact ? "hidden md:flex gap-2" : "hidden sm:flex gap-3.5"
          )}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onItemClick?.(item)}
              className={cn(
                "nt-focus-ring inline-flex items-center gap-0.5 rounded-full px-1 py-1 font-medium whitespace-nowrap transition-[color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] cursor-pointer",
                compact ? "text-[11px]" : "text-[12px]",
                item.active
                  ? "text-signal-blue"
                  : "text-navy/80 hover:text-navy"
              )}
            >
              <span>{item.label}</span>
              {item.hasDropdown && (
                <ChevronDown size={11} strokeWidth={1.75} aria-hidden="true" className="opacity-70" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <Button
            variant="primary"
            size="sm"
            onClick={onCtaClick}
            rightIcon={<ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />}
            className={cn(
              "hidden sm:inline-flex",
              compact && "h-7 px-3 text-[11px] gap-1"
            )}
          >
            {ctaLabel}
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="nt-focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full text-navy transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-navy/[0.05] sm:hidden cursor-pointer"
          >
            {menuOpen ? <X size={17} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={17} strokeWidth={1.75} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mt-2 sm:hidden">
          <MobileMenuCard
            items={items}
            ctaLabel={ctaLabel}
            onClose={() => setMenuOpen(false)}
            onCtaClick={() => {
              setMenuOpen(false);
              onCtaClick?.();
            }}
            onItemClick={(item) => {
              setMenuOpen(false);
              onItemClick?.(item);
            }}
          />
        </div>
      )}
    </div>
  );
}
