import { GlassPanel } from "@/components/ui";
import type { IncludedItem } from "@/lib/pricing";
import { WhatsIncludedIcon } from "./whats-included-icon";

export interface WhatsIncludedGridProps {
  items: readonly IncludedItem[];
}

/**
 * Open hairline-divided editorial index sitting directly on the canvas
 * (no boxy outer container), mirroring the homepage About & Manifesto rhythm.
 */
export function WhatsIncludedGrid({ items }: WhatsIncludedGridProps) {
  return (
    <ol className="divide-y divide-navy/10 border-y border-navy/10">
      {items.map((item) => (
        <li
          key={item.id}
          data-pricing-reveal=""
          className="group relative flex items-center gap-4 py-5 transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)] sm:gap-6 sm:py-6"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-2 left-0 w-0.5 origin-top scale-y-0 rounded-full bg-signal-blue transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:scale-y-100"
          />

          <span className="w-7 shrink-0 pl-1 font-sans text-[12.5px] font-semibold tracking-[0.06em] text-signal-blue tabular-nums transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-1">
            {item.index}
          </span>

          <GlassPanel
            as="div"
            elevation="soft"
            padding="none"
            className="flex h-12 w-12 shrink-0 items-center justify-center !rounded-full !border-[rgba(206,220,252,0.86)] !bg-[linear-gradient(145deg,rgba(255,255,255,0.98)_0%,rgba(232,240,254,0.90)_100%)] text-signal-blue shadow-[0_8px_18px_-10px_rgba(65,105,225,0.28)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:scale-[1.06]"
          >
            <WhatsIncludedIcon name={item.icon} size={20} />
          </GlassPanel>

          <p className="font-display text-[18px] font-semibold leading-[1.3] tracking-[-0.018em] text-navy transition-colors duration-[var(--duration-fast)] group-hover:text-signal-blue sm:text-[21px]">
            {item.label}
          </p>
        </li>
      ))}
    </ol>
  );
}
