import { LaptopIcon } from "@/components/icons";
import {
  Badge,
  Card,
  DataTable,
  GlassPanel,
  LinearProgress,
  StatusDot,
  type ProjectRow,
} from "@/components/ui";

const BUILD_ROWS: ProjectRow[] = [
  {
    id: "ui-tokens",
    name: "Design Tokens",
    status: "Live",
    tone: "live",
    date: "Stage 1",
    thumbnail: "/design-system/wave-deep-blue.jpg",
  },
  {
    id: "core-api",
    name: "Core App",
    status: "In Progress",
    tone: "in-progress",
    date: "Stage 2",
    thumbnail: "/design-system/wave-dark.jpg",
  },
];

export function ApproachVisualDevelopment() {
  return (
    <div className="relative flex h-[242px] w-full flex-col items-center justify-center sm:h-[260px] sm:flex-row">
      <GlassPanel
        as="div"
        elevation="soft"
        padding="none"
        data-approach-layer=""
        className="absolute left-1/2 top-4 h-[178px] w-[204px] -translate-x-1/2 !rounded-[22px] !border-white/90 !bg-[linear-gradient(155deg,rgba(235,242,255,0.72)_0%,rgba(218,230,253,0.42)_100%)] shadow-[var(--shadow-subtle)] sm:h-[208px] sm:w-[306px] sm:-translate-x-[42%]"
      />

      {/* Floating laptop emblem tile */}
      <div
        data-approach-layer=""
        className="relative z-30 -mb-3 mr-auto ml-4 shrink-0 sm:mb-0 sm:ml-0 sm:-mr-5"
      >
        <GlassPanel
          as="div"
          elevation="card"
          padding="none"
          data-approach-float=""
          className="flex h-[44px] w-[44px] items-center justify-center !rounded-[14px] !border-white !bg-white/92 text-signal-blue shadow-[0_18px_36px_-14px_rgba(36,68,162,0.22)] sm:h-[78px] sm:w-[78px] sm:!rounded-[18px]"
        >
          <LaptopIcon size={20} strokeWidth={1.85} className="sm:h-7 sm:w-7" />
        </GlassPanel>
      </div>

      {/* Engineering build status card */}
      <Card
        data-approach-layer=""
        className="relative z-20 w-[246px] shrink-0 !rounded-[20px] !border-white !bg-white/96 p-3 shadow-[0_22px_48px_-16px_rgba(24,52,128,0.20),0_4px_12px_rgba(11,15,26,0.05)] sm:w-[342px] sm:p-4"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <StatusDot tone="in-progress" label="Active Build" halo />
          <Badge variant="soft" size="sm">
            Components
          </Badge>
        </div>

        <DataTable
          rows={BUILD_ROWS}
          className="!overflow-x-hidden [&_table]:min-w-0 [&_td]:px-1 [&_th]:px-1 [&_td:nth-child(3)]:hidden [&_th:nth-child(3)]:hidden [&_td:last-child]:hidden [&_th:last-child]:hidden sm:[&_td]:px-2 sm:[&_th]:px-2 sm:[&_td:nth-child(3)]:table-cell sm:[&_th:nth-child(3)]:table-cell"
        />

        <LinearProgress
          value={84}
          label="Build completion"
          className="mt-2.5"
        />
      </Card>
    </div>
  );
}
