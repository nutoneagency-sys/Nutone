"use client";

import { ApproachIcon } from "@/components/icons";
import { GlassPanel } from "@/components/ui";
import type { ApproachStage } from "@/lib/approach";
import { cn } from "@/lib/cn";

export interface ApproachStepItemProps {
  stage: ApproachStage;
  stepIndex: number;
  isCurrent: boolean;
  isReached: boolean;
  onSelect: (index: number) => void;
  setNodeRef: (el: HTMLSpanElement | null) => void;
}

export function ApproachStepItem({
  stage,
  stepIndex,
  isCurrent,
  isReached,
  onSelect,
  setNodeRef,
}: ApproachStepItemProps) {
  return (
    <button
      type="button"
      data-approach-step=""
      aria-current={isCurrent ? "step" : undefined}
      onClick={() => onSelect(stepIndex)}
      className={cn(
        "nt-focus-ring group relative flex w-full items-start gap-4 rounded-[var(--radius-xl)] px-2 py-1 text-left transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)] cursor-pointer sm:gap-5",
      )}
    >
      {/* Vertical timeline node aligned with the center of the icon tile */}
      <span
        ref={setNodeRef}
        data-approach-node={stepIndex}
        aria-hidden="true"
        className="relative z-10 flex h-[54px] w-7 shrink-0 items-center justify-center sm:h-[58px]"
      >
        <span
          className={cn(
            "relative flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)]",
            isCurrent
              ? "h-6 w-6 border border-signal-blue/45 bg-white shadow-[var(--glow-signal-dot)] scale-100"
              : isReached
                ? "h-4 w-4 border-[1.5px] border-signal-blue bg-[#EEF3FE] scale-100"
                : "h-3.5 w-3.5 border-[1.5px] border-navy/25 bg-[#F4F7FE] group-hover:border-signal-blue/50",
          )}
        >
          <span
            className={cn(
              "rounded-full transition-[width,height,background-color,scale] duration-[var(--duration-base)] ease-[var(--ease-frequency)]",
              isCurrent
                ? "h-2.5 w-2.5 bg-signal-blue scale-100"
                : isReached
                  ? "h-2 w-2 bg-signal-blue scale-100"
                  : "h-1.5 w-1.5 bg-transparent scale-0",
            )}
          />
        </span>
      </span>

      {/* Glass icon tile */}
      <GlassPanel
        as="div"
        elevation="soft"
        padding="none"
        className={cn(
          "flex h-[54px] w-[54px] shrink-0 items-center justify-center !rounded-[var(--radius-lg)] transition-[background-color,border-color,box-shadow,color,scale] duration-[var(--duration-base)] ease-[var(--ease-frequency)] sm:h-[58px] sm:w-[58px]",
          isCurrent
            ? "!border-signal-blue/35 !bg-[linear-gradient(145deg,rgba(255,255,255,0.98)_0%,rgba(230,239,254,0.92)_100%)] text-signal-blue shadow-[0_10px_24px_-10px_rgba(65,105,225,0.38),inset_0_1.5px_0_rgba(255,255,255,1)] scale-[1.03]"
            : isReached
              ? "!border-[rgba(196,214,252,0.88)] !bg-white/80 text-signal-blue-700 shadow-[var(--shadow-subtle)]"
              : "!border-[rgba(206,220,252,0.75)] !bg-white/65 text-navy/75 group-hover:!border-signal-blue/30 group-hover:text-signal-blue",
        )}
      >
        <ApproachIcon name={stage.icon} size={23} strokeWidth={1.85} />
      </GlassPanel>

      {/* Step copy */}
      <div className="min-w-0 flex-1 pt-0.5">
        <h3
          className={cn(
            "font-display text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] transition-colors duration-[var(--duration-base)] sm:text-[18.5px]",
            isCurrent
              ? "text-navy"
              : isReached
                ? "text-navy/90"
                : "text-navy/70 group-hover:text-navy",
          )}
        >
          <span
            className={cn(
              "mr-1 tabular-nums transition-colors duration-[var(--duration-base)]",
              isCurrent ? "text-signal-blue" : "text-inherit",
            )}
          >
            {stage.index}.
          </span>{" "}
          {stage.stepTitle}
        </h3>
        <p
          className={cn(
            "mt-1 text-[13.5px] font-medium leading-[1.48] transition-colors duration-[var(--duration-base)] sm:text-[14px]",
            isCurrent ? "text-ink-secondary" : "text-ink-muted",
          )}
        >
          {stage.stepDescription}
        </p>
      </div>
    </button>
  );
}
