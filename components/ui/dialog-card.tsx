"use client";

import { ArrowRight, Check, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./button";
import { NutoneMark } from "./nutone-mark";

export interface DialogCardProps {
  variant?: "welcome" | "success" | "custom";
  title: string;
  description?: string;
  onClose?: () => void;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
  ariaModal?: boolean;
}

export function DialogCard({
  variant = "welcome",
  title,
  description,
  onClose,
  primaryActionLabel,
  onPrimaryAction,
  icon,
  children,
  className,
  ariaModal = false,
}: DialogCardProps) {
  return (
    <div
      role="dialog"
      aria-modal={ariaModal ? "true" : "false"}
      aria-label={title}
      className={cn(
        "nt-glass-modal relative flex flex-col items-center rounded-[var(--radius-xl)] px-4 py-6 text-center sm:px-5",
        className
      )}
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="nt-focus-ring absolute right-3.5 top-3.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-ink-secondary transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-navy/[0.06] hover:text-navy cursor-pointer"
        >
          <X size={15} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}

      {icon ? (
        <div className="mb-3">{icon}</div>
      ) : variant === "welcome" ? (
        <div className="mb-3.5 flex h-11 items-center justify-center">
          <NutoneMark size={64} />
        </div>
      ) : variant === "success" ? (
        <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-signal-blue-100)]/85 text-signal-blue shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
          <Check size={22} strokeWidth={2.3} aria-hidden="true" />
        </div>
      ) : null}

      <h3 className="font-display text-[15.5px] font-semibold leading-tight tracking-[-0.02em] text-navy">
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 max-w-[220px] text-[12px] leading-[1.45] text-ink-secondary">
          {description}
        </p>
      )}

      {children && <div className="mt-4 w-full">{children}</div>}

      {primaryActionLabel && (
        <div className="mt-5">
          {variant === "success" ? (
            <Button
              variant="outline"
              size="sm"
              className="min-w-[84px] border-[var(--color-border-strong)]"
              onClick={onPrimaryAction}
            >
              {primaryActionLabel}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />}
              onClick={onPrimaryAction}
            >
              {primaryActionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
