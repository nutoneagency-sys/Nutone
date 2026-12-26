import { AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/cn";

export interface PricingShopifyClarificationProps {
  id?: string;
  label: string;
  message: string;
  tone?: "warning" | "info";
}

export function PricingShopifyClarification({
  id,
  label,
  message,
  tone = "warning",
}: PricingShopifyClarificationProps) {
  const isWarning = tone === "warning";

  return (
    <div
      id={id}
      role="note"
      data-pricing-reveal=""
      className={cn(
        "mt-5 scroll-mt-24 flex items-start gap-3.5 rounded-[24px] border px-5 py-4 backdrop-blur-[var(--blur-glass-sm)] sm:items-center sm:px-6 sm:py-5",
        isWarning
          ? "border-warning-border bg-warning-bg/88 shadow-[0_12px_28px_-16px_rgba(245,158,11,0.3)]"
          : "border-[var(--color-border-blue)]/40 bg-[linear-gradient(135deg,rgba(238,243,254,0.92)_0%,rgba(255,255,255,0.88)_100%)] shadow-[0_12px_28px_-16px_rgba(65,105,225,0.24)]",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:mt-0",
          isWarning
            ? "bg-warning/16 text-warning-text"
            : "bg-signal-blue/12 text-signal-blue",
        )}
      >
        {isWarning ? (
          <AlertCircle size={18} strokeWidth={2} />
        ) : (
          <Info size={18} strokeWidth={2} />
        )}
      </span>
      <p className="text-[14.5px] font-medium leading-[1.58] text-navy sm:text-[15px]">
        <strong
          className={cn(
            "font-display font-semibold",
            isWarning ? "text-warning-text" : "text-signal-blue",
          )}
        >
          {label}
        </strong>{" "}
        {message}
      </p>
    </div>
  );
}
