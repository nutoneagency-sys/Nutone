"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ApproachProcessStage } from "@/lib/approach-process";
import {
  ensureGsapRegistered,
  gsap,
  scheduleScrollTriggerRefresh,
} from "@/lib/gsap";
import {
  ApproachProcessConnectorLayer,
  type ProcessConnectorSegment,
  type TailPathSpec,
} from "./approach-process-connector-layer";
import { ApproachProcessStep } from "./approach-process-step";

ensureGsapRegistered();

interface Point2D {
  x: number;
  y: number;
}

interface JourneyGeometry {
  width: number;
  height: number;
  isDesktop: boolean;
  segments: ProcessConnectorSegment[];
  tailPath: TailPathSpec | null;
}

const EMPTY_GEOMETRY: JourneyGeometry = {
  width: 0,
  height: 0,
  isDesktop: false,
  segments: [],
  tailPath: null,
};

function sampleLinePoints(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  steps = 20,
): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    pts.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
  }
  return pts;
}

function sampleCubicPoints(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  steps = 40,
): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const mt = 1 - t;
    pts.push({
      x:
        mt * mt * mt * p0.x +
        3 * mt * mt * t * p1.x +
        3 * mt * t * t * p2.x +
        t * t * t * p3.x,
      y:
        mt * mt * mt * p0.y +
        3 * mt * mt * t * p1.y +
        3 * mt * t * t * p2.y +
        t * t * t * p3.y,
    });
  }
  return pts;
}

function buildSmoothSvgPath(points: Point2D[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) {
    return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

/**
 * Arc-length resamples any base spine polyline and modulates it with a smooth
 * harmonic sine wave damped cleanly to zero at both endpoints so each segment
 * reads as a refined NUTONE frequency wave arriving precisely at every node.
 */
function buildFrequencyWavePath(
  basePoints: Point2D[],
  options: {
    amplitude: number;
    cycles: number;
    phase?: number;
    samples?: number;
    decay?: boolean;
  },
): string {
  const {
    amplitude,
    cycles,
    phase = 0,
    samples = 112,
    decay = false,
  } = options;
  if (basePoints.length < 2) return "";

  const lengths: number[] = [0];
  let total = 0;
  for (let i = 1; i < basePoints.length; i += 1) {
    total += Math.hypot(
      basePoints[i].x - basePoints[i - 1].x,
      basePoints[i].y - basePoints[i - 1].y,
    );
    lengths.push(total);
  }
  if (total <= 0) return "";

  const wavePoints: Point2D[] = [];
  let segIdx = 0;

  for (let k = 0; k <= samples; k += 1) {
    const u = k / samples;
    const targetDist = u * total;

    while (segIdx < lengths.length - 2 && lengths[segIdx + 1] < targetDist) {
      segIdx += 1;
    }

    const segStart = lengths[segIdx];
    const segLen = Math.max(0.0001, lengths[segIdx + 1] - segStart);
    const localT = (targetDist - segStart) / segLen;
    const a = basePoints[segIdx];
    const b = basePoints[segIdx + 1];

    const bx = a.x + (b.x - a.x) * localT;
    const by = a.y + (b.y - a.y) * localT;

    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const invLen = 1 / Math.max(0.0001, Math.hypot(dx, dy));
    // Perpendicular unit normal
    const nx = -dy * invLen;
    const ny = dx * invLen;

    const envelope = decay
      ? Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.92)), 0.75) *
        Math.pow(1 - u, 1.35)
      : Math.pow(Math.sin(Math.PI * u), 1.25);

    const waveOffset =
      Math.sin(u * Math.PI * 2 * cycles + phase) * amplitude * envelope;

    wavePoints.push({
      x: bx + nx * waveOffset,
      y: by + ny * waveOffset,
    });
  }

  return buildSmoothSvgPath(wavePoints);
}

/**
 * Sample base points along the centered forward spine path (left -> right).
 */
function sampleSpineForwardPoints(
  x1: number,
  y1: number,
  colLeftRight: number,
  x2: number,
  y2: number,
): Point2D[] {
  const gutter = Math.max(24, x2 - colLeftRight);
  const midX = colLeftRight + gutter / 2;
  const shoulder = Math.min(gutter * 0.46, Math.max(20, (y2 - y1) * 0.34));
  const curveStartX = Math.max(x1, midX - shoulder);
  const curveEndX = Math.min(x2, midX + shoulder);

  const pts: Point2D[] = [];
  if (curveStartX > x1 + 0.5) {
    pts.push(...sampleLinePoints(x1, y1, curveStartX, y1, 24));
  }
  const curvePts = sampleCubicPoints(
    { x: curveStartX, y: y1 },
    { x: midX, y: y1 },
    { x: midX, y: y2 },
    { x: curveEndX, y: y2 },
    44,
  );
  pts.push(...(pts.length > 0 ? curvePts.slice(1) : curvePts));
  if (curveEndX < x2 - 0.5) {
    pts.push(...sampleLinePoints(curveEndX, y2, x2, y2, 8).slice(1));
  }
  return pts;
}

/**
 * Exact mirror of sampleSpineForwardPoints (right -> left).
 */
function sampleSpineReturnPoints(
  x1: number,
  y1: number,
  colLeftRight: number,
  x2: number,
  y2: number,
): Point2D[] {
  const gutter = Math.max(24, x1 - colLeftRight);
  const midX = colLeftRight + gutter / 2;
  const shoulder = Math.min(gutter * 0.46, Math.max(20, (y2 - y1) * 0.34));
  const curveStartX = Math.min(x1, midX + shoulder);
  const curveEndX = Math.max(x2, midX - shoulder);

  const pts: Point2D[] = [];
  if (curveStartX < x1 - 0.5) {
    pts.push(...sampleLinePoints(x1, y1, curveStartX, y1, 8));
  }
  const curvePts = sampleCubicPoints(
    { x: curveStartX, y: y1 },
    { x: midX, y: y1 },
    { x: midX, y: y2 },
    { x: curveEndX, y: y2 },
    44,
  );
  pts.push(...(pts.length > 0 ? curvePts.slice(1) : curvePts));
  if (curveEndX > x2 + 0.5) {
    pts.push(...sampleLinePoints(curveEndX, y2, x2, y2, 24).slice(1));
  }
  return pts;
}

/**
 * Sample base points for the short dissipating center-spine tail below node 06.
 */
function sampleSpineTailPoints(
  x1: number,
  y1: number,
  midX: number,
  endY: number,
): Point2D[] {
  const turnY = Math.min(endY - 40, y1 + 88);
  const curvePts = sampleCubicPoints(
    { x: x1, y: y1 },
    { x: midX, y: y1 },
    { x: midX, y: turnY - 24 },
    { x: midX, y: turnY },
    28,
  );
  const linePts = sampleLinePoints(midX, turnY, midX, endY, 16);
  return [...curvePts, ...linePts.slice(1)];
}

function geometryEquals(a: JourneyGeometry, b: JourneyGeometry): boolean {
  if (
    a.width !== b.width ||
    a.height !== b.height ||
    a.isDesktop !== b.isDesktop ||
    a.tailPath?.d !== b.tailPath?.d ||
    a.segments.length !== b.segments.length
  ) {
    return false;
  }
  for (let i = 0; i < a.segments.length; i += 1) {
    if (
      a.segments[i].d !== b.segments[i].d ||
      a.segments[i].harmonicD !== b.segments[i].harmonicD ||
      a.segments[i].isForward !== b.segments[i].isForward
    ) {
      return false;
    }
  }
  return true;
}

export interface ApproachProcessJourneyProps {
  stages: ApproachProcessStage[];
}

export function ApproachProcessJourney({
  stages,
}: ApproachProcessJourneyProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const anchorRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [geometry, setGeometry] = useState<JourneyGeometry>(EMPTY_GEOMETRY);

  const measureGeometry = useCallback(() => {
    const list = listRef.current;
    if (!list) return;

    const listRect = list.getBoundingClientRect();
    const width = Math.round(listRect.width);
    const height = Math.round(listRect.height);
    if (width <= 0 || height <= 0) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const segments: ProcessConnectorSegment[] = [];

    for (let i = 0; i < stages.length - 1; i += 1) {
      const fromNode = nodeRefs.current[i];
      const toNode = nodeRefs.current[i + 1];
      if (!fromNode || !toNode) continue;

      const fromRect = fromNode.getBoundingClientRect();
      const toRect = toNode.getBoundingClientRect();

      if (isDesktop) {
        const fromAnchor = anchorRefs.current[i];
        const toAnchor = anchorRefs.current[i + 1];
        const fromStepEl = fromNode.closest("li");
        const toStepEl = toNode.closest("li");
        const fromIsLeft = i % 2 === 0;

        if (fromIsLeft) {
          const colLeftRight =
            (fromStepEl
              ? fromStepEl.getBoundingClientRect().right
              : fromRect.right) - listRect.left;
          const x1 =
            (fromAnchor
              ? fromAnchor.getBoundingClientRect().right
              : fromRect.right) -
            listRect.left +
            16;
          const y1 = fromRect.top - listRect.top + fromRect.height / 2;
          const x2 = toRect.left - listRect.left - 3;
          const y2 = toRect.top - listRect.top + toRect.height / 2;
          const gutter = Math.max(24, x2 - colLeftRight);
          const amplitude = Math.min(10.5, gutter * 0.16);
          const cycles = gutter >= 96 ? 4.5 : 4;
          const basePts = sampleSpineForwardPoints(
            x1,
            y1,
            colLeftRight,
            x2,
            y2,
          );

          segments.push({
            id: `${stages[i].id}-${stages[i + 1].id}`,
            d: buildFrequencyWavePath(basePts, { amplitude, cycles }),
            harmonicD: buildFrequencyWavePath(basePts, {
              amplitude: amplitude * 0.65,
              cycles,
              phase: Math.PI,
            }),
            isForward: true,
          });
        } else {
          const colLeftRight =
            (toStepEl ? toStepEl.getBoundingClientRect().right : toRect.right) -
            listRect.left;
          const x1 = fromRect.left - listRect.left - 3;
          const y1 = fromRect.top - listRect.top + fromRect.height / 2;
          const x2 =
            (toAnchor ? toAnchor.getBoundingClientRect().right : toRect.right) -
            listRect.left +
            16;
          const y2 = toRect.top - listRect.top + toRect.height / 2;
          const gutter = Math.max(24, x1 - colLeftRight);
          const amplitude = Math.min(10.5, gutter * 0.16);
          const cycles = gutter >= 96 ? 4.5 : 4;
          const basePts = sampleSpineReturnPoints(x1, y1, colLeftRight, x2, y2);

          segments.push({
            id: `${stages[i].id}-${stages[i + 1].id}`,
            d: buildFrequencyWavePath(basePts, { amplitude, cycles }),
            harmonicD: buildFrequencyWavePath(basePts, {
              amplitude: amplitude * 0.65,
              cycles,
              phase: Math.PI,
            }),
            isForward: false,
          });
        }
      } else {
        // Mobile vertical connector: refined harmonic frequency ripple between consecutive nodes
        const x = fromRect.left - listRect.left + fromRect.width / 2;
        const y1 = fromRect.bottom - listRect.top + 3;
        const y2 = toRect.top - listRect.top - 3;
        if (y2 > y1) {
          const basePts = sampleLinePoints(x, y1, x, y2, 32);
          segments.push({
            id: `${stages[i].id}-${stages[i + 1].id}`,
            d: buildFrequencyWavePath(basePts, {
              amplitude: 5.5,
              cycles: 4,
              samples: 88,
            }),
            harmonicD: buildFrequencyWavePath(basePts, {
              amplitude: 3.6,
              cycles: 4,
              phase: Math.PI,
              samples: 88,
            }),
            isForward: true,
          });
        }
      }
    }

    let tailPath: TailPathSpec | null = null;
    if (isDesktop) {
      const lastNode = nodeRefs.current[stages.length - 1];
      const prevLeftNode = nodeRefs.current[stages.length - 2];
      if (lastNode) {
        const lastRect = lastNode.getBoundingClientRect();
        const prevStepEl = prevLeftNode?.closest("li");
        const colLeftRight =
          (prevStepEl
            ? prevStepEl.getBoundingClientRect().right
            : width * 0.43) - listRect.left;
        const x1 = lastRect.left - listRect.left - 3;
        const y1 = lastRect.top - listRect.top + lastRect.height / 2;
        const midX = colLeftRight + Math.max(24, x1 - colLeftRight) / 2;
        const y2 = Math.min(height + 24, y1 + 210);
        const tailPts = sampleSpineTailPoints(x1, y1, midX, y2);
        tailPath = {
          d: buildFrequencyWavePath(tailPts, {
            amplitude: 9,
            cycles: 2.5,
            samples: 72,
            decay: true,
          }),
          harmonicD: buildFrequencyWavePath(tailPts, {
            amplitude: 5.8,
            cycles: 2.5,
            phase: Math.PI,
            samples: 72,
            decay: true,
          }),
          x1,
          y1,
          x2: midX,
          y2,
        };
      }
    }

    const next: JourneyGeometry = {
      width,
      height,
      isDesktop,
      segments,
      tailPath,
    };

    setGeometry((prev) => (geometryEquals(prev, next) ? prev : next));
  }, [stages]);

  useEffect(() => {
    measureGeometry();
    const list = listRef.current;
    if (!list) return;

    let rafId: number | null = null;
    const scheduleMeasure = () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        measureGeometry();
      });
    };

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleMeasure)
        : null;
    observer?.observe(list);

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    mediaQuery.addEventListener("change", scheduleMeasure);

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleMeasure).catch(() => {
        // Ignore font promise failures.
      });
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      mediaQuery.removeEventListener("change", scheduleMeasure);
    };
  }, [measureGeometry]);

  // Bind ScrollTrigger line-draw & point-arrival text reveals whenever measured geometry updates
  useEffect(() => {
    const container = containerRef.current;
    const list = listRef.current;
    if (!container || !list || geometry.segments.length === 0) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduceMotion } = context.conditions ?? {};
        const segmentCount = geometry.segments.length;
        const isDesktop = Boolean(
          context.conditions?.isDesktop ?? geometry.isDesktop,
        );

        const isReduced = Boolean(reduceMotion);
        const totalStages = segmentCount + 1;
        const firstLineStart = 0.34;

        // Pre-hide all stages (01..06) and dash-offset each connecting path segment.
        // Under prefers-reduced-motion we keep the scroll-linked line draw & opacity reveals
        // (matching ApproachSection & WorkShowcaseSection) while removing vertical/bounce motion.
        for (let stepIdx = 0; stepIdx < totalStages; stepIdx += 1) {
          const nodeActive = container.querySelector<HTMLElement>(
            `[data-process-node-active="${stepIdx}"]`,
          );
          const copy = container.querySelector<HTMLElement>(
            `[data-process-copy="${stepIdx}"]`,
          );
          const bullets = container.querySelectorAll<HTMLElement>(
            `[data-process-bullet="${stepIdx}"]`,
          );
          const outcome = container.querySelector<HTMLElement>(
            `[data-process-outcome="${stepIdx}"]`,
          );

          if (nodeActive) {
            gsap.set(nodeActive, {
              autoAlpha: 0,
              scale: isReduced ? 1 : 0.65,
            });
          }
          if (copy) {
            gsap.set(copy, {
              autoAlpha: 0,
              y: isReduced ? 0 : isDesktop ? 20 : 14,
            });
          }
          if (bullets.length > 0) {
            gsap.set(bullets, {
              opacity: 0,
              y: isReduced ? 0 : isDesktop ? 10 : 8,
            });
          }
          if (outcome) {
            gsap.set(outcome, {
              opacity: 0,
              y: isReduced ? 0 : isDesktop ? 14 : 10,
            });
          }
        }

        for (let i = 0; i < segmentCount; i += 1) {
          const strokes = container.querySelectorAll<SVGPathElement>(
            `[data-process-segment-stroke="${i}"]`,
          );
          strokes.forEach((stroke) => {
            const length = stroke.getTotalLength();
            gsap.set(stroke, {
              strokeDasharray: length,
              strokeDashoffset: length,
              autoAlpha: 0,
            });
          });
        }

        // Single scrubbed timeline: reveal stage 01 -> draw segment i -> illuminate & reveal stage i+1
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: list,
            start: isDesktop ? "clamp(top 72%)" : "clamp(top 78%)",
            end: isDesktop ? "clamp(bottom 78%)" : "clamp(bottom 82%)",
            scrub: isReduced ? true : isDesktop ? 0.35 : 0.25,
            invalidateOnRefresh: true,
            refreshPriority: 0,
          },
        });

        const addStageReveal = (stepIdx: number, startAt: number) => {
          const nodeActive = container.querySelector<HTMLElement>(
            `[data-process-node-active="${stepIdx}"]`,
          );
          const copy = container.querySelector<HTMLElement>(
            `[data-process-copy="${stepIdx}"]`,
          );
          const bullets = container.querySelectorAll<HTMLElement>(
            `[data-process-bullet="${stepIdx}"]`,
          );
          const outcome = container.querySelector<HTMLElement>(
            `[data-process-outcome="${stepIdx}"]`,
          );

          if (nodeActive) {
            tl.to(
              nodeActive,
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.2,
                ease: isReduced ? "none" : "back.out(1.75)",
              },
              startAt,
            );
          }

          if (copy) {
            tl.to(
              copy,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.24,
                ease: isReduced ? "none" : "power2.out",
              },
              startAt + 0.04,
            );
          }

          if (bullets.length > 0) {
            tl.to(
              bullets,
              {
                opacity: 1,
                y: 0,
                duration: 0.18,
                stagger: isReduced ? 0.02 : 0.04,
                ease: isReduced ? "none" : "power2.out",
              },
              startAt + 0.1,
            );
          }

          if (outcome) {
            tl.to(
              outcome,
              {
                opacity: 1,
                y: 0,
                duration: 0.18,
                ease: isReduced ? "none" : "power2.out",
              },
              startAt + 0.18,
            );
          }
        };

        // Stage 01 reveals first, then line 01->02 begins drawing out
        addStageReveal(0, 0);

        for (let i = 0; i < segmentCount; i += 1) {
          const slotStart = firstLineStart + i;
          const strokes = container.querySelectorAll<SVGPathElement>(
            `[data-process-segment-stroke="${i}"]`,
          );

          if (strokes.length > 0) {
            tl.to(
              strokes,
              {
                autoAlpha: 1,
                duration: 0.02,
                ease: "none",
              },
              slotStart,
            );
            tl.to(
              strokes,
              {
                strokeDashoffset: 0,
                duration: 0.72,
                ease: "none",
              },
              slotStart,
            );
          }

          addStageReveal(i + 1, slotStart + 0.66);
        }
      },
      container,
    );

    scheduleScrollTriggerRefresh(120);

    return () => {
      mm.revert();
    };
  }, [geometry]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto mt-16 w-full max-w-[1000px] sm:mt-20 lg:mt-24 xl:max-w-[1040px]"
    >
      <ApproachProcessConnectorLayer
        width={geometry.width}
        height={geometry.height}
        segments={geometry.segments}
        tailPath={geometry.tailPath}
      />

      <ol
        ref={listRef}
        aria-label="Six-stage project process"
        className="relative z-10 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-x-12 md:gap-y-0 lg:gap-x-28 xl:gap-x-36"
      >
        {stages.map((stage, index) => (
          <ApproachProcessStep
            key={stage.id}
            stage={stage}
            stepIndex={index}
            setNodeRef={(el) => {
              nodeRefs.current[index] = el;
            }}
            setAnchorRef={(el) => {
              anchorRefs.current[index] = el;
            }}
          />
        ))}
      </ol>
    </div>
  );
}
