import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PanelHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export function PanelHeader({
  title,
  subtitle,
  action,
  className,
}: PanelHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between gap-3", className)}>
      <div>
        <h2 className="font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] leading-[1.2] text-navy">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-[13.5px] leading-[1.4] text-ink-secondary">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
