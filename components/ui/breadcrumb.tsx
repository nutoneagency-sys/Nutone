"use client";

import { ChevronRight, Home } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate?: (item: BreadcrumbItem, index: number) => void;
  className?: string;
}

export function Breadcrumb({ items, onNavigate, className }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "inline-flex flex-wrap items-center gap-1.5 rounded-[var(--radius-pill)] border border-white/90 bg-white/68 px-3.5 py-2 text-[12.5px] shadow-[var(--shadow-subtle)] backdrop-blur-[var(--blur-glass-sm)]",
        className
      )}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight size={12} strokeWidth={1.75} aria-hidden="true" className="text-ink-subtle shrink-0" />
            )}
            <button
              type="button"
              disabled={isLast}
              onClick={() => !isLast && onNavigate?.(item, idx)}
              aria-current={isLast ? "page" : undefined}
              className={cn(
                "nt-focus-ring inline-flex items-center gap-1 rounded-full transition-[color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)]",
                isLast
                  ? "font-semibold text-navy cursor-default"
                  : "font-medium text-ink-secondary hover:text-navy cursor-pointer"
              )}
            >
              {idx === 0 && !item.icon ? (
                <Home size={14} strokeWidth={1.85} aria-hidden="true" className="text-navy" />
              ) : (
                <>
                  {item.icon}
                  <span>{item.label}</span>
                </>
              )}
            </button>
          </span>
        );
      })}
    </nav>
  );
}
