"use client";

import { useImperativeHandle, useRef, type Ref } from "react";

export interface NavDropFrame {
  x: number;
  y: number;
  r: number;
  maxR: number;
  progress: number;
  reduced?: boolean;
}

export interface NavDropRippleHandle {
  show: () => void;
  update: (frame: NavDropFrame) => void;
  hide: () => void;
}

export interface NavDropRippleProps {
  ref?: Ref<NavDropRippleHandle>;
}

const BASE_RADIUS = 100;
const SEED_BASE_RADIUS = 40;

/** C1-continuous smoothstep to avoid abrupt opacity corners at animation ends. */
function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Full-viewport refractive water-drop glass rim rendered strictly above the
 * overlay during open/close transitions.
 *
 * Performance design:
 * - All gradients use cached `objectBoundingBox` units (never mutated per frame).
 * - Circle geometry stays static at unit radius `100` inside a transformed `<g>`
 *   with `vector-effect="non-scaling-stroke"`, so each frame only updates a single
 *   SVG transform + opacity instead of retessellating paths or rebuilding shaders.
 */
export function NavDropRipple({ ref }: NavDropRippleProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const groupRef = useRef<SVGGElement | null>(null);
  const seedGroupRef = useRef<SVGGElement | null>(null);
  const outerHaloRef = useRef<SVGCircleElement | null>(null);
  const lensRef = useRef<SVGCircleElement | null>(null);
  const innerSpecRef = useRef<SVGCircleElement | null>(null);
  const trailRippleRef = useRef<SVGCircleElement | null>(null);

  useImperativeHandle(ref, () => ({
    show() {
      const svg = svgRef.current;
      if (!svg) return;
      svg.style.visibility = "visible";
      svg.style.opacity = "0";
    },

    update({ x, y, r, progress, reduced = false }) {
      const svg = svgRef.current;
      const group = groupRef.current;
      if (!svg || !group) return;

      const radius = Math.max(0.1, r);
      const scale = Math.max(0.001, radius / BASE_RADIUS);

      // C1-smooth fade-in near the icon and fade-out as the crest clears the viewport corners
      const enterFade = smoothstep(0, 0.12, progress);
      const exitFade = 1 - smoothstep(0.74, 1, progress);
      const globalOpacity = enterFade * exitFade;

      svg.style.opacity = globalOpacity.toFixed(3);
      group.setAttribute(
        "transform",
        `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(4)})`,
      );

      // Initial droplet launch pulse centered directly over the clicked icon
      const seedGroup = seedGroupRef.current;
      if (seedGroup) {
        if (reduced || progress >= 0.3) {
          seedGroup.style.opacity = "0";
        } else {
          const seedT = Math.min(1, progress / 0.3);
          const seedScale = (20 + seedT * 58) / SEED_BASE_RADIUS;
          const seedOpacity = (1 - smoothstep(0, 1, seedT)) * 0.9;
          seedGroup.setAttribute(
            "transform",
            `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${seedScale.toFixed(4)})`,
          );
          seedGroup.style.opacity = seedOpacity.toFixed(3);
        }
      }

      const outerHalo = outerHaloRef.current;
      if (outerHalo) {
        outerHalo.style.opacity = reduced ? "0.45" : "0.9";
      }

      const lensEl = lensRef.current;
      if (lensEl) {
        lensEl.style.opacity = reduced ? "0.6" : "0.95";
      }

      const innerSpec = innerSpecRef.current;
      if (innerSpec) {
        innerSpec.style.opacity = radius > 26 ? "0.82" : "0";
      }

      const trail = trailRippleRef.current;
      if (trail) {
        if (reduced) {
          trail.style.opacity = "0";
        } else {
          const trailOpacity = smoothstep(0.12, 0.32, progress) * 0.82;
          trail.style.opacity = trailOpacity.toFixed(3);
        }
      }
    },

    hide() {
      const svg = svgRef.current;
      if (!svg) return;
      svg.style.opacity = "0";
      svg.style.visibility = "hidden";
    },
  }));

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
      style={{
        visibility: "hidden",
        opacity: 0,
        willChange: "opacity",
        contain: "strict",
      }}
    >
      <defs>
        <radialGradient id="ntDropSeedPulse" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#0b1945" stopOpacity="0.26" />
          <stop offset="52%" stopColor="#4169e1" stopOpacity="0.2" />
          <stop offset="86%" stopColor="#8eacf5" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="ntDropLensFill" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="78%" stopColor="#e8f0ff" stopOpacity="0" />
          <stop offset="89%" stopColor="#bcd3fd" stopOpacity="0.22" />
          <stop offset="95.8%" stopColor="#ffffff" stopOpacity="0.56" />
          <stop offset="98.9%" stopColor="#6f96f2" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#1e367e" stopOpacity="0.06" />
        </radialGradient>

        <linearGradient id="ntDropRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="28%" stopColor="#6d93f0" stopOpacity="0.82" />
          <stop offset="52%" stopColor="#1d3b96" stopOpacity="0.58" />
          <stop offset="76%" stopColor="#c5d7fc" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.96" />
        </linearGradient>

        <linearGradient
          id="ntDropOuterShadow"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#1e367e" stopOpacity="0.14" />
          <stop offset="48%" stopColor="#4169e1" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0b1945" stopOpacity="0.2" />
        </linearGradient>

        <linearGradient
          id="ntDropSecondaryRim"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.68" />
          <stop offset="48%" stopColor="#4169e1" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.52" />
        </linearGradient>
      </defs>

      <g ref={seedGroupRef} style={{ opacity: 0 }}>
        <circle cx="0" cy="0" r={SEED_BASE_RADIUS} fill="url(#ntDropSeedPulse)" />
      </g>

      <g ref={groupRef}>
        <circle
          ref={outerHaloRef}
          cx="0"
          cy="0"
          r={BASE_RADIUS}
          fill="none"
          stroke="url(#ntDropOuterShadow)"
          strokeWidth="12"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          ref={lensRef}
          cx="0"
          cy="0"
          r={BASE_RADIUS}
          fill="url(#ntDropLensFill)"
        />
        <circle
          cx="0"
          cy="0"
          r={BASE_RADIUS}
          fill="none"
          stroke="rgba(20, 48, 128, 0.36)"
          strokeWidth="1.8"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="0"
          cy="0"
          r={BASE_RADIUS - 0.3}
          fill="none"
          stroke="url(#ntDropRimGrad)"
          strokeWidth="2.6"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          ref={innerSpecRef}
          cx="0"
          cy="0"
          r={BASE_RADIUS - 1.1}
          fill="none"
          stroke="rgba(255, 255, 255, 0.85)"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
          style={{ opacity: 0 }}
        />
        <circle
          ref={trailRippleRef}
          cx="0"
          cy="0"
          r={74}
          fill="none"
          stroke="url(#ntDropSecondaryRim)"
          strokeWidth="1.35"
          vectorEffect="non-scaling-stroke"
          style={{ opacity: 0 }}
        />
      </g>
    </svg>
  );
}
