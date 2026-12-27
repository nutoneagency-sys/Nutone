import { cn } from "@/lib/cn";

export interface ServicesSectionHeaderProps {
  headingId: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent?: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function ServicesSectionHeader({
  headingId,
  eyebrow,
  titlePrefix,
  titleAccent,
  subtitle,
  align = "left",
  tone = "light",
  className,
}: ServicesSectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <header
      className={cn(
        "flex flex-col",
        isCenter
          ? "mx-auto max-w-[760px] items-center text-center"
          : "max-w-[680px] items-start text-left",
        className,
      )}
    >
      <div
        data-services-reveal=""
        className="inline-flex items-center gap-3.5 sm:gap-4"
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-px w-9 sm:w-12",
            isDark ? "bg-signal-blue-300/70" : "bg-signal-blue/75",
          )}
        />
        <p
          className={cn(
            "text-[11.5px] font-semibold uppercase tracking-[0.16em] sm:text-[12px]",
            isDark ? "text-signal-blue-300" : "text-signal-blue",
          )}
        >
          {eyebrow}
        </p>
        {isCenter && (
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-9 sm:w-12",
              isDark ? "bg-signal-blue-300/70" : "bg-signal-blue/75",
            )}
          />
        )}
      </div>

      <h2
        id={headingId}
        data-services-reveal=""
        className={cn(
          "mt-4 text-balance font-display text-[clamp(2rem,4.3vw,3.45rem)] font-semibold leading-[1.08] tracking-[-0.028em] sm:mt-5",
          isDark ? "text-white" : "text-navy",
        )}
      >
        {titlePrefix}
        {titleAccent ? (
          <>
            {" "}
            <span className={isDark ? "text-signal-blue-300" : "text-signal-blue"}>
              {titleAccent}
            </span>
          </>
        ) : null}
      </h2>

      {subtitle ? (
        <p
          data-services-reveal=""
          className={cn(
            "mt-4 text-[15.5px] font-medium leading-[1.64] sm:mt-5 sm:text-[17.5px]",
            isCenter ? "max-w-[60ch]" : "max-w-[54ch]",
            isDark ? "text-white/74" : "text-ink-secondary",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
