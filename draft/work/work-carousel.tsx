"use client";

import {
  useEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { cn } from "@/lib/cn";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { chunkProjects, type ProjectItem } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/scroll";
import { WorkCard } from "./work-card";

ensureGsapRegistered();

export interface WorkCarouselProps {
  projects: ProjectItem[];
  activePage: number;
  itemsPerPage: number;
  expanded: boolean;
  animateMount: boolean;
  onPageChange: (page: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const SLIDE_DURATION_S = 0.64;
const SLIDE_DURATION_REDUCED_S = 0.42;
const SLIDE_EASE = "power3.out";
const SLIDE_EASE_REDUCED = "power2.out";
const AXIS_LOCK_PX = 6;
const CLICK_SUPPRESS_PX = 8;
const SNAP_DISTANCE_RATIO = 0.16;
const SNAP_VELOCITY_PX_PER_MS = 0.38;
const EDGE_RESISTANCE = 0.28;
const WHEEL_THRESHOLD_PX = 14;
const WHEEL_COOLDOWN_MS = 560;

export function WorkCarousel({
  projects,
  activePage,
  itemsPerPage,
  expanded,
  animateMount,
  onPageChange,
  onPrev,
  onNext,
  onSelectProject,
}: WorkCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideTweenRef = useRef<gsap.core.Tween | null>(null);
  const isDraggingRef = useRef(false);
  const skipNextSlideTweenRef = useRef(false);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);
  const dragCleanupRef = useRef<(() => void) | null>(null);
  const wheelLockTimerRef = useRef<number | null>(null);

  const pages = chunkProjects(projects, itemsPerPage);
  const totalPages = Math.max(1, pages.length);
  const safePage = Math.min(activePage, totalPages - 1);
  const canSlide = totalPages > 1;

  const stateRef = useRef({ safePage, totalPages, onPageChange });
  useEffect(() => {
    stateRef.current = { safePage, totalPages, onPageChange };
  }, [safePage, totalPages, onPageChange]);

  // GSAP filter/expand stagger reveal (separate from scroll parallax so page slides never re-trigger reveal)
  useEffect(() => {
    const scope = containerRef.current;
    if (!scope || !animateMount) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        const cardSelector = expanded
          ? "[data-work-card]"
          : '[data-work-page="active"] [data-work-card]';

        gsap.from(cardSelector, {
          y: 18,
          opacity: 0,
          duration: 0.48,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      },
      scope
    );

    return () => mm.revert();
  }, [animateMount, expanded]);

  // Desktop-only ScrollTrigger media depth parallax scoped to visible cards
  useEffect(() => {
    const scope = containerRef.current;
    if (!scope) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (!isDesktop || reduceMotion) return;

        gsap.set("[data-work-card-media]", { scale: 1.08 });
        const visibleMedia = expanded
          ? "[data-work-card-media]"
          : '[data-work-page="active"] [data-work-card-media]';

        gsap.fromTo(
          visibleMedia,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: scope,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              refreshPriority: 1,
            },
          }
        );
      },
      scope
    );

    return () => mm.revert();
  }, [expanded, safePage]);

  // GSAP page sliding (buttons, keyboard, wheel, resize)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || expanded) return;

    if (skipNextSlideTweenRef.current) {
      skipNextSlideTweenRef.current = false;
      return;
    }
    if (isDraggingRef.current) return;

    const reduceMotion = prefersReducedMotion();
    slideTweenRef.current?.kill();
    slideTweenRef.current = gsap.to(track, {
      xPercent: -safePage * 100,
      x: 0,
      duration: reduceMotion ? SLIDE_DURATION_REDUCED_S : SLIDE_DURATION_S,
      ease: reduceMotion ? SLIDE_EASE_REDUCED : SLIDE_EASE,
      overwrite: "auto",
      onComplete: () => {
        slideTweenRef.current = null;
      },
    });
  }, [safePage, expanded]);

  useEffect(() => {
    return () => {
      slideTweenRef.current?.kill();
      slideTweenRef.current = null;
      dragCleanupRef.current?.();
      if (wheelLockTimerRef.current !== null) {
        window.clearTimeout(wheelLockTimerRef.current);
      }
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
      }
    };
  }, []);

  // Horizontal trackpad / Shift+wheel navigation without hijacking vertical scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container || expanded || !canSlide) return;

    const handleWheel = (event: WheelEvent) => {
      const absX = Math.abs(event.deltaX);
      const absY = Math.abs(event.deltaY);
      if (absX <= absY || absX < WHEEL_THRESHOLD_PX) return;

      event.preventDefault();
      if (wheelLockTimerRef.current !== null) return;

      const {
        safePage: page,
        totalPages: count,
        onPageChange: commit,
      } = stateRef.current;
      const next =
        event.deltaX > 0
          ? Math.min(count - 1, page + 1)
          : Math.max(0, page - 1);

      if (next !== page) {
        commit(next);
        wheelLockTimerRef.current = window.setTimeout(() => {
          wheelLockTimerRef.current = null;
        }, WHEEL_COOLDOWN_MS);
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [expanded, canSlide]);

  if (expanded) {
    return (
      <div
        id="work-carousel-panel"
        ref={containerRef}
        aria-label="All matching projects"
        className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
      >
        {projects.map((project) => (
          <WorkCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    );
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!canSlide) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button, a")) return;

    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const startX = event.clientX;
    const startY = event.clientY;
    const startTime = performance.now();
    const startPage = stateRef.current.safePage;
    let axis: "none" | "x" | "y" = "none";
    let lastDx = 0;

    const cleanup = () => {
      window.removeEventListener("pointermove", handleWindowMove);
      window.removeEventListener("pointerup", handleWindowUp);
      window.removeEventListener("pointercancel", handleWindowUp);
      dragCleanupRef.current = null;
    };

    const handleWindowMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;

      if (axis === "none") {
        if (Math.abs(dx) < AXIS_LOCK_PX && Math.abs(dy) < AXIS_LOCK_PX) {
          return;
        }
        if (Math.abs(dy) >= Math.abs(dx)) {
          axis = "y";
          cleanup();
          return;
        }
        axis = "x";
        isDraggingRef.current = true;
        container.dataset.dragging = "true";
      }

      if (axis !== "x") return;
      if (moveEvent.cancelable) moveEvent.preventDefault();
      lastDx = dx;

      const count = stateRef.current.totalPages;
      const pullingPastStart = startPage === 0 && dx > 0;
      const pullingPastEnd = startPage === count - 1 && dx < 0;
      const dampedDx =
        pullingPastStart || pullingPastEnd ? dx * EDGE_RESISTANCE : dx;

      gsap.set(track, {
        xPercent: -startPage * 100,
        x: dampedDx,
        overwrite: "auto",
      });
    };

    const handleWindowUp = () => {
      cleanup();
      if (axis !== "x") return;

      isDraggingRef.current = false;
      container.dataset.dragging = "false";

      const width = Math.max(1, container.clientWidth);
      const elapsed = Math.max(1, performance.now() - startTime);
      const velocity = lastDx / elapsed;
      const count = stateRef.current.totalPages;

      let targetPage = startPage;
      if (
        (lastDx <= -width * SNAP_DISTANCE_RATIO ||
          velocity <= -SNAP_VELOCITY_PX_PER_MS) &&
        startPage < count - 1
      ) {
        targetPage = startPage + 1;
      } else if (
        (lastDx >= width * SNAP_DISTANCE_RATIO ||
          velocity >= SNAP_VELOCITY_PX_PER_MS) &&
        startPage > 0
      ) {
        targetPage = startPage - 1;
      }

      if (Math.abs(lastDx) > CLICK_SUPPRESS_PX) {
        suppressClickRef.current = true;
        if (suppressTimerRef.current !== null) {
          window.clearTimeout(suppressTimerRef.current);
        }
        suppressTimerRef.current = window.setTimeout(() => {
          suppressClickRef.current = false;
          suppressTimerRef.current = null;
        }, 0);
      }

      const reduceMotion = prefersReducedMotion();
      slideTweenRef.current?.kill();
      slideTweenRef.current = gsap.to(track, {
        xPercent: -targetPage * 100,
        x: 0,
        duration: reduceMotion ? SLIDE_DURATION_REDUCED_S : 0.58,
        ease: reduceMotion ? SLIDE_EASE_REDUCED : SLIDE_EASE,
        overwrite: "auto",
        onComplete: () => {
          slideTweenRef.current = null;
        },
      });

      if (targetPage !== startPage) {
        skipNextSlideTweenRef.current = true;
        stateRef.current.onPageChange(targetPage);
      }
    };

    dragCleanupRef.current?.();
    dragCleanupRef.current = cleanup;
    window.addEventListener("pointermove", handleWindowMove, { passive: false });
    window.addEventListener("pointerup", handleWindowUp);
    window.addEventListener("pointercancel", handleWindowUp);
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = null;
    }
    event.preventDefault();
    event.stopPropagation();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onNext();
    }
  };

  return (
    <div
      id="work-carousel-panel"
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected project concepts"
      tabIndex={0}
      data-dragging="false"
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
      onDragStart={(event) => event.preventDefault()}
      className={cn(
        "nt-focus-ring -mx-2 -mb-2 mt-4 overflow-hidden rounded-[24px] py-6 sm:mt-6 touch-pan-y select-none overscroll-x-contain",
        canSlide && "cursor-grab data-[dragging=true]:cursor-grabbing"
      )}
    >
      <div ref={trackRef} className="flex w-full will-change-transform">
        {pages.map((pageProjects, pageIndex) => {
          const isActivePage = pageIndex === safePage;
          return (
            <div
              key={pageProjects.map((item) => item.id).join("-")}
              data-work-page={isActivePage ? "active" : "inactive"}
              aria-hidden={!isActivePage}
              inert={!isActivePage}
              className="grid w-full shrink-0 grid-cols-1 gap-5 px-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            >
              {pageProjects.map((project) => (
                <WorkCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
