import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  surface?: "glass" | "solid";
}

export function Card({
  interactive = false,
  surface = "glass",
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-xl)] overflow-hidden",
        surface === "glass"
          ? "nt-glass-card transition-[box-shadow,border-color,background-color,translate,transform] duration-[var(--duration-base)] ease-[var(--ease-frequency)]"
          : "border border-white/95 bg-white",
        interactive &&
          (surface === "glass"
            ? "hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)]"
            : "transition-[box-shadow,border-color,background-color,translate,transform] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:-translate-y-0.5"),
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
