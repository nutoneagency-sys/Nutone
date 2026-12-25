"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { scrollToElement } from "@/lib/scroll";
import { FinalCtaBackdrop } from "./final-cta-backdrop";
import { FinalCtaContent } from "./final-cta-content";
import { FinalCtaLowerArc } from "./final-cta-lower-arc";
import { FinalCtaProjectModal } from "./final-cta-project-modal";
import { FinalCtaUpperArc } from "./final-cta-upper-arc";

ensureGsapRegistered();

const UPPER_VIEWBOX_WIDTH = 1440;
const UPPER_VIEWBOX_HEIGHT = 810;
const NODE_ANCHOR_X = 1063;
const NODE_ANCHOR_Y = 221;

export function FinalCtaSection() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasEnteredRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();

    const upperArc = section.querySelector<SVGPathElement>(
      "[data-final-cta-arc]"
    );
    const lowerArc = section.querySelector<SVGPathElement>(
      "[data-final-cta-lower-arc]"
    );
    const arcFrame = section.querySelector<HTMLElement>(
      "[data-final-cta-arc-frame]"
    );
    const nodeMover = section.querySelector<HTMLElement>(
      "[data-final-cta-node-mover]"
    );

    if (!upperArc || !arcFrame || !nodeMover) return;

    const upperLength = upperArc.getTotalLength();
    const lowerLength = lowerArc ? lowerArc.getTotalLength() : 0;
    if (upperLength <= 0) return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Matching ApproachProcessJourney & WorkShowcaseSection: under prefers-reduced-motion
    // we soften speed instead of killing the requested line-draw and looping node animation.
    const drawDurationUpper = isReduced ? 1.3 : isDesktop ? 1.55 : 1.25;
    const drawDurationLower = isReduced ? 1.05 : isDesktop ? 1.2 : 1;
    const loopDuration = isReduced
      ? isDesktop
        ? 10
        : 8
      : isDesktop
        ? 7
        : 5.6;

    const frameSize = {
      width: UPPER_VIEWBOX_WIDTH,
      height: UPPER_VIEWBOX_HEIGHT,
    };
    const travel = { progress: 0 };
    let isLoopStarted = false;
    let isSectionVisible = false;
    let drawTween: gsap.core.Timeline | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let visibilityObserver: IntersectionObserver | null = null;

    const setNodeX = gsap.quickSetter(nodeMover, "x", "px");
    const setNodeY = gsap.quickSetter(nodeMover, "y", "px");

    const measureFrame = () => {
      const rect = arcFrame.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        frameSize.width = rect.width;
        frameSize.height = rect.height;
      }
    };

    const placeNodeAt = (progress: number) => {
      const clamped = Math.min(1, Math.max(0, progress));
      const point = upperArc.getPointAtLength(clamped * upperLength);
      setNodeX(
        ((point.x - NODE_ANCHOR_X) / UPPER_VIEWBOX_WIDTH) * frameSize.width
      );
      setNodeY(
        ((point.y - NODE_ANCHOR_Y) / UPPER_VIEWBOX_HEIGHT) * frameSize.height
      );
    };

    measureFrame();
    placeNodeAt(0);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        measureFrame();
        placeNodeAt(travel.progress);
      });
      resizeObserver.observe(arcFrame);
    }

    const circleLoop = gsap.to(travel, {
      progress: 1,
      duration: loopDuration,
      ease: "none",
      repeat: -1,
      repeatDelay: 0.4,
      paused: true,
      onUpdate: () => {
        placeNodeAt(travel.progress);
      },
    });

    const syncLoopPlayback = () => {
      if (!isLoopStarted) return;
      if (isSectionVisible) circleLoop.play();
      else circleLoop.pause();
    };

    const startLineDrawAndLoop = () => {
      if (!hasEnteredRef.current) {
        hasEnteredRef.current = true;

        drawTween = gsap.timeline({
          onComplete: () => {
            gsap.set(upperArc, {
              clearProps: "strokeDasharray,strokeDashoffset",
            });
            if (lowerArc) {
              gsap.set(lowerArc, {
                clearProps: "strokeDasharray,strokeDashoffset",
              });
            }
          },
        });

        drawTween.to(
          upperArc,
          {
            strokeDashoffset: 0,
            duration: drawDurationUpper,
            ease: "power2.inOut",
          },
          0
        );

        if (lowerArc && lowerLength > 0) {
          drawTween.to(
            lowerArc,
            {
              strokeDashoffset: 0,
              duration: drawDurationLower,
              ease: "power2.inOut",
            },
            0.15
          );
        }
      }

      if (!isLoopStarted) {
        isLoopStarted = true;
      }
      syncLoopPlayback();
    };

    // Start lines hidden until the section actually enters view; never hide headline/copy/actions.
    if (!hasEnteredRef.current) {
      gsap.set(upperArc, {
        strokeDasharray: upperLength,
        strokeDashoffset: upperLength,
      });
      if (lowerArc && lowerLength > 0) {
        gsap.set(lowerArc, {
          strokeDasharray: lowerLength,
          strokeDashoffset: lowerLength,
        });
      }
    }

    const rect = section.getBoundingClientRect();
    const initiallyVisible = rect.bottom > 0 && rect.top < window.innerHeight * 0.92;
    isSectionVisible = rect.bottom > 0 && rect.top < window.innerHeight;

    if (initiallyVisible || hasEnteredRef.current) {
      startLineDrawAndLoop();
    }

    // Native IntersectionObserver avoids stale ScrollTrigger offsets below pinned sections (e.g. WorkShowcase).
    if (typeof IntersectionObserver !== "undefined") {
      visibilityObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          isSectionVisible = entry.isIntersecting;
          if (entry.isIntersecting) {
            startLineDrawAndLoop();
          } else {
            syncLoopPlayback();
          }
        },
        { threshold: 0.08 }
      );
      visibilityObserver.observe(section);
    } else {
      startLineDrawAndLoop();
    }

    return () => {
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      drawTween?.kill();
      circleLoop.kill();
      gsap.set(nodeMover, { clearProps: "transform" });
      gsap.set(upperArc, { clearProps: "strokeDasharray,strokeDashoffset" });
      if (lowerArc) {
        gsap.set(lowerArc, { clearProps: "strokeDasharray,strokeDashoffset" });
      }
    };
  }, []);

  const handleSeeWork = () => {
    scrollToElement("work-showcase");
  };

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="relative flex min-h-[560px] w-full flex-col items-center justify-center overflow-hidden bg-transparent px-5 pb-20 pt-24 sm:min-h-[660px] sm:px-8 sm:py-28 lg:min-h-[min(100dvh,810px)] lg:px-14 lg:py-32 xl:px-16"
    >
      <FinalCtaBackdrop />
      <FinalCtaUpperArc />
      <FinalCtaLowerArc />

      <FinalCtaContent
        onStartProject={() => setProjectModalOpen(true)}
        onSeeWork={handleSeeWork}
      />

      <FinalCtaProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />
    </section>
  );
}
