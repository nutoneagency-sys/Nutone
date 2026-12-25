import { CounterSlashIcon } from "@/components/icons";

export function WhyUsFooter() {
  return (
    <div
      data-why-us-footer=""
      className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-start px-5 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-10 lg:px-14 lg:pb-10 xl:px-16"
    >
      <div className="inline-flex items-center gap-3.5 sm:gap-4">
        <p
          aria-label="Section 6 of 6"
          className="inline-flex items-center gap-1.5 font-display text-[13px] leading-none tracking-[0.04em] tabular-nums sm:text-[14px]"
        >
          <span className="font-semibold text-signal-blue">06</span>
          <CounterSlashIcon
            size={14}
            strokeWidth={1.7}
            className="text-signal-blue/80"
          />
          <span className="font-medium text-ink-muted">06</span>
        </p>
        <span
          aria-hidden="true"
          className="h-px w-10 bg-signal-blue/65 sm:w-12"
        />
      </div>
    </div>
  );
}
