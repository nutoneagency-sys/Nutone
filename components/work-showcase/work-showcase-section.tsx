"use client";

import {
  startTransition,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  ensureGsapRegistered,
  getScrollSmoother,
  gsap,
  scheduleScrollTriggerRefresh,
  type ScrollTrigger,
} from "@/lib/gsap";
import { PROJECTS } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/scroll";
import { WorkShowcaseCopy } from "./work-showcase-copy";
import { WorkShowcaseFooter } from "./work-showcase-footer";
import { WorkShowcaseGlassOrbs } from "./work-showcase-glass-orbs";
import { WorkShowcaseNavButtons } from "./work-showcase-nav-buttons";
import {
  WorkShowcaseStage,
  type WorkShowcaseStageHandle,
} from "./work-showcase-stage";

ensureGsapRegistered();

// Direct linear 1:1 scroll-to-card mapping (no dead hold plateaus or smootherstep velocity spikes)
const STEP_PX = 620;
const SCRUB_SMOOTHING_S = 0.1;
const SCROLL_TWEEN_DURATION_S = 0.56;
const SCROLL_TWEEN_DURATION_REDUCED_S = 0.28;

function getTotalScrollSpanPx(total: number): number {
  if (total <= 1) return 0;
  return (total - 1) * STEP_PX;
}

function progressToDeckPosition(progress: number, total: number): number {
  if (total <= 1) return 0;
  const clamped = Math.max(0, Math.min(1, progress));
  return clamped * (total - 1);
}

function indexToScrollProgress(index: number, total: number): number {
  if (total <= 1) return 0;
  const clamped = Math.max(0, Math.min(total - 1, index));
  return clamped / (total - 1);
}

export function WorkShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinnedMode, setIsPinnedMode] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<WorkShowcaseStageHandle | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null);
  const hasEnteredRef = useRef(false);

  const totalCount = PROJECTS.length;
  const desktopScrollSpanPx = getTotalScrollSpanPx(totalCount);

  const stopScrollTween = useCallback(() => {
    scrollTweenRef.current?.kill();
    scrollTweenRef.current = null;
  }, []);

  // One-time entrance choreography
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        const targets = [
          "[data-showcase-eyebrow]",
          "[data-showcase-eyebrow-line]",
          "[data-showcase-heading]",
          "[data-showcase-description]",
          "[data-showcase-controls]",
          "[data-showcase-stage]",
          "[data-showcase-footer]",
        ];

        const alreadyPastThreshold =
          section.getBoundingClientRect().top < window.innerHeight * 0.88;

        if (reduceMotion || hasEnteredRef.current || alreadyPastThreshold) {
          hasEnteredRef.current = true;
          gsap.set(targets, { clearProps: "transform,opacity,visibility" });
          return;
        }

        const entranceTl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
            refreshPriority: 1,
            onEnter: () => {
              hasEnteredRef.current = true;
              if (
                section.getBoundingClientRect().top <
                -window.innerHeight * 0.15
              ) {
                entranceTl.progress(1);
              }
            },
          },
          onComplete: () => {
            hasEnteredRef.current = true;
            gsap.set(targets, { clearProps: "transform,opacity,visibility" });
          },
        });

        entranceTl
          .from("[data-showcase-eyebrow-line]", {
            scaleX: 0,
            duration: 0.45,
          })
          .from(
            "[data-showcase-eyebrow]",
            {
              y: 12,
              autoAlpha: 0,
              duration: 0.45,
            },
            "<0.06"
          )
          .from(
            "[data-showcase-heading]",
            {
              y: isDesktop ? 28 : 18,
              autoAlpha: 0,
              duration: 0.66,
            },
            "<0.08"
          )
          .from(
            "[data-showcase-description]",
            {
              y: isDesktop ? 18 : 12,
              autoAlpha: 0,
              duration: 0.52,
            },
            "<0.1"
          )
          .from(
            "[data-showcase-controls]",
            {
              y: isDesktop ? 16 : 12,
              autoAlpha: 0,
              duration: 0.48,
            },
            "<0.1"
          )
          .from(
            "[data-showcase-stage]",
            {
              x: isDesktop ? 48 : 0,
              y: isDesktop ? 16 : 24,
              autoAlpha: 0,
              duration: 0.72,
            },
            "<0.06"
          )
          .from(
            "[data-showcase-footer]",
            {
              y: 14,
              autoAlpha: 0,
              duration: 0.46,
            },
            "<0.16"
          );
      },
      section
    );

    return () => mm.revert();
  }, []);

  // Desktop scroll track: ScrollTrigger pins the viewport panel (compatible with ScrollSmoother)
  // and scrubs all cards through the exact same 3D interpolation
  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) {
      scrollTriggerRef.current = null;
      stopScrollTween();
      setIsPinnedMode(false);
      return;
    }

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (!isDesktop) {
          scrollTriggerRef.current = null;
          setIsPinnedMode(false);
          return;
        }

        setIsPinnedMode(true);

        const scrubObj = { progress: 0 };
        let lastActiveIdx = -1;
        const applyProgress = (rawProgress: number) => {
          const deckPos = progressToDeckPosition(rawProgress, totalCount);
          stageRef.current?.setScrollPosition(deckPos);
          const nextIdx = Math.max(
            0,
            Math.min(totalCount - 1, Math.round(deckPos))
          );
          if (nextIdx !== lastActiveIdx) {
            lastActiveIdx = nextIdx;
            startTransition(() => {
              setActiveIndex((cur) => (cur === nextIdx ? cur : nextIdx));
            });
          }
        };

        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            pin: panel,
            pinSpacing: false,
            scrub: reduceMotion ? true : SCRUB_SMOOTHING_S,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        // Drive deck transforms from the timeline's smoothed scrub progress (not raw ScrollTrigger.progress)
        scrubTl.to(scrubObj, {
          progress: 1,
          ease: "none",
          duration: 1,
          onUpdate: () => {
            applyProgress(scrubObj.progress);
          },
        });
        scrollTriggerRef.current = scrubTl.scrollTrigger ?? null;

        // Sync initial deck pose immediately after ScrollTrigger calculates bounds
        if (scrollTriggerRef.current) {
          const initPos = progressToDeckPosition(
            scrollTriggerRef.current.progress,
            totalCount
          );
          stageRef.current?.setScrollPosition(initPos);
          setActiveIndex(
            Math.max(0, Math.min(totalCount - 1, Math.round(initPos)))
          );
        }

        // Cancel programmatic arrow scroll if the user takes over scrolling
        window.addEventListener("wheel", stopScrollTween, { passive: true });
        window.addEventListener("touchstart", stopScrollTween, {
          passive: true,
        });
        window.addEventListener("pointerdown", stopScrollTween, {
          passive: true,
        });

        return () => {
          window.removeEventListener("wheel", stopScrollTween);
          window.removeEventListener("touchstart", stopScrollTween);
          window.removeEventListener("pointerdown", stopScrollTween);
          stopScrollTween();
          scrollTriggerRef.current = null;
        };
      },
      track
    );

    scheduleScrollTriggerRefresh(80);

    return () => {
      mm.revert();
      scrollTriggerRef.current = null;
    };
  }, [totalCount, stopScrollTween]);

  const navigateToIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalCount - 1, index));
      const st = scrollTriggerRef.current;

      if (st) {
        const targetProgress = indexToScrollProgress(clamped, totalCount);
        const targetY = st.start + (st.end - st.start) * targetProgress;
        const reduceMotion = prefersReducedMotion();
        const smoother = getScrollSmoother();
        const proxy = { y: smoother ? smoother.scrollTop() : window.scrollY };

        stopScrollTween();
        scrollTweenRef.current = gsap.to(proxy, {
          y: targetY,
          duration: reduceMotion
            ? SCROLL_TWEEN_DURATION_REDUCED_S
            : SCROLL_TWEEN_DURATION_S,
          ease: reduceMotion ? "power2.out" : "power3.out",
          onUpdate: () => {
            if (smoother) {
              smoother.scrollTop(proxy.y);
            } else {
              window.scrollTo({ top: proxy.y, behavior: "instant" });
            }
            st.update();
            // GSAP returns 0 (not null/undefined) when scrub is true (reduced-motion mode).
            const updateScrubTween = st.getTween();
            if (updateScrubTween) updateScrubTween.progress(1, false);
          },
          onComplete: () => {
            if (smoother) {
              smoother.scrollTop(targetY);
            } else {
              window.scrollTo({ top: targetY, behavior: "instant" });
            }
            st.update();
            const completeScrubTween = st.getTween();
            if (completeScrubTween) completeScrubTween.progress(1, false);
            scrollTweenRef.current = null;
          },
        });
        return;
      }

      setActiveIndex(clamped);
    },
    [totalCount, stopScrollTween]
  );

  const handlePrev = useCallback(() => {
    navigateToIndex(activeIndex - 1);
  }, [activeIndex, navigateToIndex]);

  const handleNext = useCallback(() => {
    navigateToIndex(activeIndex + 1);
  }, [activeIndex, navigateToIndex]);

  return (
    <section
      id="work-showcase"
      ref={sectionRef}
      aria-labelledby="work-showcase-heading"
      className="relative w-full bg-transparent"
    >
      <div
        ref={trackRef}
        className="relative w-full lg:h-[calc(100dvh+var(--showcase-scroll-span))]"
        style={
          {
            "--showcase-scroll-span": `${desktopScrollSpanPx}px`,
          } as CSSProperties
        }
      >
        <div
          ref={panelRef}
          className="relative flex w-full flex-col justify-center pb-20 pt-20 sm:pb-24 sm:pt-24 lg:h-dvh lg:py-10 xl:py-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden [contain:strict]"
          >
            <WorkShowcaseGlassOrbs />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(340px,420px)_1fr] lg:gap-14 xl:gap-18">
              <WorkShowcaseCopy
                canGoPrev={activeIndex > 0}
                canGoNext={activeIndex < totalCount - 1}
                onPrev={handlePrev}
                onNext={handleNext}
              />

              <div data-showcase-stage="" className="min-w-0">
                <WorkShowcaseStage
                  ref={stageRef}
                  projects={PROJECTS}
                  activeIndex={activeIndex}
                  isPinnedMode={isPinnedMode}
                  onIndexChange={navigateToIndex}
                  onPrev={handlePrev}
                  onNext={handleNext}
                />
              </div>
            </div>

            <div
              data-showcase-controls=""
              className="mt-6 flex items-center justify-center lg:hidden"
            >
              <WorkShowcaseNavButtons
                canGoPrev={activeIndex > 0}
                canGoNext={activeIndex < totalCount - 1}
                onPrev={handlePrev}
                onNext={handleNext}
              />
            </div>

            <WorkShowcaseFooter
              currentIndex={activeIndex}
              totalCount={totalCount}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
