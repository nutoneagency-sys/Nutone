"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button, IconButton } from "@/components/ui";
import { formatCounter } from "@/lib/projects";

export interface WorkControlsProps {
  currentPage: number;
  totalPages: number;
  totalProjects: number;
  expanded: boolean;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleExplore: () => void;
}

export function WorkControls({
  currentPage,
  totalPages,
  totalProjects,
  expanded,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
  onToggleExplore,
}: WorkControlsProps) {
  return (
    <div className="mt-8 flex flex-col items-center justify-between gap-5 sm:mt-10 sm:flex-row">
      {!expanded ? (
        <div className="flex items-center gap-4">
          <IconButton
            variant="outline"
            size="lg"
            disabled={!canGoPrev}
            onClick={onPrev}
            aria-label="Previous projects"
            aria-controls="work-carousel-panel"
            className="h-11 w-11 !border-[rgba(11,15,26,0.18)] !bg-white/60 text-navy hover:!border-signal-blue hover:!bg-white hover:text-signal-blue"
          >
            <ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>

          <p
            aria-live="polite"
            className="min-w-[66px] text-center font-display text-[17px] font-medium tracking-[0.02em] tabular-nums"
          >
            <span className="font-semibold text-signal-blue">
              {formatCounter(currentPage)}
            </span>
            <span className="mx-1.5 text-ink-muted/65">/</span>
            <span className="text-ink-secondary">
              {formatCounter(totalPages)}
            </span>
          </p>

          <IconButton
            variant="outline"
            size="lg"
            disabled={!canGoNext}
            onClick={onNext}
            aria-label="Next projects"
            aria-controls="work-carousel-panel"
            className="h-11 w-11 !border-[rgba(11,15,26,0.18)] !bg-white/60 text-navy hover:!border-signal-blue hover:!bg-white hover:text-signal-blue"
          >
            <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
        </div>
      ) : (
        <p className="text-[14px] font-medium text-ink-secondary">
          Showing {totalProjects} studio{" "}
          {totalProjects === 1 ? "concept" : "concepts"}
        </p>
      )}

      <Button
        variant="secondary"
        size="lg"
        onClick={onToggleExplore}
        aria-expanded={expanded}
        aria-controls="work-carousel-panel"
        rightIcon={
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        }
        className="group h-12 px-7 text-[14.5px] font-medium sm:h-[52px] sm:px-8 sm:text-[15px]"
      >
        {expanded ? "Show Carousel" : "Explore More"}
      </Button>
    </div>
  );
}
