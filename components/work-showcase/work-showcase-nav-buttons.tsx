"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { IconButton } from "@/components/ui";
import { cn } from "@/lib/cn";

export interface WorkShowcaseNavButtonsProps {
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}

export function WorkShowcaseNavButtons({
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
  className,
}: WorkShowcaseNavButtonsProps) {
  return (
    <div className={cn("flex items-center gap-2.5 sm:gap-3", className)}>
      <IconButton
        variant="outline"
        size="lg"
        disabled={!canGoPrev}
        onClick={onPrev}
        aria-label="Previous showcase project"
        aria-controls="work-showcase-panel"
        className="h-11 w-11 !border-[rgba(28,52,118,0.26)] !bg-white/70 text-navy shadow-[0_6px_18px_-10px_rgba(36,68,162,0.22)] hover:!border-signal-blue hover:!bg-white hover:text-signal-blue sm:h-12 sm:w-12"
      >
        <ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" />
      </IconButton>

      <IconButton
        variant="outline"
        size="lg"
        disabled={!canGoNext}
        onClick={onNext}
        aria-label="Next showcase project"
        aria-controls="work-showcase-panel"
        className="h-11 w-11 !border-[rgba(28,52,118,0.26)] !bg-white/70 text-navy shadow-[0_6px_18px_-10px_rgba(36,68,162,0.22)] hover:!border-signal-blue hover:!bg-white hover:text-signal-blue sm:h-12 sm:w-12"
      >
        <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
      </IconButton>
    </div>
  );
}
