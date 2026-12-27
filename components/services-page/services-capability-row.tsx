import type { ExecutionCapabilityItem } from "@/lib/services-page";
import { ServicesCapabilityIcon } from "./services-capability-icon";

export interface ServicesCapabilityRowProps {
  capability: ExecutionCapabilityItem;
}

export function ServicesCapabilityRow({
  capability,
}: ServicesCapabilityRowProps) {
  return (
    <li
      data-services-reveal=""
      className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-t border-white/12 py-6 transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:border-signal-blue-400/50 sm:gap-5 sm:py-7"
    >
      <div className="flex items-center gap-3 pt-0.5">
        <span className="font-sans text-[11px] font-semibold tracking-[0.08em] text-signal-blue-300 tabular-nums">
          {capability.index}
        </span>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-white/14 bg-white/[0.04] text-signal-blue-300 transition-colors duration-[var(--duration-base)] group-hover:border-signal-blue-400/45 group-hover:bg-signal-blue/20 group-hover:text-white">
          <ServicesCapabilityIcon name={capability.icon} />
        </span>
      </div>

      <div className="min-w-0">
        <h3 className="font-display text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-white sm:text-[18.5px]">
          {capability.title}
        </h3>
        <p className="mt-2 max-w-[46ch] text-[14px] font-normal leading-[1.6] text-white/68 sm:text-[14.5px]">
          {capability.description}
        </p>
      </div>
    </li>
  );
}
