"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

export interface FaqScrollMotionProps {
  children: ReactNode;
}

/**
 * Lightweight scroll-triggered stagger reveal matching PricingScrollMotion.
 * Uses gsap.matchMedia() with once: true and immediately clears inline styles
 * so nothing stays hidden under reduced motion or fast scrolling.
 */
export function FaqScrollMotion({ children }: FaqScrollMotionProps) {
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
          root.querySelectorAll<HTMLElement>("[data-faq-section]"),
        );

        sections.forEach((section) => {
          const items = Array.from(
            section.querySelectorAll<HTMLElement>("[data-faq-reveal]"),
          );
          if (items.length === 0) return;

          const alreadyPast =
            section.getBoundingClientRect().top < window.innerHeight * 0.92;

          if (reduceMotion || alreadyPast) {
            gsap.set(items, { clearProps: "transform,opacity,visibility" });
            return;
          }

          gsap.from(items, {
            y: isDesktop ? 22 : 14,
            autoAlpha: 0,
            duration: isDesktop ? 0.62 : 0.42,
            stagger: isDesktop ? 0.065 : 0.045,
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
