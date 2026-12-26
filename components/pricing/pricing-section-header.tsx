import { cn } from "@/lib/cn";

export interface PricingSectionHeaderProps {
  headingId: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export function PricingSectionHeader({
  headingId,
  eyebrow,
  titlePrefix,
  titleAccent,
  subtitle,
  align = "center",
  className,
}: PricingSectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <header
      className={cn(
        "flex flex-col",
        isCenter
          ? "mx-auto max-w-[760px] items-center text-center"
          : "max-w-[540px] items-start text-left",
        className,
      )}
    >
      <div
        data-pricing-reveal=""
        className="inline-flex items-center gap-3.5 sm:gap-4"
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-px bg-signal-blue/75",
            isCenter ? "w-10 sm:w-14" : "w-10 sm:w-12",
          )}
        />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-signal-blue sm:text-[12.5px]">
          {eyebrow}
        </p>
        {isCenter && (
          <span
            aria-hidden="true"
            className="h-px w-10 bg-signal-blue/75 sm:w-14"
          />
        )}
      </div>

      <h2
        id={headingId}
        data-pricing-reveal=""
        className="mt-4 text-balance font-display text-[clamp(2.25rem,4.7vw,3.95rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-navy sm:mt-5"
      >
        {titlePrefix}{" "}
        <span className="text-signal-blue">{titleAccent}</span>
      </h2>

      {subtitle && (
        <p
          data-pricing-reveal=""
          className={cn(
            "mt-4 text-balance text-[15.5px] font-medium leading-[1.6] text-ink-secondary sm:mt-5 sm:text-[17.5px]",
            isCenter ? "max-w-[560px]" : "max-w-[460px]",
          )}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
