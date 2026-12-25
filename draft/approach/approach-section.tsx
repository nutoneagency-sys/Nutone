"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { APPROACH_STAGES } from "@/lib/approach";
import {
  ensureGsapRegistered,
  gsap,
  scheduleScrollTriggerRefresh,
  type ScrollTrigger,
} from "@/lib/gsap";
import { scrollToY } from "@/lib/scroll";
import { ApproachGlassOrbs } from "./approach-glass-orbs";
import { ApproachHeader } from "./approach-header";
import { ApproachStageCard } from "./approach-stage-card";
import { ApproachTimeline } from "./approach-timeline";

ensureGsapRegistered();

// Desktop sticky scroll track length (added to 100dvh viewport height)
const DESKTOP_SCROLL_SPAN_PX = 3600;
const DESKTOP_TRAVEL_PORTION = 0.86;
const MOBILE_TRAVEL_PORTION = 1;

function progressToStepIndex(
  progress: number,
  total: number,
  travelPortion: number
): number {
  if (total <= 1) return 0;
  const travel = Math.min(1, Math.max(0, progress) / travelPortion);
  return Math.min(total - 1, Math.floor(travel * (total - 1) + 0.08));
}

function stepToScrollProgress(
  stepIndex: number,
  total: number,
  travelPortion: number
): number {
  if (total <= 1 || stepIndex <= 0) return 0;
  if (stepIndex >= total - 1) {
    return travelPortion < 1
      ? Math.min(0.92, travelPortion + 0.05)
      : 1;
  }
  return (stepIndex / (total - 1)) * travelPortion + 0.015;
}

export function ApproachSection() {
  const [activeStep, setActiveStep] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const travelPortionRef = useRef(DESKTOP_TRAVEL_PORTION);
  const hasEnteredRef = useRef(false);
  const hasMountedRef = useRef(false);
  const prevStepRef = useRef(0);

  // Scroll-driven vertical progress rail & stage tracking (CSS sticky on desktop, natural scroll on mobile)
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    ensureGsapRegistered();
    const total = APPROACH_STAGES.length;
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1023px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        const travelPortion = isDesktop
          ? DESKTOP_TRAVEL_PORTION
          : MOBILE_TRAVEL_PORTION;
        travelPortionRef.current = travelPortion;

        // 1. Subtle one-time entrance reveal (never re-hides after entry or under reduced motion)
        const entranceTargets = [
          "[data-approach-header]",
          "[data-approach-step]",
          "[data-approach-stage]",
        ];
        const alreadyPastThreshold =
          section.getBoundingClientRect().top < window.innerHeight * 0.88;

        if (reduceMotion || hasEnteredRef.current || alreadyPastThreshold) {
          hasEnteredRef.current = true;
          gsap.set(entranceTargets, {
            clearProps: "transform,opacity,visibility",
          });
        } else {
          const entranceTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
              refreshPriority: 0,
              onEnter: () => {
                hasEnteredRef.current = true;
                if (section.getBoundingClientRect().top < -120) {
                  entranceTl.progress(1);
                }
              },
            },
            onComplete: () => {
              hasEnteredRef.current = true;
              gsap.set(entranceTargets, {
                clearProps: "transform,opacity,visibility",
              });
            },
          });

          entranceTl
            .from("[data-approach-header]", {
              y: isDesktop ? 24 : 14,
              autoAlpha: 0,
              duration: isDesktop ? 0.64 : 0.42,
            })
            .from(
              "[data-approach-step]",
              {
                y: isDesktop ? 18 : 10,
                autoAlpha: 0,
                duration: isDesktop ? 0.48 : 0.36,
                stagger: isDesktop ? 0.065 : 0.045,
              },
              "<0.1"
            );

          if (isDesktop) {
            entranceTl.from(
              "[data-approach-stage]",
              {
                y: 26,
                scale: 0.985,
                autoAlpha: 0,
                duration: 0.66,
              },
              "<0.08"
            );
          }
        }

        // 2. ScrollTrigger progress rail scrub (NO pin: true — desktop uses compositor-thread CSS sticky)
        const railFill = section.querySelector<HTMLElement>(
          "[data-approach-rail-fill]"
        );
        const timelineEl = section.querySelector<HTMLElement>(
          "[data-approach-timeline]"
        );

        const triggerTarget = isDesktop ? track : (timelineEl ?? track);

        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerTarget,
            start: isDesktop ? "top top" : "clamp(top 78%)",
            end: isDesktop ? "bottom bottom" : "clamp(bottom 82%)",
            scrub: reduceMotion ? true : isDesktop ? 0.35 : 0.25,
            invalidateOnRefresh: true,
            refreshPriority: 0,
            onUpdate: (self) => {
              const nextStep = progressToStepIndex(
                self.progress,
                total,
                travelPortion
              );
              setActiveStep((cur) => (cur === nextStep ? cur : nextStep));
            },
          },
        });

        scrollTriggerRef.current = scrubTl.scrollTrigger ?? null;

        if (railFill) {
          scrubTl.fromTo(
            railFill,
            { scaleY: 0 },
            { scaleY: 1, ease: "none", duration: travelPortion },
            0
          );
          if (travelPortion < 1) {
            scrubTl.to({}, { duration: 1 - travelPortion });
          }
        }

        return () => {
          scrollTriggerRef.current = null;
        };
      },
      section
    );

    // Single coalesced ResizeObserver keeping ScrollTrigger synced when sections above change height
    const observedRoot = section.parentElement ?? document.body;
    let lastHeight = observedRoot.getBoundingClientRect().height;
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            const nextHeight = observedRoot.getBoundingClientRect().height;
            if (Math.abs(nextHeight - lastHeight) < 1) return;
            lastHeight = nextHeight;
            scheduleScrollTriggerRefresh(150);
          })
        : null;
    resizeObserver?.observe(observedRoot);

    scheduleScrollTriggerRefresh(120);

    return () => {
      resizeObserver?.disconnect();
      mm.revert();
      scrollTriggerRef.current = null;
    };
  }, []);

  // Desktop-only right card layer transitions, idle float, and active node micro-motion
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();
    const direction = activeStep >= prevStepRef.current ? 1 : -1;
    const isFirstRender = !hasMountedRef.current;
    hasMountedRef.current = true;
    prevStepRef.current = activeStep;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (!isDesktop) return;

        if (!isFirstRender) {
          if (!reduceMotion) {
            const activeNode = section.querySelector<HTMLElement>(
              `[data-approach-node="${activeStep}"]`
            );
            if (activeNode) {
              gsap.fromTo(
                activeNode,
                { scale: 0.86 },
                {
                  scale: 1,
                  duration: 0.38,
                  ease: "back.out(2)",
                  overwrite: "auto",
                  clearProps: "transform",
                }
              );
            }
          }

          const cardLayers = section.querySelectorAll("[data-approach-layer]");
          const cardCopy = section.querySelector(
            "[data-approach-card-content]"
          );

          if (cardLayers.length > 0) {
            gsap.fromTo(
              cardLayers,
              {
                y: reduceMotion ? 0 : direction * 18,
                scale: reduceMotion ? 1 : 0.96,
                opacity: reduceMotion ? 0.45 : 0.08,
              },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: reduceMotion ? 0.18 : 0.46,
                stagger: reduceMotion ? 0 : 0.045,
                ease: reduceMotion ? "power2.out" : "power3.out",
                overwrite: "auto",
                clearProps: "transform,opacity",
              }
            );
          }

          if (cardCopy) {
            gsap.fromTo(
              cardCopy,
              {
                y: reduceMotion ? 0 : direction * 12,
                opacity: reduceMotion ? 0.45 : 0.18,
              },
              {
                y: 0,
                opacity: 1,
                duration: reduceMotion ? 0.18 : 0.38,
                ease: reduceMotion ? "power2.out" : "power3.out",
                overwrite: "auto",
                clearProps: "transform,opacity",
              }
            );
          }
        }

        // Gentle idle bob on dedicated inner element (decoupled from data-approach-layer)
        if (!reduceMotion) {
          gsap.to("[data-approach-float]", {
            y: -6,
            duration: 2.6,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }
      },
      section
    );

    return () => mm.revert();
  }, [activeStep]);

  const handleSelectStep = useCallback((index: number) => {
    const total = APPROACH_STAGES.length;
    const clamped = Math.max(0, Math.min(total - 1, index));
    const st = scrollTriggerRef.current;

    if (st) {
      const targetProgress = stepToScrollProgress(
        clamped,
        total,
        travelPortionRef.current
      );
      const targetY = st.start + (st.end - st.start) * targetProgress;
      scrollToY(targetY);
      return;
    }

    setActiveStep(clamped);
  }, []);

  const currentStage = APPROACH_STAGES[activeStep] ?? APPROACH_STAGES[0];
  const totalSteps = APPROACH_STAGES.length;

  return (
    <section
      id="approach"
      ref={sectionRef}
      aria-labelledby="approach-heading"
      className="relative w-full bg-transparent"
    >
      {/* Seamless background orbs spanning header and sticky showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <ApproachGlassOrbs />
      </div>

      {/* Header scrolls naturally above the sticky grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-16 sm:px-8 sm:pt-20 lg:px-8 lg:pt-24 xl:px-10">
        <div data-approach-header="">
          <ApproachHeader />
        </div>
      </div>

      {/* Sticky track starts right at the timeline + card grid */}
      <div
        ref={trackRef}
        className="relative w-full lg:h-[calc(100dvh+var(--approach-scroll-span))]"
        style={
          {
            "--approach-scroll-span": `${DESKTOP_SCROLL_SPAN_PX}px`,
          } as CSSProperties
        }
      >
        <div className="relative flex w-full flex-col justify-center pb-36 pt-8 sm:pb-40 sm:pt-10 lg:sticky lg:top-0 lg:h-dvh lg:py-8 xl:py-10">
          <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch px-5 sm:px-8 lg:h-[min(88dvh,860px)] lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-8 xl:gap-14 xl:px-10">
            <ApproachTimeline
              stages={APPROACH_STAGES}
              activeStep={activeStep}
              reachedStep={activeStep}
              onSelectStep={handleSelectStep}
            />

            <div className="hidden lg:flex lg:h-full">
              <ApproachStageCard
                stage={currentStage}
                currentStep={activeStep}
                totalSteps={totalSteps}
                canGoPrev={activeStep > 0}
                canGoNext={activeStep < totalSteps - 1}
                onPrev={() => handleSelectStep(activeStep - 1)}
                onNext={() => handleSelectStep(activeStep + 1)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
