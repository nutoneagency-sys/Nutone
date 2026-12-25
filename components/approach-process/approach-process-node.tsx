import { GlassPanel, StatusDot } from "@/components/ui";
import { cn } from "@/lib/cn";

export interface ApproachProcessNodeProps {
  index: number;
  setNodeRef: (el: HTMLDivElement | null) => void;
  className?: string;
}

export function ApproachProcessNode({
  index,
  setNodeRef,
  className,
}: ApproachProcessNodeProps) {
  return (
    <div
      ref={setNodeRef}
      data-process-node={index}
      aria-hidden="true"
      className={cn(
        "relative flex h-9 w-9 shrink-0 items-center justify-center sm:h-10 sm:w-10",
        className
      )}
    >
      {/* Dormant frosted outer ring (always visible so the journey map reads clearly) */}
      <GlassPanel
        as="div"
        elevation="soft"
        padding="none"
        className="flex h-full w-full items-center justify-center !rounded-full !border-[var(--color-border-blue)]/75 !bg-white/80"
      >
        <StatusDot
          tone="inactive"
          className="gap-0 [&>span:first-child]:h-2.5 [&>span:first-child]:w-2.5 sm:[&>span:first-child]:h-3 sm:[&>span:first-child]:w-3 [&>span:first-child]:bg-navy/25"
        />
      </GlassPanel>

      {/* Active glowing Signal Blue halo layer animated on arrival */}
      <div
        data-process-node-active={index}
        className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-full border border-signal-blue/25 bg-signal-blue-50/90 shadow-[0_0_20px_rgba(65,105,225,0.28)]"
      >
        <GlassPanel
          as="div"
          elevation="soft"
          padding="none"
          className="flex h-[26px] w-[26px] items-center justify-center !rounded-full !border-white !bg-white shadow-[var(--shadow-subtle)] sm:h-[30px] sm:w-[30px]"
        >
          <StatusDot
            tone="active"
            halo
            className="gap-0 [&>span:first-child]:h-3 [&>span:first-child]:w-3 sm:[&>span:first-child]:h-3.5 sm:[&>span:first-child]:w-3.5"
          />
        </GlassPanel>
      </div>
    </div>
  );
}
