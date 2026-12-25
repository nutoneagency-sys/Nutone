"use client";

import { ArrowRight } from "lucide-react";
import { Card, GlassPanel, IconButton } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { WhyUsItem } from "@/lib/why-us";
import { WhyUsIcon } from "./why-us-icon";

export interface WhyUsCardProps {
  item: WhyUsItem;
  onSelect: (item: WhyUsItem) => void;
  className?: string;
}

export function WhyUsCard({ item, onSelect, className }: WhyUsCardProps) {
  return (
    <Card
      interactive
      data-why-us-card=""
      className={cn(
        "group/card relative flex items-center gap-3.5 !rounded-[28px] !border-[rgba(206,220,250,0.88)] !bg-white/78 px-3.5 py-3 shadow-[0_12px_30px_-16px_rgba(36,68,162,0.14),0_2px_8px_rgba(11,15,26,0.03),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-[var(--blur-glass-md)] hover:!border-[rgba(176,200,248,0.96)] hover:!bg-white/92 hover:shadow-[0_16px_36px_-14px_rgba(36,68,162,0.20),0_4px_12px_rgba(11,15,26,0.04),inset_0_1px_0_rgba(255,255,255,1)] sm:gap-3.5 sm:!rounded-[var(--radius-pill)] sm:px-3.5 sm:py-3.5",
        className
      )}
    >
      <GlassPanel
        as="div"
        elevation="soft"
        padding="none"
        className="flex h-[52px] w-[52px] shrink-0 items-center justify-center !rounded-full !border-[rgba(206,220,252,0.82)] !bg-[linear-gradient(145deg,rgba(252,253,255,0.96)_0%,rgba(232,240,254,0.88)_60%,rgba(212,226,253,0.94)_100%)] text-signal-blue shadow-[0_8px_20px_-10px_rgba(65,105,225,0.26),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(65,105,225,0.10)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover/card:scale-[1.04] sm:h-[58px] sm:w-[58px]"
      >
        <WhyUsIcon name={item.icon} size={24} strokeWidth={1.85} />
      </GlassPanel>

      <div className="min-w-0 flex-1">
        <h3 className="font-display text-[14.5px] font-semibold leading-[1.28] tracking-[-0.018em] text-navy tabular-nums sm:text-[15px]">
          {item.index}. {item.title}
        </h3>
        <p className="mt-1 text-[12.5px] font-medium leading-[1.4] text-ink-secondary">
          {item.subtitle}
        </p>
      </div>

      <IconButton
        variant="tinted"
        size="sm"
        onClick={() => onSelect(item)}
        aria-label={`Learn more about ${item.title}`}
        className="group/arrow !border-white/90 !bg-[var(--color-signal-blue-50)]/90 text-navy shadow-[0_4px_12px_-4px_rgba(65,105,225,0.18)] hover:!border-signal-blue hover:!bg-signal-blue hover:!text-white hover:!shadow-[var(--glow-signal-sm)]"
      >
        <ArrowRight
          size={14}
          strokeWidth={1.9}
          aria-hidden="true"
          className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-frequency)] group-hover/arrow:translate-x-0.5"
        />
      </IconButton>
    </Card>
  );
}
