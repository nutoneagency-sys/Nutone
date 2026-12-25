export function WorkGlassOrbs() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-65"
    >
      <defs>
        <radialGradient id="ntWorkOrbLeftFill" cx="55%" cy="42%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="72%" stopColor="#EDF2FE" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#C4D4FD" stopOpacity="0.20" />
        </radialGradient>
        <linearGradient
          id="ntWorkOrbLeftStroke"
          x1="0%"
          y1="20%"
          x2="82%"
          y2="90%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.20" />
          <stop offset="56%" stopColor="#26408B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="ntWorkOrbRightFill" cx="35%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="68%" stopColor="#E6EEFE" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#BCD0FD" stopOpacity="0.24" />
        </radialGradient>
        <linearGradient
          id="ntWorkOrbRightStroke"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#1E3068" stopOpacity="0.20" />
          <stop offset="52%" stopColor="#4169E1" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.04" />
        </linearGradient>

        <linearGradient id="ntWorkOrbsFadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="20%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
        <mask id="ntWorkOrbsTopMask">
          <rect
            x="0"
            y="0"
            width="1440"
            height="820"
            fill="url(#ntWorkOrbsFadeGrad)"
          />
        </mask>
      </defs>

      <g mask="url(#ntWorkOrbsTopMask)">
        <circle
          cx="86"
          cy="118"
          r="285"
          fill="url(#ntWorkOrbLeftFill)"
          stroke="url(#ntWorkOrbLeftStroke)"
          strokeWidth="1.15"
        />

        <circle
          cx="1420"
          cy="176"
          r="290"
          fill="url(#ntWorkOrbRightFill)"
          stroke="url(#ntWorkOrbRightStroke)"
          strokeWidth="1.1"
        />
      </g>
    </svg>
  );
}
