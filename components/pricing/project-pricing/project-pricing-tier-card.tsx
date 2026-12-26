import { ArrowRight, Clock, Minus } from "lucide-react";
import { CheckMarkIcon } from "@/components/icons";
import { ServicesCardWave } from "@/components/services/services-card-wave";
import { Card, GlassPanel } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { PricingWaveVariant, ProjectPricingItem } from "@/lib/pricing";
import type { ServiceIconName } from "@/lib/services";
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
      className="group/card relative flex h-full flex-col !rounded-[22px] !border-[rgba(206,220,250,0.82)] !bg-white/74 p-6 shadow-[0_14px_34px_-16px_rgba(36,68,162,0.14),0_2px_8px_rgba(11,15,26,0.03),inset_0_1px_0_rgba(255,255,255,0.98),inset_1px_0_0_rgba(255,255,255,0.82)] backdrop-blur-[var(--blur-glass-md)] hover:!border-[rgba(176,200,248,0.96)] hover:shadow-[0_20px_44px_-14px_rgba(36,68,162,0.22),0_4px_12px_rgba(11,15,26,0.04),inset_0_1px_0_rgba(255,255,255,1)] lg:p-5 xl:p-6"
    >
      <ServicesCardWave variant={SERVICE_WAVE_MAP[item.waveVariant]} />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <GlassPanel
            as="div"
            elevation="soft"
            padding="none"
            className="flex h-[54px] w-[54px] shrink-0 items-center justify-center !rounded-[var(--radius-lg)] !border-[rgba(206,220,252,0.82)] !bg-[linear-gradient(145deg,rgba(252,253,255,0.96)_0%,rgba(232,240,254,0.88)_62%,rgba(216,228,253,0.92)_100%)] text-signal-blue shadow-[0_10px_22px_-10px_rgba(65,105,225,0.26),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(65,105,225,0.10)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover/card:scale-[1.04]"
          >
            <ProjectPricingTierIcon variant={item.waveVariant} />
          </GlassPanel>

          <span className="font-sans text-[14.5px] font-semibold tracking-[0.02em] text-ink-secondary tabular-nums">
            {item.index}
          </span>
        </div>

        <h4 className="mt-5 font-display text-[19px] font-semibold leading-[1.26] tracking-[-0.022em] text-navy lg:min-h-[2.52em] lg:text-[17.5px] xl:text-[19px]">
          {item.title}
        </h4>

        <div className="mt-3.5 flex flex-col">
          <span className="font-display text-[clamp(2rem,2.8vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.032em] text-navy tabular-nums">
            {item.price}
          </span>
          {item.priceLabel && (
            <span className="mt-1 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              {item.priceLabel}
            </span>
          )}
        </div>

        {item.description && (
          <p className="mt-3.5 text-[14px] font-medium leading-[1.5] text-ink-secondary">
            {item.description}
          </p>
        )}

        {(item.scopeSummary || (item.highlights && item.highlights.length > 0)) && (
          <div className="mt-5 border-t border-navy/10 pt-4">
            {item.scopeSummary && (
              <p className="text-[13px] font-semibold leading-[1.4] text-navy">
                {item.scopeSummary}
              </p>
            )}

            {item.highlightsHeading && (
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                {item.highlightsHeading}
              </p>
            )}

            {item.highlights && item.highlights.length > 0 && (
              <ul className="mt-2.5 flex flex-col gap-2">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet.text}
                    className={cn(
                      "flex items-start gap-2.5 text-[13px] font-medium leading-[1.42] lg:text-[12.5px] xl:text-[13px]",
                      bullet.excluded ? "text-ink-muted" : "text-ink-secondary",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                        bullet.excluded
                          ? "border border-warning-border bg-warning-bg text-warning-text"
                          : "bg-signal-blue-100 text-signal-blue-700",
                      )}
                    >
                      {bullet.excluded ? (
                        <Minus size={10} strokeWidth={2.5} />
                      ) : (
                        <CheckMarkIcon size={9} strokeWidth={2.8} />
                      )}
                    </span>
                    <span>{bullet.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-auto pt-5">
          {item.timeline && (
            <p className="mb-3.5 flex items-center gap-2 border-t border-navy/8 pt-3.5 text-[12px] font-medium text-ink-muted">
              <Clock
                size={13}
                strokeWidth={1.9}
                aria-hidden="true"
                className="shrink-0 text-signal-blue/80"
              />
              <span>{item.timeline}</span>
            </p>
          )}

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
