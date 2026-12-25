export function ServicesGlassOrbs() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-70"
    >
      <defs>
        <radialGradient id="ntServicesOrbLeftFill" cx="55%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="70%" stopColor="#EDF2FE" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#C4D4FD" stopOpacity="0.22" />
        </radialGradient>
        <linearGradient
          id="ntServicesOrbLeftStroke"
          x1="0%"
          y1="20%"
          x2="80%"
          y2="90%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#26408B" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="ntServicesOrbRightFill" cx="35%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="66%" stopColor="#E6EEFE" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#BCD0FD" stopOpacity="0.28" />
        </radialGradient>
        <linearGradient
          id="ntServicesOrbRightStroke"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#1E3068" stopOpacity="0.22" />
          <stop offset="52%" stopColor="#4169E1" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.06" />
        </linearGradient>

        <radialGradient id="ntServicesOrbLowerFill" cx="26%" cy="32%" r="74%">
          <stop offset="0%" stopColor="#C8D8FD" stopOpacity="0.22" />
          <stop offset="60%" stopColor="#E3EBFE" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="ntServicesOrbLowerStroke"
          x1="100%"
          y1="0%"
          x2="12%"
          y2="82%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.26" />
          <stop offset="58%" stopColor="#4169E1" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        {/* Smooth top fade so upper arcs blend cleanly out of Hero */}
        <linearGradient id="ntServicesOrbsFadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
        <mask id="ntServicesOrbsTopMask">
          <rect
            x="0"
            y="0"
            width="1440"
            height="820"
            fill="url(#ntServicesOrbsFadeGrad)"
          />
        </mask>
      </defs>

      <g mask="url(#ntServicesOrbsTopMask)">

      <circle
        cx="52"
        cy="18"
        r="300"
        fill="url(#ntServicesOrbLeftFill)"
        stroke="url(#ntServicesOrbLeftStroke)"
        strokeWidth="1.2"
      />

      <circle
        cx="1340"
        cy="86"
        r="272"
        fill="url(#ntServicesOrbRightFill)"
        stroke="url(#ntServicesOrbRightStroke)"
        strokeWidth="1.15"
      />

      <circle
        cx="1488"
        cy="618"
        r="360"
        fill="url(#ntServicesOrbLowerFill)"
        stroke="url(#ntServicesOrbLowerStroke)"
        strokeWidth="1.2"
      />
      </g>
    </svg>
  );
}
