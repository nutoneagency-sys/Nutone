"use client";

import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type Ref,
} from "react";
import { cn } from "@/lib/cn";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import type { ProjectItem } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/scroll";
import { WorkShowcaseCard } from "./work-showcase-card";

ensureGsapRegistered();

export interface WorkShowcaseStageHandle {
  setScrollPosition: (position: number) => void;
}

export interface WorkShowcaseStageProps {
  ref?: Ref<WorkShowcaseStageHandle>;
  projects: ProjectItem[];
  activeIndex: number;
  isPinnedMode?: boolean;
  onIndexChange: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

interface CardPose {
  x: number;
  y: number;
  rotateY: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

interface SlotRenderCache {
  transform: string;
  opacity: string;
  visibility: string;
  zIndex: string;
  willChange: string;
  hidden: boolean;
}

const SLIDE_DURATION_S = 0.62;
const SLIDE_DURATION_REDUCED_S = 0.28;
const SLIDE_EASE = "power3.out";
const SLIDE_EASE_REDUCED = "power2.out";
const AXIS_LOCK_PX = 6;
const CLICK_SUPPRESS_PX = 8;
const SNAP_DISTANCE_RATIO = 0.16;
const SNAP_VELOCITY_PX_PER_MS = 0.36;
const EDGE_RESISTANCE = 0.3;
const WHEEL_THRESHOLD_PX = 14;
const WHEEL_COOLDOWN_MS = 560;

// Reusable scratch objects to keep per-frame deck interpolation allocation-free.
const FROM_POSE: CardPose = {
  x: 0,
  y: 0,
  rotateY: 0,
  scale: 1,
  opacity: 1,
  zIndex: 30,
};
const TO_POSE: CardPose = {
  x: 0,
  y: 0,
  rotateY: 0,
  scale: 1,
  opacity: 1,
  zIndex: 30,
};

// Every pose shares transform-origin: left center (origin-left) so cards never jump
// horizontally across the transition midpoint; negative offsets are algebraically
// equivalent to the original right-center resting positions.
function writePose(
  offset: number,
  cardWidth: number,
  isDesktop: boolean,
  out: CardPose,
): void {
  if (isDesktop) {
    if (offset === 0) {
      out.x = 0;
      out.y = 0;
      out.rotateY = 0;
      out.scale = 1;
      out.opacity = 1;
      out.zIndex = 30;
      return;
    }
    if (offset === 1) {
      out.x = cardWidth + 52;
      out.y = 6;
      out.rotateY = -22;
      out.scale = 0.86;
      out.opacity = 0.92;
      out.zIndex = 20;
      return;
    }
    if (offset === 2) {
      out.x = cardWidth + 240;
      out.y = 12;
      out.rotateY = -28;
      out.scale = 0.78;
      out.opacity = 0;
      out.zIndex = 10;
      return;
    }
    if (offset === -1) {
      out.x = -(cardWidth * 0.1 + 36);
      out.y = 10;
      out.rotateY = 16;
      out.scale = 0.86;
      out.opacity = 0;
      out.zIndex = 15;
      return;
    }
    if (offset < -1) {
      out.x = -(cardWidth * 0.14 + 52);
      out.y = 14;
      out.rotateY = 22;
      out.scale = 0.78;
      out.opacity = 0;
      out.zIndex = 5;
      return;
    }
    out.x = cardWidth + 320;
    out.y = 16;
    out.rotateY = -32;
    out.scale = 0.72;
    out.opacity = 0;
    out.zIndex = 5;
    return;
  }

  // Mobile & tablet compact 3D peek
  if (offset === 0) {
    out.x = 0;
    out.y = 0;
    out.rotateY = 0;
    out.scale = 1;
    out.opacity = 1;
    out.zIndex = 30;
    return;
  }
  if (offset === 1) {
    out.x = cardWidth + 14;
    out.y = 4;
    out.rotateY = -14;
    out.scale = 0.92;
    out.opacity = 0.86;
    out.zIndex = 20;
    return;
  }
  if (offset === -1) {
    out.x = -(cardWidth * 0.18 + 18);
    out.y = 6;
    out.rotateY = 14;
    out.scale = 0.9;
    out.opacity = 0;
    out.zIndex = 15;
    return;
  }
  out.x = offset > 0 ? cardWidth + 120 : -(cardWidth * 0.29);
  out.y = 8;
  out.rotateY = offset > 0 ? -20 : 18;
  out.scale = 0.84;
  out.opacity = 0;
  out.zIndex = 5;
}

function applyDeckPosition(
  slots: (HTMLDivElement | null)[],
  caches: (SlotRenderCache | undefined)[],
  position: number,
  cardWidth: number,
  isDesktop: boolean,
): void {
  const floorPos = Math.floor(position);
  const frac = position - floorPos;

  for (let index = 0; index < slots.length; index++) {
    const slotEl = slots[index];
    if (!slotEl) continue;

    let cache = caches[index];
    if (!cache) {
      cache = {
        transform: "",
        opacity: "",
        visibility: "",
        zIndex: "",
        willChange: "",
        hidden: false,
      };
      caches[index] = cache;
    }

    const offset = index - position;
    const shouldPromote = offset >= -1.05 && offset <= 2.05;
    const nextWillChange = shouldPromote ? "transform, opacity" : "auto";

    let x: number;
    let y: number;
    let rotateY: number;
    let scale: number;
    let opacity: number;
    let zIndex: number;

    if (frac === 0) {
      writePose(index - floorPos, cardWidth, isDesktop, FROM_POSE);
      x = FROM_POSE.x;
      y = FROM_POSE.y;
      rotateY = FROM_POSE.rotateY;
      scale = FROM_POSE.scale;
      opacity = FROM_POSE.opacity;
      zIndex = FROM_POSE.zIndex;
    } else {
      writePose(index - floorPos, cardWidth, isDesktop, FROM_POSE);
      writePose(index - (floorPos + 1), cardWidth, isDesktop, TO_POSE);
      x = FROM_POSE.x + (TO_POSE.x - FROM_POSE.x) * frac;
      y = FROM_POSE.y + (TO_POSE.y - FROM_POSE.y) * frac;
      rotateY =
        FROM_POSE.rotateY + (TO_POSE.rotateY - FROM_POSE.rotateY) * frac;
      scale = FROM_POSE.scale + (TO_POSE.scale - FROM_POSE.scale) * frac;
      opacity =
        FROM_POSE.opacity + (TO_POSE.opacity - FROM_POSE.opacity) * frac;
      // Promote the incoming card before it overlaps the outgoing card's edge
      // so it glides cleanly over the top instead of popping through at the midpoint.
      zIndex = frac > 0 ? TO_POSE.zIndex : FROM_POSE.zIndex;
    }

    const isHidden = opacity <= 0.001;

    // Skip offscreen parked cards entirely to avoid wasted style mutations.
    if (isHidden && cache.hidden) {
      if (cache.willChange !== nextWillChange) {
        slotEl.style.willChange = nextWillChange;
        cache.willChange = nextWillChange;
      }
      continue;
    }

    if (cache.willChange !== nextWillChange) {
      slotEl.style.willChange = nextWillChange;
      cache.willChange = nextWillChange;
    }

    const nextTransform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    if (cache.transform !== nextTransform) {
      slotEl.style.transform = nextTransform;
      cache.transform = nextTransform;
    }

    const nextOpacity = isHidden ? "0" : opacity.toFixed(4);
    if (cache.opacity !== nextOpacity) {
      slotEl.style.opacity = nextOpacity;
      cache.opacity = nextOpacity;
    }

    const nextVisibility = isHidden ? "hidden" : "visible";
    if (cache.visibility !== nextVisibility) {
      slotEl.style.visibility = nextVisibility;
      cache.visibility = nextVisibility;
    }

    const nextZIndex = String(zIndex);
    if (cache.zIndex !== nextZIndex) {
      slotEl.style.zIndex = nextZIndex;
      cache.zIndex = nextZIndex;
    }

    cache.hidden = isHidden;
  }
}

function measureCardWidth(containerWidth: number, isDesktop: boolean): number {
  if (containerWidth <= 0) return isDesktop ? 580 : 320;
  if (isDesktop) {
    return Math.round(Math.min(580, Math.max(420, containerWidth * 0.7)));
  }
  return Math.round(Math.max(250, containerWidth - 34));
}

export function WorkShowcaseStage({
  ref,
  projects,
  activeIndex,
  isPinnedMode = false,
  onIndexChange,
  onPrev,
  onNext,
}: WorkShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slotCacheRef = useRef<(SlotRenderCache | undefined)[]>([]);
  const isFirstLayoutRef = useRef(true);
  const isDraggingRef = useRef(false);
  const trackPosRef = useRef(activeIndex);
  const slideTweenRef = useRef<gsap.core.Tween | null>(null);
  const prevActiveIndexRef = useRef(activeIndex);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);
  const dragCleanupRef = useRef<(() => void) | null>(null);
  const dragRafRef = useRef<number | null>(null);
  const pendingDragPosRef = useRef<number | null>(null);
  const wheelLockTimerRef = useRef<number | null>(null);

  const [metrics, setMetrics] = useState<{
    cardWidth: number;
    isDesktop: boolean;
  }>({
    cardWidth: 580,
    isDesktop: true,
  });

  const stateRef = useRef({
    activeIndex,
    total: projects.length,
    cardWidth: metrics.cardWidth,
    isDesktop: metrics.isDesktop,
    isPinnedMode,
    onIndexChange,
  });

  useEffect(() => {
    stateRef.current = {
      activeIndex,
      total: projects.length,
      cardWidth: metrics.cardWidth,
      isDesktop: metrics.isDesktop,
      isPinnedMode,
      onIndexChange,
    };
  }, [
    activeIndex,
    projects.length,
    metrics.cardWidth,
    metrics.isDesktop,
    isPinnedMode,
    onIndexChange,
  ]);

  useImperativeHandle(
    ref,
    () => ({
      setScrollPosition: (position: number) => {
        if (isDraggingRef.current) return;
        const maxPos = Math.max(0, stateRef.current.total - 1);
        const clamped = Math.max(0, Math.min(maxPos, position));
        trackPosRef.current = clamped;
        applyDeckPosition(
          slotRefs.current,
          slotCacheRef.current,
          clamped,
          stateRef.current.cardWidth,
          stateRef.current.isDesktop,
        );
      },
    }),
    [],
  );

  // Keep active card width synced to stage container across viewports
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      const isDesktop = desktopQuery.matches;
      const nextWidth = measureCardWidth(container.clientWidth, isDesktop);
      setMetrics((prev) =>
        prev.cardWidth === nextWidth && prev.isDesktop === isDesktop
          ? prev
          : { cardWidth: nextWidth, isDesktop },
      );
    };

    sync();
    desktopQuery.addEventListener("change", sync);
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    observer?.observe(container);

    return () => {
      desktopQuery.removeEventListener("change", sync);
      observer?.disconnect();
    };
  }, []);

  // Resync deck geometry when viewport metrics or pinned mode change (not on every scroll activeIndex flip).
  useEffect(() => {
    if (!isPinnedMode) return;

    slideTweenRef.current?.kill();
    slideTweenRef.current = null;
    slotCacheRef.current = [];

    if (isFirstLayoutRef.current) {
      isFirstLayoutRef.current = false;
      trackPosRef.current = stateRef.current.activeIndex;
    }

    if (!isDraggingRef.current) {
      applyDeckPosition(
        slotRefs.current,
        slotCacheRef.current,
        trackPosRef.current,
        metrics.cardWidth,
        metrics.isDesktop,
      );
    }
  }, [isPinnedMode, metrics.cardWidth, metrics.isDesktop]);

  // Animate 3D carousel in non-pinned mode (mobile/tablet) using the same continuous pose interpolation.
  useEffect(() => {
    if (isPinnedMode) return;

    const immediate = isFirstLayoutRef.current;
    const indexChanged = prevActiveIndexRef.current !== activeIndex;
    isFirstLayoutRef.current = false;
    prevActiveIndexRef.current = activeIndex;

    if (
      immediate ||
      (!indexChanged && !isDraggingRef.current && !slideTweenRef.current)
    ) {
      slideTweenRef.current?.kill();
      slideTweenRef.current = null;
      slotCacheRef.current = [];
      trackPosRef.current = activeIndex;
      applyDeckPosition(
        slotRefs.current,
        slotCacheRef.current,
        activeIndex,
        metrics.cardWidth,
        metrics.isDesktop,
      );
      return;
    }

    if (isDraggingRef.current) return;

    const reduceMotion = prefersReducedMotion();
    const state = { pos: trackPosRef.current };
    slideTweenRef.current?.kill();
    slideTweenRef.current = gsap.to(state, {
      pos: activeIndex,
      duration: reduceMotion ? SLIDE_DURATION_REDUCED_S : SLIDE_DURATION_S,
      ease: reduceMotion ? SLIDE_EASE_REDUCED : SLIDE_EASE,
      onUpdate: () => {
        trackPosRef.current = state.pos;
        applyDeckPosition(
          slotRefs.current,
          slotCacheRef.current,
          state.pos,
          metrics.cardWidth,
          metrics.isDesktop,
        );
      },
      onComplete: () => {
        trackPosRef.current = activeIndex;
        applyDeckPosition(
          slotRefs.current,
          slotCacheRef.current,
          activeIndex,
          metrics.cardWidth,
          metrics.isDesktop,
        );
        slideTweenRef.current = null;
      },
    });
  }, [
    activeIndex,
    isPinnedMode,
    metrics.cardWidth,
    metrics.isDesktop,
  ]);

  // Clean up event listeners/timers on unmount
  useEffect(() => {
    return () => {
      slideTweenRef.current?.kill();
      slideTweenRef.current = null;
      dragCleanupRef.current?.();
      if (dragRafRef.current !== null) {
        window.cancelAnimationFrame(dragRafRef.current);
        dragRafRef.current = null;
      }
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
    if (!container || projects.length <= 1) return;

    const handleWheel = (event: WheelEvent) => {
      const absX = Math.abs(event.deltaX);
      const absY = Math.abs(event.deltaY);
      if (absX <= absY || absX < WHEEL_THRESHOLD_PX) return;

      event.preventDefault();
      if (wheelLockTimerRef.current !== null) return;

      const {
        activeIndex: idx,
        total,
        onIndexChange: commit,
      } = stateRef.current;
      const next =
        event.deltaX > 0 ? Math.min(total - 1, idx + 1) : Math.max(0, idx - 1);

      if (next !== idx) {
        commit(next);
        wheelLockTimerRef.current = window.setTimeout(() => {
          wheelLockTimerRef.current = null;
        }, WHEEL_COOLDOWN_MS);
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [projects.length]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (projects.length <= 1) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button, a:not([data-card-hit-area])")) return;

    const container = containerRef.current;
    if (!container) return;

    const startX = event.clientX;
    const startY = event.clientY;
    const startTime = performance.now();
    const {
      activeIndex: startIdx,
      total,
      cardWidth,
      isDesktop,
    } = stateRef.current;
    const reduceMotion = prefersReducedMotion();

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
        slideTweenRef.current?.kill();
        slideTweenRef.current = null;
        isDraggingRef.current = true;
        container.dataset.dragging = "true";
      }

      if (axis !== "x") return;
      if (moveEvent.cancelable) moveEvent.preventDefault();
      lastDx = dx;

      const pullingPastStart = startIdx === 0 && dx > 0;
      const pullingPastEnd = startIdx === total - 1 && dx < 0;
      const effectiveDx =
        pullingPastStart || pullingPastEnd ? dx * EDGE_RESISTANCE : dx;
      const progress = Math.max(
        -0.95,
        Math.min(0.95, -effectiveDx / Math.max(180, cardWidth)),
      );

      const nextPos = startIdx + progress;
      trackPosRef.current = nextPos;
      pendingDragPosRef.current = nextPos;
      if (dragRafRef.current === null) {
        dragRafRef.current = window.requestAnimationFrame(() => {
          dragRafRef.current = null;
          if (pendingDragPosRef.current === null) return;
          applyDeckPosition(
            slotRefs.current,
            slotCacheRef.current,
            pendingDragPosRef.current,
            cardWidth,
            isDesktop,
          );
          pendingDragPosRef.current = null;
        });
      }
    };

    const handleWindowUp = () => {
      cleanup();
      if (dragRafRef.current !== null) {
        window.cancelAnimationFrame(dragRafRef.current);
        dragRafRef.current = null;
      }
      if (pendingDragPosRef.current !== null) {
        applyDeckPosition(
          slotRefs.current,
          slotCacheRef.current,
          pendingDragPosRef.current,
          cardWidth,
          isDesktop,
        );
        pendingDragPosRef.current = null;
      }
      if (axis !== "x") return;

      isDraggingRef.current = false;
      container.dataset.dragging = "false";

      const elapsed = Math.max(1, performance.now() - startTime);
      const velocity = lastDx / elapsed;
      const threshold = Math.max(120, cardWidth) * SNAP_DISTANCE_RATIO;

      let targetIdx = startIdx;
      if (
        (lastDx <= -threshold || velocity <= -SNAP_VELOCITY_PX_PER_MS) &&
        startIdx < total - 1
      ) {
        targetIdx = startIdx + 1;
      } else if (
        (lastDx >= threshold || velocity >= SNAP_VELOCITY_PX_PER_MS) &&
        startIdx > 0
      ) {
        targetIdx = startIdx - 1;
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

      if (targetIdx !== startIdx) {
        stateRef.current.onIndexChange(targetIdx);
      } else {
        // Snap cards smoothly back to current index using the same interpolated tween
        const snapTarget = stateRef.current.isPinnedMode
          ? Math.round(trackPosRef.current)
          : startIdx;
        const state = { pos: trackPosRef.current };
        slideTweenRef.current?.kill();
        slideTweenRef.current = gsap.to(state, {
          pos: snapTarget,
          duration: reduceMotion ? SLIDE_DURATION_REDUCED_S : 0.48,
          ease: reduceMotion ? SLIDE_EASE_REDUCED : SLIDE_EASE,
          onUpdate: () => {
            trackPosRef.current = state.pos;
            applyDeckPosition(
              slotRefs.current,
              slotCacheRef.current,
              state.pos,
              cardWidth,
              isDesktop,
            );
          },
          onComplete: () => {
            trackPosRef.current = snapTarget;
            applyDeckPosition(
              slotRefs.current,
              slotCacheRef.current,
              snapTarget,
              cardWidth,
              isDesktop,
            );
            slideTweenRef.current = null;
          },
        });
      }
    };

    dragCleanupRef.current?.();
    dragCleanupRef.current = cleanup;
    window.addEventListener("pointermove", handleWindowMove, {
      passive: false,
    });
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
      id="work-showcase-panel"
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured portfolio showcase"
      tabIndex={0}
      data-dragging="false"
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
      onDragStart={(event) => event.preventDefault()}
      className="nt-focus-ring relative w-full rounded-[28px] py-4 touch-pan-y select-none overscroll-x-contain cursor-grab data-[dragging=true]:cursor-grabbing"
    >
      <div
        data-showcase-depth-plane=""
        className="relative w-full [perspective:1500px]"
      >
        {/* Invisible height sizer matching active card width & aspect ratio */}
        <div
          aria-hidden="true"
          className="invisible pointer-events-none aspect-[1.08/1] sm:aspect-[1.52/1]"
          style={{ width: `${metrics.cardWidth}px` }}
        />

        {projects.map((project, index) => {
          const offset = index - activeIndex;
          const isActive = offset === 0;
          const isPeek = offset === 1;

          return (
            <div
              key={project.id}
              ref={(el) => {
                slotRefs.current[index] = el;
              }}
              data-showcase-slot={isActive ? "active" : isPeek ? "peek" : "off"}
              aria-hidden={!isActive && !isPeek}
              inert={!isActive && !isPeek}
              className={cn(
                "absolute left-0 top-0 origin-left",
                index === 0
                  ? "z-30 opacity-100 visible"
                  : "z-[5] opacity-0 invisible",
              )}
              style={{
                width: `${metrics.cardWidth}px`,
              }}
            >
              <WorkShowcaseCard
                project={project}
                index={index}
                isActive={isActive}
                isPeek={isPeek}
                variant="stage"
                onActivate={isPeek ? onIndexChange : undefined}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
