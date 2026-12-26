import { ArrowRight } from "lucide-react";
import { ServicesCardWave } from "@/components/services/services-card-wave";
import { Card, GlassPanel } from "@/components/ui";
import type { PricingWaveVariant, ProjectPricingItem } from "@/lib/pricing";
import type { ServiceIconName } from "@/lib/services";
import { PricingAnchorLink } from "../pricing-anchor-link";
import { PricingModalTrigger } from "../pricing-modal-trigger";
import { ProjectPricingTierIcon } from "./project-pricing-tier-icon";

export interface ProjectPricingTierCardProps {
  item: ProjectPricingItem;
}

const SERVICE_WAVE_MAP: Record<PricingWaveVariant, ServiceIconName> = {
  one: "code",
  two: "apps",
  three: "design",
  four: "backend",
};

export function ProjectPricingTierCard({ item }: ProjectPricingTierCardProps) {
  return (
    <Card
      interactive
      data-pricing-reveal=""
      className="group/card relative flex h-full flex-col !rounded-[22px] !border-[rgba(206,220,250,0.82)] !bg-white/70 p-6 shadow-[0_14px_34px_-16px_rgba(36,68,162,0.14),0_2px_8px_rgba(11,15,26,0.03),inset_0_1px_0_rgba(255,255,255,0.98),inset_1px_0_0_rgba(255,255,255,0.82)] backdrop-blur-[var(--blur-glass-md)] hover:!border-[rgba(176,200,248,0.96)] hover:shadow-[0_20px_44px_-14px_rgba(36,68,162,0.22),0_4px_12px_rgba(11,15,26,0.04),inset_0_1px_0_rgba(255,255,255,1)] lg:p-5 xl:p-6"
    >
      <ServicesCardWave variant={SERVICE_WAVE_MAP[item.waveVariant]} />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <GlassPanel
            as="div"
            elevation="soft"
            padding="none"
            className="flex h-[56px] w-[56px] shrink-0 items-center justify-center !rounded-[var(--radius-lg)] !border-[rgba(206,220,252,0.82)] !bg-[linear-gradient(145deg,rgba(252,253,255,0.96)_0%,rgba(232,240,254,0.88)_62%,rgba(216,228,253,0.92)_100%)] text-signal-blue shadow-[0_10px_22px_-10px_rgba(65,105,225,0.26),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(65,105,225,0.10)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover/card:scale-[1.04]"
          >
            <ProjectPricingTierIcon variant={item.waveVariant} />
          </GlassPanel>

          <span className="font-sans text-[15px] font-semibold tracking-[0.02em] text-ink-secondary tabular-nums">
            {item.index}
          </span>
        </div>

        <h4 className="mt-6 font-display text-[19px] font-semibold leading-[1.26] tracking-[-0.022em] text-navy lg:text-[17px] xl:text-[19px]">
          {item.title}
        </h4>

        <div className="mt-4 flex flex-col">
          <span className="font-display text-[clamp(2rem,2.9vw,2.55rem)] font-semibold leading-[1.06] tracking-[-0.032em] text-navy tabular-nums">
            {item.price}
          </span>
          {item.priceLabel && (
            <span className="mt-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              {item.priceLabel}
            </span>
          )}
        </div>

        {item.description && (
          <p className="mt-4 text-[14.5px] font-medium leading-[1.55] text-ink-secondary">
            {item.description}
          </p>
        )}

        {item.noteHref && item.noteLabel && (
          <div className="mt-3">
            <PricingAnchorLink
              targetId={item.noteHref.replace(/^#/, "")}
              className="nt-focus-ring inline-flex rounded-[var(--radius-xs)] text-[12.5px] font-semibold text-signal-blue underline decoration-signal-blue/40 underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:text-signal-blue-700"
            >
              {item.noteLabel}
            </PricingAnchorLink>
          </div>
        )}

        {/* Signature homepage ServicesCard inline link + circular arrow ring */}
        <div className="mt-auto pt-7">
          <PricingModalTrigger
            variant="ghost"
            size="sm"
            aria-label={`${item.ctaLabel} for ${item.title}`}
            rightIcon={
              <span className="ml-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[rgba(11,15,26,0.24)] bg-transparent text-navy transition-[color,background-color,border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover/btn:border-signal-blue group-hover/btn:bg-signal-blue group-hover/btn:text-white group-hover/btn:shadow-[var(--glow-signal-sm)]">
                <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
              </span>
            }
            className="group/btn h-auto !px-0 py-1 text-[14px] font-semibold text-signal-blue hover:bg-transparent hover:text-signal-blue-700 active:bg-transparent"
          >
            {item.ctaLabel}
          </PricingModalTrigger>
        </div>
      </div>
    </Card>
  );
}
