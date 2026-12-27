"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { FaqQuestionItem } from "@/lib/faq";
import { gsap, scheduleScrollTriggerRefresh } from "@/lib/gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface FaqAccordionItemProps {
  item: FaqQuestionItem;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

/**
 * Clean transparent hairline-ruled FAQ row driven by an interruptible GSAP
 * height/opacity/y animation (asymmetric open vs close) so expanding and
 * collapsing stays silky smooth with zero snap, background flash, or SVG drift.
 */
export function FaqAccordionItem({
  item,
  isOpen,
  onToggle,
}: FaqAccordionItemProps) {
  const triggerId = `faq-trigger-${item.id}`;
  const panelId = `faq-panel-${item.id}`;

  const panelRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  // Capture initial SSR open state once so React never clobbers GSAP's inline
  // height/opacity values mid-toggle before useLayoutEffect reads them.
  const [initialOpen] = useState(isOpen);

  useIsomorphicLayoutEffect(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content) return;

    // Set exact initial geometry on mount without flashing or animating SSR state.
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (isOpen) {
        gsap.set(panel, { height: "auto", opacity: 1 });
        gsap.set(content, { y: 0, opacity: 1 });
      } else {
        gsap.set(panel, { height: 0, opacity: 0 });
        gsap.set(content, { y: -8, opacity: 0 });
      }
      return;
    }

    timelineRef.current?.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        if (isOpen) {
          gsap.set(panel, { height: "auto", clearProps: "willChange" });
          gsap.set(content, { clearProps: "willChange" });
        } else {
          gsap.set(panel, { clearProps: "willChange" });
          gsap.set(content, { clearProps: "willChange" });
        }
        timelineRef.current = null;
        scheduleScrollTriggerRefresh(60);
      },
    });
    timelineRef.current = tl;

    gsap.set(panel, { willChange: "height, opacity" });
    gsap.set(content, { willChange: "transform, opacity" });

    if (isOpen) {
      const targetHeight = content.offsetHeight;
      const currentHeight = panel.getBoundingClientRect().height;
      const currentOpacity = Math.min(
        1,
        Math.max(0, Number(gsap.getProperty(panel, "opacity")) || 0),
      );

      tl.fromTo(
        panel,
        { height: currentHeight, opacity: currentOpacity },
        {
          height: targetHeight,
          opacity: 1,
          duration: 0.34,
          ease: "power3.out",
        },
        0,
      ).to(
        content,
        {
          y: 0,
          opacity: 1,
          duration: 0.28,
          ease: "power3.out",
        },
        0.04,
      );
    } else {
      const currentHeight = panel.getBoundingClientRect().height;
      const currentOpacity = Math.min(
        1,
        Math.max(0, Number(gsap.getProperty(panel, "opacity")) || 0),
      );

      tl.to(
        content,
        {
          y: -6,
          opacity: 0,
          duration: 0.16,
          ease: "power2.out",
        },
        0,
      ).fromTo(
        panel,
        { height: currentHeight, opacity: currentOpacity },
        {
          height: 0,
          opacity: 0,
          duration: 0.26,
          ease: "power2.inOut",
        },
        0.02,
      );
    }

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  return (
    <div className="border-b border-navy/10">
      <h3 className="m-0">
        <button
          id={triggerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(item.id)}
          className="nt-focus-ring group flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left sm:gap-8 sm:py-6"
        >
          <span
            className={cn(
              "font-display text-[16.5px] font-semibold leading-[1.4] tracking-[-0.016em] transition-colors duration-[220ms] ease-[cubic-bezier(0.32,0.72,0,1)] sm:text-[19.5px]",
              isOpen
                ? "text-signal-blue"
                : "text-[#17191C] group-hover:text-signal-blue",
            )}
          >
            {item.question}
          </span>

          {/* Minimal bare hairline + morphing smoothly into − when expanded */}
          <span
            aria-hidden="true"
            className={cn(
              "relative inline-flex h-6 w-6 shrink-0 items-center justify-center transition-colors duration-[220ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
              isOpen
                ? "text-signal-blue"
                : "text-[#17191C]/72 group-hover:text-signal-blue",
            )}
          >
            <span className="absolute h-[1.5px] w-3.5 rounded-full bg-current sm:w-4" />
            <span
              className={cn(
                "absolute h-3.5 w-[1.5px] rounded-full bg-current transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.32,0.72,0,1)] sm:h-4",
                isOpen ? "scale-y-0 opacity-0" : "scale-y-100 opacity-100",
              )}
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        ref={panelRef}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={cn("overflow-hidden", !isOpen && "pointer-events-none")}
        style={initialOpen ? undefined : { height: 0, opacity: 0 }}
      >
        <div
          ref={contentRef}
          className="pb-6 pr-6 sm:pb-7 sm:pr-14"
        >
          <p className="max-w-[66ch] whitespace-pre-line text-[15px] font-normal leading-[1.72] text-ink-secondary sm:text-[16px]">
            {item.answer}
          </p>

          {item.relatedLink && (
            <Link
              href={item.relatedLink.href}
              tabIndex={isOpen ? undefined : -1}
              className="nt-focus-ring mt-3.5 inline-flex items-center gap-1 rounded-[var(--radius-xs)] text-[14px] font-semibold text-signal-blue underline decoration-signal-blue/35 underline-offset-4 transition-colors duration-[180ms] ease-[var(--ease-frequency)] hover:decoration-signal-blue"
            >
              <span>{item.relatedLink.label}</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
