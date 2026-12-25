export function WorkShowcaseGlassOrbs() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-70"
    >
      <defs>
        <radialGradient id="ntShowcaseOrbLeftFill" cx="54%" cy="44%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="68%" stopColor="#EAF1FE" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#C3D4FD" stopOpacity="0.24" />
        </radialGradient>
        <linearGradient
          id="ntShowcaseOrbLeftStroke"
          x1="0%"
          y1="20%"
          x2="86%"
          y2="92%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.22" />
          <stop offset="56%" stopColor="#26408B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id="ntShowcaseRingRightStroke"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.24" />
          <stop offset="50%" stopColor="#1E3068" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.03" />
        </linearGradient>

        <linearGradient id="ntShowcaseFadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="18%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="84%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="ntShowcaseOrbsMask">
          <rect
            x="0"
            y="0"
            width="1440"
            height="820"
            fill="url(#ntShowcaseFadeGrad)"
          />
        </mask>
      </defs>

      <g mask="url(#ntShowcaseOrbsMask)">
        <circle
          cx="180"
          cy="140"
          r="300"
          fill="url(#ntShowcaseOrbLeftFill)"
          stroke="url(#ntShowcaseOrbLeftStroke)"
          strokeWidth="1.15"
        />
        <circle
          cx="1380"
          cy="270"
          r="380"
          fill="none"
          stroke="url(#ntShowcaseRingRightStroke)"
          strokeWidth="1.1"
        />
        <circle
          cx="1380"
          cy="270"
          r="290"
          fill="none"
          stroke="url(#ntShowcaseRingRightStroke)"
          strokeWidth="0.95"
          opacity="0.72"
        />
      </g>
    </svg>
  );
}
