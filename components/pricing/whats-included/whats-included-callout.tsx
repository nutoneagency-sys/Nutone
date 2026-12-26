import { Sparkles } from "lucide-react";

export interface WhatsIncludedCalloutProps {
  label: string;
  message: string;
}

export function WhatsIncludedCallout({
  label,
  message,
}: WhatsIncludedCalloutProps) {
  return (
    <div
      role="note"
      data-pricing-reveal=""
      className="mt-8 flex items-start gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border-blue)]/40 bg-[linear-gradient(135deg,rgba(238,243,254,0.9)_0%,rgba(255,255,255,0.85)_68%,rgba(219,230,253,0.68)_100%)] p-5 shadow-[0_12px_30px_-16px_rgba(65,105,225,0.26)] backdrop-blur-[var(--blur-glass-sm)] sm:p-6"
    >
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-signal-blue text-white shadow-[var(--glow-signal-sm)]"
      >
        <Sparkles size={16} strokeWidth={1.9} />
      </span>

      <p className="text-[15px] font-medium leading-[1.58] text-navy sm:text-[15.5px]">
        <strong className="font-display font-semibold text-signal-blue">
          {label}
        </strong>{" "}
        {message}
      </p>
    </div>
  );
}
