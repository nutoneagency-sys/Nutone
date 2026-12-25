import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface GlassPanelProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  elevation?: "panel" | "card" | "soft";
  padding?: "none" | "sm" | "md" | "lg";
}

const ELEVATION_MAP = {
  panel: "nt-glass-panel rounded-[var(--radius-2xl)]",
  card: "nt-glass-card rounded-[var(--radius-xl)]",
  soft: "bg-[var(--color-surface-glass-soft)] border border-[var(--color-border-glass)] backdrop-blur-[var(--blur-glass-sm)] rounded-[var(--radius-xl)] shadow-[var(--shadow-subtle)]",
};

const PADDING_MAP = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6",
  lg: "p-5 sm:p-7",
};

export function GlassPanel({
  as = "section",
  elevation = "panel",
  padding = "md",
  className,
  children,
  ...rest
}: GlassPanelProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(ELEVATION_MAP[elevation], PADDING_MAP[padding], className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
