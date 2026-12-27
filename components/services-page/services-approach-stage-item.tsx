import type { ServicesApproachStage } from "@/lib/services-page";

export interface ServicesApproachStageItemProps {
  stage: ServicesApproachStage;
}

export function ServicesApproachStageItem({
  stage,
}: ServicesApproachStageItemProps) {
  return (
    <li
      data-approach-node=""
      className="relative flex items-start gap-5 pl-2 lg:flex-col lg:gap-0 lg:pl-0"
    >
      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-signal-blue/35 bg-white font-display text-[12px] font-semibold text-signal-blue shadow-[0_6px_18px_-8px_rgba(65,105,225,0.45)] tabular-nums lg:mb-6">
        {stage.index}
      </div>

      <div className="min-w-0 pb-8 lg:pb-0 lg:pr-4">
        <h3 className="font-display text-[17px] font-semibold leading-[1.28] tracking-[-0.018em] text-navy lg:text-[16.5px] xl:text-[17.5px]">
          {stage.title}
        </h3>
        <p className="mt-2.5 text-[14px] font-normal leading-[1.6] text-ink-secondary lg:text-[13.5px] xl:text-[14px]">
          {stage.description}
        </p>
      </div>
    </li>
  );
}
