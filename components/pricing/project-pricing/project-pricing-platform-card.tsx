import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Badge, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { ProjectPricingItem } from "@/lib/pricing";
import { PricingModalTrigger } from "../pricing-modal-trigger";

export interface ProjectPricingPlatformCardProps {
  item: ProjectPricingItem;
  levelNumber: 1 | 2 | 3;
}

const LEVEL_BARS: Record<1 | 2 | 3, number[]> = {
  1: [1, 0, 0],
  2: [1, 1, 0],
  3: [1, 1, 1],
};

const LEVEL_IMAGES: Record<1 | 2 | 3, string> = {
  1: "/design-system/wave-glass.jpg",
  2: "/design-system/wave-deep-blue.jpg",
  3: "/design-system/wave-dark.jpg",
};

export function ProjectPricingPlatformCard({
  item,
  levelNumber,
}: ProjectPricingPlatformCardProps) {
  const isEnterprise = levelNumber === 3;
  const isAdvanced = levelNumber === 2;
  const bars = LEVEL_BARS[levelNumber];

  return (
    <Card
      interactive
      surface={isEnterprise ? "solid" : "glass"}
      data-pricing-reveal=""
      className={cn(
        "group/card relative flex h-full min-h-[300px] flex-col overflow-hidden !rounded-[26px] p-7 sm:min-h-[328px] sm:p-8",
        isEnterprise
          ? "!border-navy-700/80 !bg-navy shadow-[0_28px_64px_-18px_rgba(11,15,26,0.48),0_0_0_1px_rgba(65,105,225,0.28)]"
          : isAdvanced
            ? "!border-[rgba(154,186,252,0.72)] !bg-[linear-gradient(155deg,rgba(255,255,255,0.88)_0%,rgba(229,238,254,0.82)_100%)] shadow-[0_18px_42px_-16px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,1)]"
            : "!border-[rgba(206,220,250,0.86)] !bg-white/76 shadow-[0_14px_34px_-16px_rgba(36,68,162,0.14),inset_0_1px_0_rgba(255,255,255,0.98)]",
      )}
    >
      {/* Signature NUTONE wave photography texture (Airy -> Cobalt -> Midnight) */}
      <Image
        src={LEVEL_IMAGES[levelNumber]}
        alt=""
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        aria-hidden="true"
        className={cn(
          "pointer-events-none object-cover object-center transition-transform duration-700 ease-[var(--ease-frequency)] group-hover/card:scale-[1.04]",
          isEnterprise
            ? "opacity-65"
            : isAdvanced
              ? "opacity-[0.14] mix-blend-multiply"
              : "opacity-35",
        )}
      />

      {isEnterprise && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,9,17,0.72)_0%,rgba(11,15,26,0.48)_52%,rgba(11,15,26,0.86)_100%)]"
        />
      )}

      {!isEnterprise && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.62)_55%,rgba(244,247,254,0.84)_100%)]"
        />
      )}

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between gap-3">
          <Badge
            variant={isEnterprise ? "overlay" : isAdvanced ? "solid" : "soft"}
            size="sm"
          >
            {item.index}
          </Badge>

          <div aria-hidden="true" className="inline-flex items-end gap-1">
            {bars.map((active, idx) => (
              <span
                key={idx}
                className={cn(
                  "w-1.5 rounded-full transition-opacity",
                  active
                    ? isEnterprise
                      ? "bg-signal-blue-300 shadow-[0_0_10px_rgba(99,133,237,0.7)]"
                      : "bg-signal-blue"
                    : isEnterprise
                      ? "bg-white/25"
                      : "bg-navy/14",
                )}
                style={{ height: `${10 + idx * 6}px` }}
              />
            ))}
          </div>
        </div>

        <h4
          className={cn(
            "mt-6 font-display text-[23px] font-semibold leading-[1.2] tracking-[-0.024em] sm:text-[25px]",
            isEnterprise ? "text-white" : "text-navy",
          )}
        >
          {item.title}
        </h4>

        <div
          className={cn(
            "mt-auto pt-8 border-t",
            isEnterprise
              ? "border-white/15"
              : "border-[var(--color-border-subtle)]",
          )}
        >
          {item.priceLabel && (
            <p
              className={cn(
                "text-[11.5px] font-semibold uppercase tracking-[0.12em]",
                isEnterprise ? "text-white/65" : "text-ink-muted",
              )}
            >
              {item.priceLabel}
            </p>
          )}
          <p
            className={cn(
              "mt-1.5 font-display text-[clamp(1.9rem,2.9vw,2.45rem)] font-semibold leading-[1.08] tracking-[-0.032em] tabular-nums",
              isEnterprise ? "text-white" : "text-navy",
            )}
          >
            {item.price}
          </p>

          <div className="mt-6">
            <PricingModalTrigger
              variant={isEnterprise ? "primary" : "secondary"}
              size="lg"
              fullWidth
              aria-label={`${item.ctaLabel} for ${item.title}`}
              rightIcon={
                <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
              }
              className="group/btn h-12 px-6"
            >
              {item.ctaLabel}
            </PricingModalTrigger>
          </div>
        </div>
      </div>
    </Card>
  );
}
