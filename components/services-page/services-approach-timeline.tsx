"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import type { ServicesApproachStage } from "@/lib/services-page";
import { ServicesApproachStageItem } from "./services-approach-stage-item";

export interface ServicesApproachTimelineProps {
  stages: ServicesApproachStage[];
}

/**
 * Connected 6-stage horizontal rail (vertical spine on mobile/tablet) with a
 * subtle scroll-scrubbed Signal Blue progress line. Falls back to a filled
 * static line under prefers-reduced-motion.
 */
export function ServicesApproachTimeline({
  stages,
}: ServicesApproachTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressDesktopRef = useRef<HTMLSpanElement | null>(null);
  const progressMobileRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const desktopLine = progressDesktopRef.current;
    const mobileLine = progressMobileRef.current;
    if (!container) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) {
          if (desktopLine) gsap.set(desktopLine, { scaleX: 1 });
          if (mobileLine) gsap.set(mobileLine, { scaleY: 1 });
          return;
        }

        if (isDesktop && desktopLine) {
          gsap.fromTo(
            desktopLine,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top 80%",
                end: "bottom 65%",
                scrub: 0.4,
                refreshPriority: 0,
              },
            },
          );
        } else if (!isDesktop && mobileLine) {
          gsap.fromTo(
            mobileLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top 82%",
                end: "bottom 72%",
                scrub: 0.4,
                refreshPriority: 0,
              },
            },
          );
        }
      },
      container,
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative mt-12 sm:mt-14 lg:mt-16">
      {/* Horizontal connector track on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 right-5 top-5 hidden h-px bg-navy/12 lg:block"
      >
        <span
          ref={progressDesktopRef}
          className="block h-full w-full origin-left bg-gradient-to-r from-signal-blue via-signal-blue-400 to-signal-blue"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Vertical connector track on mobile / tablet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[27px] top-5 w-px bg-navy/12 lg:hidden"
      >
        <span
          ref={progressMobileRef}
          className="block h-full w-full origin-top bg-gradient-to-b from-signal-blue via-signal-blue-400 to-signal-blue"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      <ol className="relative grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-6 lg:gap-x-5">
        {stages.map((stage) => (
          <ServicesApproachStageItem key={stage.id} stage={stage} />
        ))}
      </ol>
    </div>
  );
}
