"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface IconTabItem<T extends string = string> {
  id: T;
  label: string;
  icon: ReactNode;
  activeIcon?: ReactNode;
}

export interface IconTabBarProps<T extends string = string> {
  items: IconTabItem<T>[];
  value: T;
  onChange?: (value: T) => void;
  className?: string;
}

export function IconTabBar<T extends string = string>({
  items,
  value,
  onChange,
  className,
}: IconTabBarProps<T>) {
  return (
    <nav
      aria-label="Quick icon navigation"
      className={cn(
        "inline-flex w-full items-center justify-between gap-1 rounded-[var(--radius-lg)] border border-white/95 bg-white/85 p-1.5 shadow-[var(--shadow-subtle)] backdrop-blur-[var(--blur-glass-sm)]",
        className
      )}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            onClick={() => onChange?.(item.id)}
            className={cn(
              "nt-focus-ring flex h-9 flex-1 items-center justify-center rounded-[var(--radius-md)] transition-all duration-[var(--duration-fast)] ease-[var(--ease-frequency)] cursor-pointer",
              active
                ? "nt-btn-primary-surface text-white"
                : "text-ink-secondary hover:bg-signal-blue-50/70 hover:text-navy"
            )}
          >
            {active && item.activeIcon ? item.activeIcon : item.icon}
          </button>
        );
      })}
    </nav>
  );
}
