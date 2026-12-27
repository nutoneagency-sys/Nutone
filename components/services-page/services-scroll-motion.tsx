"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

export interface ServicesScrollMotionProps {
  children: ReactNode;
}

/**
 * Lightweight scroll-triggered reveal wrapper matching PricingScrollMotion and
 * FaqScrollMotion. Uses gsap.matchMedia() with once: true and clears inline
 * styles so content stays visible under reduced motion or fast scrolling.
 */
export function ServicesScrollMotion({ children }: ServicesScrollMotionProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        const sections = Array.from(
          root.querySelectorAll<HTMLElement>("[data-services-section]"),
        );

        sections.forEach((section) => {
          const items = Array.from(
            section.querySelectorAll<HTMLElement>("[data-services-reveal]"),
          );
          if (items.length === 0) return;

          const alreadyPast =
            section.getBoundingClientRect().top < window.innerHeight * 0.9;

          if (reduceMotion || alreadyPast) {
            gsap.set(items, { clearProps: "transform,opacity,visibility" });
            return;
          }

          gsap.from(items, {
            y: isDesktop ? 22 : 14,
            autoAlpha: 0,
            duration: isDesktop ? 0.6 : 0.42,
            stagger: isDesktop ? 0.06 : 0.04,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
              refreshPriority: 0,
            },
          });
        });
      },
      root,
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative w-full overflow-x-clip bg-transparent">
      {children}
    </div>
  );
}
