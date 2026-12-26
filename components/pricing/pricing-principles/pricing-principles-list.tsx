import {
  BadgeCheck,
  Globe2,
  Layers,
  Palette,
  Scale,
} from "lucide-react";
import { Card, GlassPanel } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { PricingPrinciple } from "@/lib/pricing";

export interface PricingPrinciplesListProps {
  principles: readonly PricingPrinciple[];
}

const PRINCIPLE_ICONS = [BadgeCheck, Scale, Palette, Layers, Globe2];

/**
 * Directly mirrors homepage WhyUsGrid pill-card geometry (2x2 + 1 spanning full width)
 * so NUTONE's principles feel unmistakably native across Home and Pricing.
 */
export function PricingPrinciplesList({
  principles,
}: PricingPrinciplesListProps) {
  return (
    <ol className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:gap-[18px]">
      {principles.map((principle, index) => {
        const Icon = PRINCIPLE_ICONS[index] ?? BadgeCheck;
        const isTrailingOdd =
          principles.length % 2 === 1 && index === principles.length - 1;

        return (
          <li
            key={principle.id}
            data-pricing-reveal=""
            className={cn(isTrailingOdd && "sm:col-span-2")}
          >
            <Card
              interactive
              className="group/card relative flex h-full items-center gap-4 !rounded-[28px] !border-[rgba(206,220,250,0.88)] !bg-white/78 px-4 py-3.5 shadow-[0_12px_30px_-16px_rgba(36,68,162,0.14),0_2px_8px_rgba(11,15,26,0.03),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-[var(--blur-glass-md)] hover:!border-[rgba(176,200,248,0.96)] hover:!bg-white/92 hover:shadow-[0_16px_36px_-14px_rgba(36,68,162,0.20),0_4px_12px_rgba(11,15,26,0.04),inset_0_1px_0_rgba(255,255,255,1)] sm:!rounded-[var(--radius-pill)] sm:px-4 sm:py-4"
            >
              <GlassPanel
                as="div"
                elevation="soft"
                padding="none"
                className="flex h-[50px] w-[50px] shrink-0 items-center justify-center !rounded-full !border-[rgba(206,220,252,0.82)] !bg-[linear-gradient(145deg,rgba(252,253,255,0.96)_0%,rgba(232,240,254,0.88)_60%,rgba(212,226,253,0.94)_100%)] text-signal-blue shadow-[0_8px_20px_-10px_rgba(65,105,225,0.26),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(65,105,225,0.10)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover/card:scale-[1.05] sm:h-[54px] sm:w-[54px]"
              >
                <Icon size={22} strokeWidth={1.85} aria-hidden="true" />
              </GlassPanel>

              <p className="min-w-0 flex-1 pr-2 font-display text-[15px] font-semibold leading-[1.35] tracking-[-0.015em] text-navy tabular-nums sm:text-[15.5px]">
                <span className="mr-1.5 text-signal-blue">{principle.index}.</span>
                {principle.statement}
              </p>
            </Card>
          </li>
        );
      })}
    </ol>
  );
}
