import { CheckMarkIcon } from "@/components/icons";
import { GlassPanel } from "@/components/ui";
import type { ApproachProcessStage } from "@/lib/approach-process";
import { cn } from "@/lib/cn";
import { ApproachProcessNode } from "./approach-process-node";

export interface ApproachProcessStepProps {
  stage: ApproachProcessStage;
  stepIndex: number;
  setNodeRef: (el: HTMLDivElement | null) => void;
  setAnchorRef: (el: HTMLSpanElement | null) => void;
}

const DESKTOP_GRID_PLACEMENT: string[] = [
  "md:col-start-1 md:row-start-1 md:row-span-2 md:justify-self-end",
  "md:col-start-2 md:row-start-2 md:row-span-2 md:justify-self-start",
  "md:col-start-1 md:row-start-3 md:row-span-2 md:justify-self-end",
  "md:col-start-2 md:row-start-4 md:row-span-2 md:justify-self-start",
  "md:col-start-1 md:row-start-5 md:row-span-2 md:justify-self-end",
  "md:col-start-2 md:row-start-6 md:row-span-2 md:justify-self-start",
];

export function ApproachProcessStep({
  stage,
  stepIndex,
  setNodeRef,
  setAnchorRef,
}: ApproachProcessStepProps) {
  const placementClass = DESKTOP_GRID_PLACEMENT[stepIndex] ?? "";

  return (
    <li
      data-process-step={stepIndex}
      className={cn(
        "relative z-10 w-full md:max-w-[320px] md:pb-20 lg:max-w-[360px] lg:pb-28 xl:max-w-[390px] xl:pb-32",
        placementClass,
      )}
    >
      <div className="flex items-start gap-4 md:block">
        {/* Node + counter row */}
        <div className="flex shrink-0 flex-col items-center md:flex-row md:gap-4">
          <ApproachProcessNode index={stepIndex} setNodeRef={setNodeRef} />

          <span
            ref={setAnchorRef}
            data-process-anchor={stepIndex}
            className="hidden md:inline-flex md:items-baseline md:gap-1 md:font-display md:text-[15px] md:font-semibold md:tabular-nums"
          >
            <span className="text-signal-blue">{stage.index}</span>
            <span aria-hidden="true" className="text-ink-muted">
              /
            </span>
            <span className="text-ink-muted">{stage.total}</span>
          </span>
        </div>

        {/* Step copy block revealed as line reaches this point */}
        <div data-process-copy={stepIndex} className="min-w-0 flex-1 md:mt-5">
          {/* Mobile counter sits above the heading */}
          <p className="mb-1.5 inline-flex items-baseline gap-1 font-display text-[13.5px] font-semibold tabular-nums md:hidden">
            <span className="text-signal-blue">{stage.index}</span>
            <span aria-hidden="true" className="text-ink-muted">
              /
            </span>
            <span className="text-ink-muted">{stage.total}</span>
          </p>

          <h3 className="font-display text-[clamp(1.375rem,2.35vw,1.9rem)] font-semibold leading-[1.16] tracking-[-0.024em] text-navy">
            {stage.title}
          </h3>

          <p className="mt-2.5 text-[14px] font-medium leading-[1.58] text-ink-secondary sm:text-[14.5px]">
            {stage.description}
          </p>

          <ul className="mt-4 flex flex-col gap-2">
            {stage.bullets.map((bullet) => (
              <li
                key={bullet}
                data-process-bullet={stepIndex}
                className="flex items-start gap-2.5 text-[13.5px] font-medium leading-[1.45] text-ink-secondary sm:text-[14px]"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-signal-blue text-white shadow-[0_3px_10px_-3px_rgba(65,105,225,0.5)]"
                >
                  <CheckMarkIcon size={10} strokeWidth={2.75} />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <GlassPanel
            as="div"
            elevation="soft"
            padding="none"
            data-process-outcome={stepIndex}
            className="mt-5 max-w-[330px] !rounded-[var(--radius-lg)] !border-[var(--color-signal-blue-200)]/45 !bg-[#E8EFFD]/92 px-4 py-3 !shadow-[0_4px_14px_-10px_rgba(65,105,225,0.18)] !backdrop-blur-none"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-blue">
              The Outcome
            </p>
            <p className="mt-0.5 text-[13.5px] font-semibold leading-[1.4] text-navy sm:text-[14px]">
              {stage.outcome}
            </p>
          </GlassPanel>
        </div>
      </div>
    </li>
  );
}
