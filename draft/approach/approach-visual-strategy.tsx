import { CodeBracketsIcon } from "@/components/icons";
import {
  Badge,
  Card,
  Chip,
  GlassPanel,
  SegmentedControl,
  Stepper,
} from "@/components/ui";

const STRATEGY_STEPS = [
  { label: "Scope" },
  { label: "Flows" },
  { label: "System" },
];

export function ApproachVisualStrategy() {
  return (
    <div className="relative flex h-[230px] w-full items-center justify-center sm:h-[260px]">
      <GlassPanel
        as="div"
        elevation="soft"
        padding="none"
        data-approach-layer=""
        className="absolute left-1/2 top-4 h-[176px] w-[196px] -translate-x-1/2 !rounded-[22px] !border-white/90 !bg-[linear-gradient(155deg,rgba(235,242,255,0.72)_0%,rgba(218,230,253,0.42)_100%)] shadow-[var(--shadow-subtle)] sm:h-[204px] sm:w-[270px] sm:-translate-x-[40%]"
      />

      {/* Floating strategy icon tile */}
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
          <CodeBracketsIcon size={21} strokeWidth={1.9} className="sm:h-7 sm:w-7" />
        </GlassPanel>
      </div>

      {/* Architecture & roadmap planning card */}
      <Card
        data-approach-layer=""
        className="relative z-20 w-[212px] shrink-0 !rounded-[20px] !border-white !bg-white/96 p-3.5 shadow-[0_22px_48px_-16px_rgba(24,52,128,0.20),0_4px_12px_rgba(11,15,26,0.05)] sm:w-[304px] sm:p-5"
      >
        <div className="flex justify-center">
          <SegmentedControl
            size="sm"
            value="architecture"
            aria-label="Strategy focus"
            className="[&_button]:px-2.5 [&_button]:text-[11px] sm:[&_button]:px-3.5 sm:[&_button]:text-[12px]"
            options={[
              { label: "Architecture", value: "architecture" },
              { label: "UX Flow", value: "ux" },
            ]}
          />
        </div>

        <Stepper steps={STRATEGY_STEPS} currentStep={2} className="mt-4" />

        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
          <Badge variant="soft" size="sm">
            Sitemap
          </Badge>
          <Chip>Wireframes</Chip>
          <Badge variant="lavender" size="sm">
            Milestones
          </Badge>
        </div>
      </Card>
    </div>
  );
}
