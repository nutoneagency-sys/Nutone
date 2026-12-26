"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { PRICING_HERO, PRICING_QUICK_JUMPS } from "@/lib/pricing";
import { PricingAnchorLink } from "../pricing-anchor-link";

/**
 * Translucent frequency calibration ribbon floating directly over the live silk
 * hero wave — replaces the boxy chart card while keeping subtle pricing motion.
 */
export function PricingHeroFrequencyVisual() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    ensureGsapRegistered();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const nodes = root.querySelectorAll<HTMLElement>("[data-hero-calib-node]");
      const pulse = root.querySelector<HTMLElement>("[data-hero-calib-pulse]");

      if (nodes.length > 0) {
        gsap.from(nodes, {
          y: 12,
          autoAlpha: 0,
          duration: 0.65,
          delay: 0.12,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        });
      }

      if (pulse) {
        gsap.fromTo(
          pulse,
          { xPercent: -10, opacity: 0 },
          {
            xPercent: 110,
            opacity: 1,
            duration: 4.8,
            repeat: -1,
            ease: "sine.inOut",
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative z-20 mx-auto mt-auto w-full max-w-[1280px] pt-10 sm:pt-14"
    >
      {/* Translucent glass calibration strip — airy, borderless edges */}
      <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-white/88 bg-white/64 px-5 py-4 shadow-[0_14px_40px_-18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.96)] backdrop-blur-[var(--blur-glass-md)] sm:px-8 sm:py-5">
        {/* Hairline frequency track gliding horizontally beneath the markers */}
        <div
          aria-hidden="true"
          className="relative mb-4 hidden h-px w-full overflow-hidden bg-gradient-to-r from-transparent via-signal-blue/35 to-transparent md:block"
        >
          <span
            data-hero-calib-pulse=""
            className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-signal-blue to-transparent"
          />
        </div>

        {/* 5 floating starting-point nodes across desktop */}
        <div className="hidden grid-cols-5 divide-x divide-navy/10 md:grid">
          {PRICING_HERO.waveNodes.map((node) => (
            <div
              key={node.id}
              data-hero-calib-node=""
              className="flex flex-col items-center px-3 text-center"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.11em] text-ink-muted">
                {node.label}
              </span>
              <span className="mt-1 font-display text-[20px] font-semibold tracking-[-0.025em] text-navy tabular-nums lg:text-[22px]">
                {node.price}
              </span>
            </div>
          ))}
        </div>

        {/* Clean single-column compact strip on mobile/small tablet */}
        <div className="flex flex-col divide-y divide-navy/8 md:hidden">
          {PRICING_HERO.waveNodes.map((node) => (
            <div
              key={node.id}
              data-hero-calib-node=""
              className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <span className="flex items-center gap-2.5 text-[13px] font-medium text-ink-secondary">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal-blue"
                />
                <span>{node.label}</span>
              </span>
              <span className="font-display text-[15px] font-semibold whitespace-nowrap text-navy tabular-nums">
                {node.price}
              </span>
            </div>
          ))}
        </div>

        {/* Editorial hairline quick-jump row */}
        <nav
          aria-label="Pricing sections"
          className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-navy/10 pt-3.5 sm:gap-x-7"
        >
          {PRICING_QUICK_JUMPS.map((item) => (
            <PricingAnchorLink
              key={item.id}
              targetId={item.target}
              className="nt-focus-ring rounded-[var(--radius-xs)] text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-secondary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:text-signal-blue sm:text-[12.5px]"
            >
              {item.label}
            </PricingAnchorLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
