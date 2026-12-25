import { RocketIcon } from "@/components/icons";
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Card,
  GlassPanel,
  StatusDot,
} from "@/components/ui";

const LAUNCH_PATH = [
  { label: "Home" },
  { label: "Staging" },
  { label: "Production" },
];

export function ApproachVisualDelivery() {
  return (
    <div className="relative flex h-[230px] w-full items-center justify-center sm:h-[260px]">
      <GlassPanel
        as="div"
        elevation="soft"
        padding="none"
        data-approach-layer=""
        className="absolute left-1/2 top-4 h-[176px] w-[196px] -translate-x-1/2 !rounded-[22px] !border-white/90 !bg-[linear-gradient(155deg,rgba(235,242,255,0.72)_0%,rgba(218,230,253,0.42)_100%)] shadow-[var(--shadow-subtle)] sm:h-[206px] sm:w-[286px] sm:-translate-x-[40%]"
      />

      {/* Floating rocket emblem tile */}
      <div
        data-approach-layer=""
        className="relative z-30 -mr-4 -mt-24 shrink-0 sm:-mr-5 sm:mt-0"
      >
        <GlassPanel
          as="div"
          elevation="card"
          padding="none"
          data-approach-float=""
          className="flex h-[48px] w-[48px] items-center justify-center !rounded-[14px] !border-white !bg-white/92 text-signal-blue shadow-[0_18px_36px_-14px_rgba(36,68,162,0.22)] sm:h-[78px] sm:w-[78px] sm:!rounded-[18px]"
        >
          <RocketIcon size={20} strokeWidth={1.85} className="sm:h-6 sm:w-6" />
        </GlassPanel>
      </div>

      {/* Launch & handover card */}
      <Card
        data-approach-layer=""
        className="relative z-20 w-[216px] shrink-0 !rounded-[20px] !border-white !bg-white/96 p-3.5 shadow-[0_22px_48px_-16px_rgba(24,52,128,0.20),0_4px_12px_rgba(11,15,26,0.05)] sm:w-[316px] sm:p-5"
      >
        <div className="flex items-center gap-3">
          <Avatar variant="brand" size="md" alt="NUTONE launch badge" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-display text-[13.5px] font-semibold text-navy sm:text-[14.5px]">
                Launch Ready
              </span>
              <Badge variant="solid" size="sm">
                Shipped
              </Badge>
            </div>
            <StatusDot tone="live" label="Live & Handed Over" halo className="mt-1" />
          </div>
        </div>

        <div className="mt-3.5 flex justify-center">
          <Breadcrumb
            items={LAUNCH_PATH}
            className="px-2.5 py-1.5 text-[11px] sm:px-3.5 sm:py-2 sm:text-[12.5px]"
          />
        </div>

        <Alert variant="info" className="mt-3.5 py-2 text-[11.5px]">
          Clean deployment &amp; documentation handed over.
        </Alert>
      </Card>
    </div>
  );
}
