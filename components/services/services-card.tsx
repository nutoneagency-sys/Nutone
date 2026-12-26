import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/icons";
import { Card, GlassPanel } from "@/components/ui";
import { SectionLink } from "@/components/ui/section-link";
import type { ServiceItem } from "@/lib/services";
import { ServicesCardWave } from "./services-card-wave";

export interface ServicesCardProps {
  service: ServiceItem;
}

export function ServicesCard({ service }: ServicesCardProps) {
  return (
    <Card
      interactive
      className="group/card relative flex h-full flex-col !rounded-[22px] !border-[rgba(206,220,250,0.82)] !bg-white/70 p-6 shadow-[0_14px_34px_-16px_rgba(36,68,162,0.14),0_2px_8px_rgba(11,15,26,0.03),inset_0_1px_0_rgba(255,255,255,0.98),inset_1px_0_0_rgba(255,255,255,0.82)] backdrop-blur-[var(--blur-glass-md)] hover:!border-[rgba(190,208,248,0.95)] hover:shadow-[0_18px_40px_-14px_rgba(36,68,162,0.20),0_4px_12px_rgba(11,15,26,0.04),inset_0_1px_0_rgba(255,255,255,1)] lg:p-5 xl:p-6"
    >
      <ServicesCardWave variant={service.icon} />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <GlassPanel
            as="div"
            elevation="soft"
            padding="none"
            className="flex h-[60px] w-[60px] shrink-0 items-center justify-center !rounded-[var(--radius-lg)] !border-[rgba(206,220,252,0.80)] !bg-[linear-gradient(145deg,rgba(252,253,255,0.96)_0%,rgba(232,240,254,0.88)_62%,rgba(216,228,253,0.92)_100%)] text-signal-blue shadow-[0_10px_22px_-10px_rgba(65,105,225,0.26),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(65,105,225,0.10)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover/card:scale-[1.03]"
          >
            <ServiceIcon name={service.icon} size={28} strokeWidth={1.85} />
          </GlassPanel>

          <span className="font-sans text-[15px] font-semibold tracking-[0.02em] text-ink-secondary tabular-nums">
            {service.index}
          </span>
        </div>

        <h3 className="mt-6 font-display text-[19px] font-semibold leading-[1.28] tracking-[-0.022em] text-navy lg:text-[16px] xl:text-[18px]">
          {service.title}
        </h3>

        <p className="mt-2.5 flex-1 text-[14.5px] font-medium leading-[1.55] text-ink-secondary">
          {service.description}
        </p>

        <div className="mt-7 pt-1">
          <SectionLink
            href={service.href}
            scrollTarget="final-cta"
            aria-label={`Discuss ${service.title} with NUTONE`}
            className="nt-focus-ring group inline-flex items-center gap-3.5 rounded-[var(--radius-pill)] py-1 text-[14.5px] font-semibold text-signal-blue transition-[color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:text-signal-blue-700"
          >
            <span>Learn More</span>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[rgba(11,15,26,0.24)] bg-transparent text-navy transition-[color,background-color,border-color,box-shadow,transform,translate,scale] duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:border-signal-blue group-hover:bg-signal-blue group-hover:text-white group-hover:shadow-[var(--glow-signal-sm)]">
              <ArrowRight
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
              />
            </span>
          </SectionLink>
        </div>
      </div>
    </Card>
  );
}
