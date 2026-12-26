"use client";

import { useEffect, useRef } from "react";
import { FinalCtaBackdrop } from "@/components/final-cta/final-cta-backdrop";
import { FinalCtaLowerArc } from "@/components/final-cta/final-cta-lower-arc";
import { FinalCtaUpperArc } from "@/components/final-cta/final-cta-upper-arc";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { PricingFinalCtaContent } from "./pricing-final-cta-content";

const UPPER_VIEWBOX_WIDTH = 1440;
const UPPER_VIEWBOX_HEIGHT = 810;
const NODE_ANCHOR_X = 1063;
const NODE_ANCHOR_Y = 221;

export function PricingFinalCtaSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();

    const upperArc = section.querySelector<SVGPathElement>("[data-final-cta-arc]");
    const arcFrame = section.querySelector<HTMLElement>("[data-final-cta-arc-frame]");
    const nodeMover = section.querySelector<HTMLElement>("[data-final-cta-node-mover]");
    if (!upperArc || !arcFrame || !nodeMover) return;

    const upperLength = upperArc.getTotalLength();
    if (upperLength <= 0) return;

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const loopDuration = isReduced ? (isDesktop ? 10 : 8) : isDesktop ? 7 : 5.6;

    const frameSize = { width: UPPER_VIEWBOX_WIDTH, height: UPPER_VIEWBOX_HEIGHT };
    const travel = { progress: 0 };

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
      setNodeX(((point.x - NODE_ANCHOR_X) / UPPER_VIEWBOX_WIDTH) * frameSize.width);
      setNodeY(((point.y - NODE_ANCHOR_Y) / UPPER_VIEWBOX_HEIGHT) * frameSize.height);
    };

    measureFrame();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measureFrame();
          })
        : null;
    resizeObserver?.observe(arcFrame);

    // Subtle looping node glide along the permanently visible upper frequency arc
    const circleLoop = gsap.to(travel, {
      progress: 1,
      duration: loopDuration,
      ease: "none",
      repeat: -1,
      repeatDelay: 0.4,
      onUpdate: () => placeNodeAt(travel.progress),
      paused: true,
    });

    const visibilityObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              if (entry.isIntersecting) circleLoop.play();
              else circleLoop.pause();
            },
            { threshold: 0.01 },
          )
        : null;
    visibilityObserver?.observe(section);

    return () => {
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      circleLoop.kill();
      gsap.set(nodeMover, { clearProps: "transform" });
    };
  }, []);

  return (
    <section
      id="pricing-final-cta"
      ref={sectionRef}
      aria-labelledby="pricing-final-cta-heading"
      className="relative flex min-h-[560px] w-full flex-col items-center justify-center overflow-hidden bg-transparent px-5 pb-20 pt-24 sm:min-h-[660px] sm:px-8 sm:py-28 lg:min-h-[min(100dvh,780px)] lg:px-14 lg:py-32 xl:px-16"
    >
      <FinalCtaBackdrop />
      <FinalCtaUpperArc />
      <FinalCtaLowerArc />
      <PricingFinalCtaContent />
    </section>
  );
}
