"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { X } from "lucide-react";
import { AlertIcon, type AlertVariant } from "./alert-icon";

export type { AlertVariant };

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

const ALERT_STYLES: Record<
  AlertVariant,
  { wrap: string; icon: string; text: string; close: string }
> = {
  info: {
    wrap: "bg-info-bg border-info-border/75",
    icon: "text-info",
    text: "text-info-text",
    close: "text-info-text/60 hover:text-info-text hover:bg-info/10",
  },
  success: {
    wrap: "bg-success-bg border-success-border/75",
    icon: "text-success",
    text: "text-success-text",
    close: "text-success-text/60 hover:text-success-text hover:bg-success/10",
  },
  warning: {
    wrap: "bg-warning-bg border-warning-border/80",
    icon: "text-warning",
    text: "text-warning-text",
    close: "text-warning-text/60 hover:text-warning-text hover:bg-warning/15",
  },
  error: {
    wrap: "bg-error-bg border-error-border/80",
    icon: "text-error",
    text: "text-error-text",
    close: "text-error-text/60 hover:text-error-text hover:bg-error/10",
  },
};

export function Alert({
  variant = "info",
  title,
  children,
  dismissible = false,
  onDismiss,
  className,
}: AlertProps) {
  const styles = ALERT_STYLES[variant];
  return (
    <div
      role={variant === "error" || variant === "warning" ? "alert" : "status"}
      className={cn(
        "flex items-center justify-between gap-2.5 rounded-[var(--radius-md)] border px-3.5 py-2.5 transition-[color,background-color,border-color,box-shadow,opacity] duration-[var(--duration-base)] ease-[var(--ease-frequency)]",
        styles.wrap,
        className
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className={cn("shrink-0", styles.icon)}>
          <AlertIcon variant={variant} />
        </span>
        <div className={cn("text-[12.5px] leading-[1.4]", styles.text)}>
          {title && <span className="font-semibold mr-1">{title}</span>}
          <span className="font-medium">{children}</span>
        </div>
      </div>
      {dismissible && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className={cn(
            "nt-focus-ring inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] cursor-pointer",
            styles.close
          )}
        >
          <X size={13} strokeWidth={2} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
