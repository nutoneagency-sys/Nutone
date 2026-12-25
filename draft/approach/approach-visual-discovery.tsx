import { Check } from "lucide-react";
import {
  Card,
  FrequencyChart,
  GlassPanel,
  IconButton,
  NutoneMark,
} from "@/components/ui";

export function ApproachVisualDiscovery() {
  return (
    <div className="relative flex h-[230px] w-full items-center justify-center sm:h-[260px]">
      {/* Depth glass backdrop layers (no wave ribbon per specification) */}
      <GlassPanel
        as="div"
        elevation="soft"
        padding="none"
        data-approach-layer=""
        className="absolute left-1/2 top-4 h-[168px] w-[168px] -translate-x-1/2 !rounded-[22px] !border-white/90 !bg-[linear-gradient(155deg,rgba(235,242,255,0.72)_0%,rgba(218,230,253,0.42)_100%)] shadow-[var(--shadow-subtle)] sm:h-[202px] sm:w-[238px] sm:-translate-x-[38%]"
      />
      <GlassPanel
        as="div"
        elevation="soft"
        padding="none"
        data-approach-layer=""
        className="absolute left-1/2 top-7 h-[150px] w-[178px] -translate-x-[46%] !rounded-[20px] !border-white/95 !bg-white/55 sm:h-[178px] sm:w-[254px] sm:-translate-x-[30%]"
      />

      {/* Left floating NUTONE glass emblem tile */}
      <div data-approach-layer="" className="relative z-30 mr-2.5 shrink-0 sm:mr-4">
        <GlassPanel
          as="div"
          elevation="card"
          padding="none"
          data-approach-float=""
          className="flex h-[54px] w-[54px] items-center justify-center !rounded-[15px] !border-white !bg-white/94 shadow-[0_18px_36px_-14px_rgba(36,68,162,0.22),0_4px_12px_rgba(11,15,26,0.04)] sm:h-[84px] sm:w-[84px] sm:!rounded-[20px]"
        >
          <NutoneMark size={46} className="w-[34px] sm:w-[48px]" />
        </GlassPanel>
      </div>

      {/* Main tilted frequency insight card */}
      <Card
        data-approach-layer=""
        className="relative z-20 w-[176px] shrink-0 -rotate-[2deg] !rounded-[20px] !border-white !bg-white/96 p-3.5 shadow-[0_22px_48px_-16px_rgba(24,52,128,0.22),0_4px_12px_rgba(11,15,26,0.05)] sm:w-[274px] sm:p-5"
      >
        <div className="space-y-1.5">
          <div className="h-2 w-10 rounded-full bg-signal-blue/18" />
          <div className="h-1.5 w-20 rounded-full bg-navy/10" />
        </div>

        <div className="relative mt-4">
          <FrequencyChart className="h-[66px] sm:h-[78px]" />
          <IconButton
            variant="primary"
            size="md"
            tabIndex={-1}
            aria-label="Insight verified"
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 !h-9 !w-9 shadow-[var(--glow-signal-md)] sm:!h-10 sm:!w-10"
          >
            <Check size={17} strokeWidth={2.5} aria-hidden="true" />
          </IconButton>
        </div>
      </Card>
    </div>
  );
}
