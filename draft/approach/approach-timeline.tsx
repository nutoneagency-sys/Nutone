"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ApproachStage } from "@/lib/approach";
import { ApproachStepItem } from "./approach-step-item";

export interface ApproachTimelineProps {
  stages: ApproachStage[];
  activeStep: number;
  reachedStep: number;
  onSelectStep: (index: number) => void;
}

export function ApproachTimeline({
  stages,
  activeStep,
  reachedStep,
  onSelectStep,
}: ApproachTimelineProps) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [railBounds, setRailBounds] = useState({ top: 34, bottom: 34 });

  const measureRail = useCallback(() => {
    const list = listRef.current;
    const firstNode = nodeRefs.current[0];
    const lastNode = nodeRefs.current[stages.length - 1];
    if (!list || !firstNode || !lastNode) return;

    const listRect = list.getBoundingClientRect();
    const firstRect = firstNode.getBoundingClientRect();
    const lastRect = lastNode.getBoundingClientRect();

    const top = Math.max(0, firstRect.top - listRect.top + firstRect.height / 2);
    const bottom = Math.max(
      0,
      listRect.bottom - (lastRect.top + lastRect.height / 2)
    );
    setRailBounds((prev) =>
      Math.abs(prev.top - top) < 0.5 && Math.abs(prev.bottom - bottom) < 0.5
        ? prev
        : { top, bottom }
    );
  }, [stages.length]);

  useEffect(() => {
    measureRail();
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => measureRail());
    observer.observe(list);
    return () => observer.disconnect();
  }, [measureRail]);

  return (
    <div
      ref={listRef}
      data-approach-timeline=""
      role="group"
      aria-label="Project approach stages"
      className="relative flex flex-col gap-10 lg:h-full lg:justify-between lg:gap-4 lg:py-4"
    >
      {/* Continuous vertical background rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[22px] z-0 w-[2px] -translate-x-1/2 overflow-hidden rounded-full bg-navy/15"
        style={{ top: `${railBounds.top}px`, bottom: `${railBounds.bottom}px` }}
      >
        <div
          data-approach-rail-fill=""
          className="h-full w-full origin-top rounded-full bg-gradient-to-b from-signal-blue via-signal-blue to-signal-blue-400 shadow-[0_0_8px_rgba(65,105,225,0.45)] will-change-transform"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      {stages.map((stage, index) => (
        <ApproachStepItem
          key={stage.id}
          stage={stage}
          stepIndex={index}
          isCurrent={activeStep === index}
          isReached={reachedStep >= index}
          onSelect={onSelectStep}
          setNodeRef={(el) => {
            nodeRefs.current[index] = el;
          }}
        />
      ))}
    </div>
  );
}
