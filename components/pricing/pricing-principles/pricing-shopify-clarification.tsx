import { AlertCircle } from "lucide-react";

export interface PricingShopifyClarificationProps {
  label: string;
  message: string;
}

export function PricingShopifyClarification({
  label,
  message,
}: PricingShopifyClarificationProps) {
  return (
    <div
      id="shopify-clarification"
      role="note"
      data-pricing-reveal=""
      className="mt-6 scroll-mt-24 flex items-start gap-3.5 rounded-[24px] border border-warning-border bg-warning-bg/88 px-5 py-4 shadow-[0_12px_28px_-16px_rgba(245,158,11,0.3)] backdrop-blur-[var(--blur-glass-sm)] sm:items-center sm:px-6 sm:py-5"
    >
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning/16 text-warning-text sm:mt-0"
      >
        <AlertCircle size={18} strokeWidth={2} />
      </span>
      <p className="text-[14.5px] font-medium leading-[1.58] text-navy sm:text-[15px]">
        <strong className="font-display font-semibold text-warning-text">
          {label}
        </strong>{" "}
        {message}
      </p>
    </div>
  );
}
