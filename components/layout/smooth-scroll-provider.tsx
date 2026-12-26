"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import {
  ensureGsapRegistered,
  ScrollSmoother,
  syncSmoothScrollLock,
} from "@/lib/gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Matching ApproachProcessJourney, WorkShowcaseSection, and FinalCtaSection:
// soften smoothing under prefers-reduced-motion rather than disabling the
// requested smooth-scroll behavior entirely.
const SMOOTH_DEFAULT_S = 1.35;
const SMOOTH_REDUCED_S = 1.25;

export interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const isDisabledRoute = pathname?.startsWith("/design-system") ?? false;

  useIsomorphicLayoutEffect(() => {
    if (isDisabledRoute) return;

    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    ensureGsapRegistered();

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const getSmoothDuration = () =>
      reducedMotionQuery.matches ? SMOOTH_REDUCED_S : SMOOTH_DEFAULT_S;

    const smoother = ScrollSmoother.create({
      wrapper,
      content,
      speed: 0.8,
      smooth: getSmoothDuration(),
      smoothTouch: false,
      normalizeScroll: false,
      effects: false,
      ignoreMobileResize: true,
      autoResize: true,
    });
    syncSmoothScrollLock();

    const hashId = window.location.hash.replace(/^#/, "");
    let hashRafId: number | null = null;
    if (hashId) {
      hashRafId = window.requestAnimationFrame(() => {
        const target = document.getElementById(hashId);
        if (target) {
          smoother.scrollTo(target, false, "top top");
        }
      });
    }

    const handleMotionChange = () => {
      smoother.smooth(getSmoothDuration());
    };

    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (hashRafId !== null) window.cancelAnimationFrame(hashRafId);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      smoother.kill();
    };
  }, [isDisabledRoute]);

  if (isDisabledRoute) {
    return <>{children}</>;
  }

  return (
    <div id="smooth-wrapper" ref={wrapperRef} className="relative z-10 flex-1">
      <div
        id="smooth-content"
        ref={contentRef}
        className="nt-scroll-canvas relative flex min-h-dvh flex-col"
      >
        {children}
      </div>
    </div>
  );
}
