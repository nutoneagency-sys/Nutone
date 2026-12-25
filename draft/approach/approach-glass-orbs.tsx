export function ApproachGlassOrbs() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 860"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-65"
    >
      <defs>
        <radialGradient id="ntApproachOrbLeftFill" cx="55%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="72%" stopColor="#EDF2FE" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#C4D4FD" stopOpacity="0.22" />
        </radialGradient>
        <linearGradient
          id="ntApproachOrbLeftStroke"
          x1="0%"
          y1="20%"
          x2="82%"
          y2="90%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.22" />
          <stop offset="56%" stopColor="#26408B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="ntApproachOrbRightFill" cx="35%" cy="44%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.30" />
          <stop offset="68%" stopColor="#E6EEFE" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#BCD0FD" stopOpacity="0.26" />
        </radialGradient>
        <linearGradient
          id="ntApproachOrbRightStroke"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#1E3068" stopOpacity="0.22" />
          <stop offset="52%" stopColor="#4169E1" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.04" />
        </linearGradient>

        <linearGradient id="ntApproachOrbsFadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="18%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="86%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="ntApproachOrbsMask">
          <rect
            x="0"
            y="0"
            width="1440"
            height="860"
            fill="url(#ntApproachOrbsFadeGrad)"
          />
        </mask>
      </defs>

      <g mask="url(#ntApproachOrbsMask)">
        <circle
          cx="120"
          cy="140"
          r="310"
          fill="url(#ntApproachOrbLeftFill)"
          stroke="url(#ntApproachOrbLeftStroke)"
          strokeWidth="1.15"
        />

        <circle
          cx="1380"
          cy="220"
          r="300"
          fill="url(#ntApproachOrbRightFill)"
          stroke="url(#ntApproachOrbRightStroke)"
          strokeWidth="1.15"
        />
      </g>
    </svg>
  );
}
