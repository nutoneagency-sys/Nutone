import type { ServiceIconName } from "@/lib/services";

export interface ServicesCardWaveProps {
  variant: ServiceIconName;
}

interface WaveGeometry {
  cornerTintCx: string;
  cornerTintCy: string;
  primaryPlane: string;
  primaryCrest: string;
  secondaryPlane: string;
  secondaryCrest: string;
  accentPlane: string;
  accentCrest: string;
}

const CARD_WAVE_GEOMETRY: Record<ServiceIconName, WaveGeometry> = {
  // Card 01: Wide luminous dome sweeping diagonally down from upper-left to mid-right,
  // with a faint secondary translucent ridge arching behind the icon tile.
  code: {
    cornerTintCx: "86%",
    cornerTintCy: "18%",
    primaryPlane:
      "M 86 -6 C 148 56, 212 104, 346 138 L 346 316 L -12 316 L -12 -6 Z",
    primaryCrest: "M 86 -6 C 148 56, 212 104, 346 138",
    secondaryPlane:
      "M -12 24 C 66 26, 128 84, 214 148 C 264 186, 304 202, 346 212 L 346 316 L -12 316 Z",
    secondaryCrest:
      "M -12 24 C 66 26, 128 84, 214 148 C 264 186, 304 202, 346 212",
    accentPlane:
      "M -12 178 C 72 192, 168 184, 346 146 L 346 316 L -12 316 Z",
    accentCrest: "M -12 178 C 72 192, 168 184, 346 146",
  },
  // Card 02: Two silky intersecting S-curves arching across the upper half behind
  // the 2x2 grid tile and descending gently toward the right edge.
  apps: {
    cornerTintCx: "84%",
    cornerTintCy: "14%",
    primaryPlane:
      "M -12 146 C 58 68, 166 20, 346 58 L 346 316 L -12 316 Z",
    primaryCrest: "M -12 146 C 58 68, 166 20, 346 58",
    secondaryPlane:
      "M 46 -6 C 118 28, 198 102, 346 154 L 346 316 L -12 316 L -12 -6 Z",
    secondaryCrest: "M 46 -6 C 118 28, 198 102, 346 154",
    accentPlane:
      "M -12 110 C 86 144, 186 128, 346 86 L 346 316 L -12 316 Z",
    accentCrest: "M -12 110 C 86 144, 186 128, 346 86",
  },
  // Card 03: Sculpted diagonal glass slope dropping from upper-left to lower-right
  // with a cool periwinkle glass pocket behind index 03 and a gentle lower arc.
  design: {
    cornerTintCx: "88%",
    cornerTintCy: "24%",
    primaryPlane:
      "M 96 -6 C 162 62, 240 112, 346 144 L 346 316 L -12 316 L -12 -6 Z",
    primaryCrest: "M 96 -6 C 162 62, 240 112, 346 144",
    secondaryPlane:
      "M -12 198 C 82 194, 192 152, 346 82 L 346 316 L -12 316 Z",
    secondaryCrest: "M -12 198 C 82 194, 192 152, 346 82",
    accentPlane:
      "M -12 116 C 72 128, 148 164, 246 218 C 284 238, 316 250, 346 258 L 346 316 L -12 316 Z",
    accentCrest:
      "M -12 116 C 72 128, 148 164, 246 218 C 284 238, 316 250, 346 258",
  },
  // Card 04: Diagonal sculpted wave crest sloping from upper-left to mid-right
  // with a delicate lower sweeping translucent silk layer.
  backend: {
    cornerTintCx: "82%",
    cornerTintCy: "16%",
    primaryPlane:
      "M 118 -6 C 186 68, 256 108, 346 130 L 346 316 L -12 316 L -12 -6 Z",
    primaryCrest: "M 118 -6 C 186 68, 256 108, 346 130",
    secondaryPlane:
      "M -12 68 C 72 44, 152 84, 232 142 C 276 174, 312 192, 346 202 L 346 316 L -12 316 Z",
    secondaryCrest:
      "M -12 68 C 72 44, 152 84, 232 142 C 276 174, 312 192, 346 202",
    accentPlane:
      "M -12 214 C 94 218, 206 176, 346 108 L 346 316 L -12 316 Z",
    accentCrest: "M -12 214 C 94 218, 206 176, 346 108",
  },
};

export function ServicesCardWave({ variant }: ServicesCardWaveProps) {
  const geo = CARD_WAVE_GEOMETRY[variant];
  const prefix = `ntCardWave-${variant}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 330 304"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-700 ease-[var(--ease-frequency)] group-hover/card:scale-[1.035] group-hover/card:-translate-y-0.5"
      >
        <defs>
          {/* Base luminous frosted glass background matching mockup tones */}
          <linearGradient id={`${prefix}-base`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCFDFF" />
            <stop offset="48%" stopColor="#F5F8FF" />
            <stop offset="100%" stopColor="#EBF1FD" />
          </linearGradient>

          {/* Cool periwinkle glass pocket tucked into the upper-right recess */}
          <radialGradient
            id={`${prefix}-recess`}
            cx={geo.cornerTintCx}
            cy={geo.cornerTintCy}
            r="68%"
          >
            <stop offset="0%" stopColor="#D7E3FC" stopOpacity="0.58" />
            <stop offset="56%" stopColor="#E6EEFE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F5F8FF" stopOpacity="0" />
          </radialGradient>

          {/* Primary molded glass wave plane */}
          <linearGradient
            id={`${prefix}-primary`}
            x1="12%"
            y1="0%"
            x2="88%"
            y2="92%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="38%" stopColor="#F8FAFF" stopOpacity="0.72" />
            <stop offset="76%" stopColor="#EBF1FD" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#E3ECFC" stopOpacity="0.32" />
          </linearGradient>

          {/* Secondary intersecting soft translucent fold */}
          <linearGradient
            id={`${prefix}-secondary`}
            x1="0%"
            y1="10%"
            x2="96%"
            y2="88%"
          >
            <stop offset="0%" stopColor="#DDE7FD" stopOpacity="0.34" />
            <stop offset="46%" stopColor="#EEF3FE" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.52" />
          </linearGradient>

          {/* Tertiary lower satin light wash */}
          <linearGradient
            id={`${prefix}-accent`}
            x1="0%"
            y1="45%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#F1F5FE" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#E1EAFC" stopOpacity="0.28" />
          </linearGradient>

          {/* Crisp specular highlight along curved acrylic ridge */}
          <linearGradient
            id={`${prefix}-crest`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="65%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.64" />
            <stop offset="100%" stopColor="#DCE6FC" stopOpacity="0.22" />
          </linearGradient>

          {/* Subtle cool underside bevel shadow directly beneath primary ridge */}
          <linearGradient
            id={`${prefix}-ridgeShadow`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="70%"
          >
            <stop offset="0%" stopColor="#B8CBF6" stopOpacity="0.16" />
            <stop offset="60%" stopColor="#C2D3F8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#B8CBF6" stopOpacity="0.06" />
          </linearGradient>

          {/* Ambient bright bounce light in lower-left corner */}
          <radialGradient id={`${prefix}-bounce`} cx="14%" cy="92%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Feathered shadow blur for realistic soft 3D depth */}
          <filter
            id={`${prefix}-soft`}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* 1. Base frosted glass slab */}
        <rect x="0" y="0" width="330" height="304" fill={`url(#${prefix}-base)`} />

        {/* 2. Cool tinted upper-right glass recess behind card index */}
        <rect
          x="0"
          y="0"
          width="330"
          height="304"
          fill={`url(#${prefix}-recess)`}
        />

        {/* 3. Secondary soft translucent curved sheet */}
        <path d={geo.secondaryPlane} fill={`url(#${prefix}-secondary)`} />
        <path
          d={geo.secondaryCrest}
          fill="none"
          stroke={`url(#${prefix}-ridgeShadow)`}
          strokeWidth="6"
          filter={`url(#${prefix}-soft)`}
        />
        <path
          d={geo.secondaryCrest}
          fill="none"
          stroke={`url(#${prefix}-crest)`}
          strokeWidth="1.2"
          opacity="0.75"
        />

        {/* 4. Primary sweeping sculpted glass plane */}
        <path d={geo.primaryPlane} fill={`url(#${prefix}-primary)`} />
        <path
          d={geo.primaryCrest}
          fill="none"
          stroke={`url(#${prefix}-ridgeShadow)`}
          strokeWidth="9"
          filter={`url(#${prefix}-soft)`}
        />
        <path
          d={geo.primaryCrest}
          fill="none"
          stroke={`url(#${prefix}-crest)`}
          strokeWidth="1.5"
        />

        {/* 5. Delicate lower satin wave plane */}
        <path d={geo.accentPlane} fill={`url(#${prefix}-accent)`} />
        <path
          d={geo.accentCrest}
          fill="none"
          stroke={`url(#${prefix}-crest)`}
          strokeWidth="1"
          opacity="0.58"
        />

        {/* 6. Soft bright lower-left bounce highlight */}
        <rect
          x="0"
          y="0"
          width="330"
          height="304"
          fill={`url(#${prefix}-bounce)`}
        />
      </svg>
    </div>
  );
}
