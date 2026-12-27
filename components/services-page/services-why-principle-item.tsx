import type { ServicesWhyPrinciple } from "@/lib/services-page";

export interface ServicesWhyPrincipleItemProps {
  principle: ServicesWhyPrinciple;
}

export function ServicesWhyPrincipleItem({
  principle,
}: ServicesWhyPrincipleItemProps) {
  return (
    <article
      data-services-reveal=""
      className="flex flex-col border-t border-navy/14 pt-6 sm:pt-7"
    >
      <span className="font-sans text-[11.5px] font-semibold tracking-[0.1em] text-signal-blue tabular-nums">
        {principle.index}
      </span>
      <h3 className="mt-3 font-display text-[19px] font-semibold leading-[1.24] tracking-[-0.02em] text-navy sm:text-[21px]">
        {principle.title}
      </h3>
      <p className="mt-2.5 max-w-[44ch] text-[14.5px] font-normal leading-[1.64] text-ink-secondary sm:text-[15px]">
        {principle.description}
      </p>
    </article>
  );
}
