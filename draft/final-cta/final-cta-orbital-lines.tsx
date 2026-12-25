export function FinalCtaOrbitalLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    >
      <defs>
        <linearGradient
          id="ntFinalCtaOuterArc"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#1E3068" stopOpacity="0.18" />
          <stop offset="55%" stopColor="#4169E1" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id="ntFinalCtaInnerArc"
          x1="20%"
          y1="0%"
          x2="80%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#152B6E" stopOpacity="0.46" />
          <stop offset="58%" stopColor="#4169E1" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id="ntFinalCtaGlassPlane"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#B8CEFD" stopOpacity="0.16" />
          <stop offset="52%" stopColor="#DCE7FE" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id="ntFinalCtaLowerPlane"
          x1="0%"
          y1="100%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#C4D6FE" stopOpacity="0.20" />
          <stop offset="60%" stopColor="#E4ECFE" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id="ntFinalCtaMaskGrad"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="10%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="36%" stopColor="#FFFFFF" stopOpacity="0.68" />
          <stop offset="48%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="88%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="ntFinalCtaOrbsMask">
          <rect
            x="0"
            y="0"
            width="1440"
            height="900"
            fill="url(#ntFinalCtaMaskGrad)"
          />
        </mask>
      </defs>

      <g mask="url(#ntFinalCtaOrbsMask)">
        {/* Diagonal translucent sweep gliding behind the upper-right edge */}
        <path
          d="M 1030 900 C 1090 540, 1210 190, 1460 -20 L 1480 900 Z"
          fill="url(#ntFinalCtaGlassPlane)"
        />

        {/* Subtle secondary translucent sweep along bottom-right */}
        <path
          d="M 790 900 C 1010 680, 1220 520, 1460 440 L 1460 900 Z"
          fill="url(#ntFinalCtaLowerPlane)"
        />

        {/* Large concentric outer orbital arc curving down behind the left side of the arch */}
        <circle
          cx="1185"
          cy="110"
          r="430"
          fill="none"
          stroke="url(#ntFinalCtaOuterArc)"
          strokeWidth="1.15"
        />

        {/* Crisp inner orbital arc defining the upper-center-right composition */}
        <circle
          cx="1195"
          cy="110"
          r="350"
          fill="none"
          stroke="url(#ntFinalCtaInnerArc)"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}
