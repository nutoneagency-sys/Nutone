import { StatusDot } from "@/components/ui";

const NODE_LEFT_PERCENT = "73.8194%";
const NODE_TOP_PERCENT = "27.284%";

export function FinalCtaVariantUpperArc() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    >
      {/* Translucent curved frosted waves softly fading at top & bottom boundaries */}
      <svg
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.48) 26%, black 40%, black 64%, rgba(0,0,0,0.40) 82%, rgba(0,0,0,0.08) 93%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.48) 26%, black 40%, black 64%, rgba(0,0,0,0.40) 82%, rgba(0,0,0,0.08) 93%, transparent 100%)",
        }}
      >
        <defs>
          <linearGradient
            id="ntFinalCtaVarTopGlass"
            x1="44%"
            y1="0%"
            x2="100%"
            y2="88%"
          >
            <stop offset="0%" stopColor="#DCE7FE" stopOpacity="0.02" />
            <stop offset="56%" stopColor="#C8DAFE" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#B4CDFD" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient
            id="ntFinalCtaVarRightWave"
            x1="0%"
            y1="40%"
            x2="100%"
            y2="60%"
          >
            <stop offset="0%" stopColor="#E8EFFD" stopOpacity="0" />
            <stop offset="42%" stopColor="#C6D8FD" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#A6C2FC" stopOpacity="0.30" />
          </linearGradient>
        </defs>

        {/* Soft concave frosted glass dome arching behind the upper-right area */}
        <path
          d="M 520 -20 C 725 48, 945 176, 1110 248 C 1235 304, 1365 268, 1465 152 L 1465 -20 Z"
          fill="url(#ntFinalCtaVarTopGlass)"
        />

        {/* Luminous sweeping right-edge wave flowing smoothly downward toward bottom-right */}
        <path
          d="M 1465 148 C 1355 265, 1225 405, 1185 600 C 1165 695, 1180 775, 1225 835 L 1465 835 Z"
          fill="url(#ntFinalCtaVarRightWave)"
        />
      </svg>

      {/* Aspect-locked upper frequency arc so StatusDot sits dead-center on (1063, 221) */}
      <div
        data-final-cta-variant-arc-frame=""
        className="absolute left-[42%] top-0 aspect-[16/9] w-[740px] -translate-x-1/2 sm:left-1/2 sm:top-1/2 sm:w-[max(100%,1120px)] sm:-translate-y-1/2 lg:w-full lg:max-w-[1680px]"
      >
        <svg viewBox="0 0 1440 810" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient
              id="ntFinalCtaVarUpperLine"
              x1="0%"
              y1="50%"
              x2="100%"
              y2="50%"
            >
              <stop offset="0%" stopColor="#6B8EF0" stopOpacity="0.22" />
              <stop offset="28%" stopColor="#4169E1" stopOpacity="0.34" />
              <stop offset="68%" stopColor="#4169E1" stopOpacity="0.52" />
              <stop offset="92%" stopColor="#6B8EF0" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8EACF5" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {/* Exact C1-continuous sweeping curve passing through node endpoint (1063, 221) */}
          <path
            data-final-cta-variant-arc=""
            d="M -200 625 C -130 500, -68 388, 0 310 C 145 144, 325 88, 510 88 C 715 88, 905 145, 1063 221 C 1180 277, 1315 332, 1440 338 C 1545 343, 1650 326, 1760 288"
            fill="none"
            stroke="url(#ntFinalCtaVarUpperLine)"
            strokeWidth="1.35"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Anchor sits at (1063, 221) for SSR/reduced-motion; inner mover rides the curve via GPU transforms */}
        <div
          className="absolute"
          style={{ left: NODE_LEFT_PERCENT, top: NODE_TOP_PERCENT }}
        >
          <div
            data-final-cta-variant-node-mover=""
            className="will-change-transform"
          >
            <span
              data-final-cta-variant-node=""
              className="flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-[0_6px_18px_-4px_rgba(37,99,235,0.34),0_0_0_1px_rgba(255,255,255,0.92)] sm:h-7 sm:w-7"
            >
              <StatusDot
                tone="active"
                halo
                className="gap-0 [&>span]:h-2.5 [&>span]:w-2.5 sm:[&>span]:h-3 sm:[&>span]:w-3"
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
