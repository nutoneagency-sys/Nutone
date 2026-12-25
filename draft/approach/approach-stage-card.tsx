"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge, GlassPanel, IconButton, StatusDot } from "@/components/ui";
import type { ApproachStage } from "@/lib/approach";
import { formatCounter } from "@/lib/projects";
import { ApproachStageVisual } from "./approach-stage-visual";

export interface ApproachStageCardProps {
  stage: ApproachStage;
  currentStep: number;
  totalSteps: number;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function ApproachStageCard({
  stage,
  currentStep,
  totalSteps,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: ApproachStageCardProps) {
  return (
    <GlassPanel
      as="article"
      elevation="panel"
      padding="none"
      data-approach-stage=""
      className="relative flex min-h-[420px] w-full flex-col justify-between overflow-clip !rounded-[26px] !border-[rgba(206,220,250,0.85)] !bg-[linear-gradient(160deg,rgba(246,249,255,0.84)_0%,rgba(235,242,254,0.68)_52%,rgba(248,250,255,0.86)_100%)] p-5 shadow-[0_22px_52px_-20px_rgba(36,68,162,0.18),0_2px_10px_rgba(11,15,26,0.03),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-[var(--blur-glass-lg)] sm:min-h-[468px] sm:p-8 lg:h-full lg:min-h-0 lg:p-10"
    >
      <p className="sr-only" aria-live="polite">
        Stage {currentStep + 1} of {totalSteps}: {stage.stepTitle}.{" "}
        {stage.cardHeadline}
      </p>

      {/* Subtle cool internal ambient bloom (no wave graphic) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full blur-[56px]"
        style={{
          background:
            "radial-gradient(circle, rgba(164, 190, 253, 0.36) 0%, rgba(218, 230, 253, 0.14) 60%, transparent 82%)",
        }}
      />

      {/* Top counter pill */}
      <div className="relative z-10 flex items-center justify-end">
        <Badge
          variant="lavender"
          size="md"
          className="!border-[rgba(206,220,250,0.82)] !bg-white/75 px-3.5 py-1 font-display text-[13px] font-medium tracking-[0.04em] tabular-nums shadow-[var(--shadow-subtle)]"
        >
          <span className="font-semibold text-signal-blue">
            {formatCounter(currentStep + 1)}
          </span>
          <span className="mx-1 text-ink-muted/65">/</span>
          <span className="text-ink-secondary">
            {formatCounter(totalSteps)}
          </span>
        </Badge>
      </div>

      {/* Stage-specific design-system composition */}
      <div
        key={stage.id}
        data-approach-visual=""
        aria-hidden="true"
        inert
        className="relative z-10 my-2 flex flex-1 items-center justify-center"
      >
        <div className="flex w-full items-center justify-center lg:scale-100 xl:scale-[1.16]">
          <ApproachStageVisual variant={stage.icon} />
        </div>
      </div>

      {/* Bottom stage copy & navigation arrows */}
      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div data-approach-card-content="" className="min-w-0 max-w-[430px]">
          <Badge
            variant="lavender"
            size="sm"
            className="inline-flex items-center gap-2 !border-[rgba(206,220,250,0.80)] !bg-white/85 px-3 py-1 text-[12px] font-medium text-navy shadow-[0_2px_8px_-4px_rgba(24,52,128,0.16)]"
          >
            <StatusDot tone="active" />
            <span>{stage.badgeLabel}</span>
          </Badge>

          <h3 className="mt-3.5 font-display text-[21px] font-semibold leading-[1.2] tracking-[-0.024em] text-navy sm:text-[25px] lg:text-[26px]">
            {stage.cardHeadline}
          </h3>

          <p className="mt-2 text-[14px] font-medium leading-[1.55] text-ink-secondary sm:text-[15px]">
            {stage.cardDescription}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 self-end">
          <IconButton
            variant="outline"
            size="lg"
            disabled={!canGoPrev}
            onClick={onPrev}
            aria-label="Previous stage"
            className="h-10 w-10 !border-[rgba(11,15,26,0.18)] !bg-white/70 text-navy hover:!border-signal-blue hover:!bg-white hover:text-signal-blue sm:h-11 sm:w-11"
          >
            <ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>

          <IconButton
            variant="outline"
            size="lg"
            disabled={!canGoNext}
            onClick={onNext}
            aria-label="Next stage"
            className="h-10 w-10 !border-[rgba(11,15,26,0.18)] !bg-white/70 text-navy hover:!border-signal-blue hover:!bg-white hover:text-signal-blue sm:h-11 sm:w-11"
          >
            <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </GlassPanel>
  );
}
