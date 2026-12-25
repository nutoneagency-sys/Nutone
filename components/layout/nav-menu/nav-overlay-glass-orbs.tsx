export function NavOverlayGlassOrbs() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full opacity-55"
    >
      <defs>
        <radialGradient id="ntNavOrbTopFill" cx="42%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.44" />
          <stop offset="68%" stopColor="#EAF1FE" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#C3D5FD" stopOpacity="0.30" />
        </radialGradient>
        <linearGradient
          id="ntNavOrbTopStroke"
          x1="0%"
          y1="0%"
          x2="86%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.24" />
          <stop offset="56%" stopColor="#26408B" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="ntNavOrbSideFill" cx="38%" cy="46%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="66%" stopColor="#E6EEFE" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#BCD0FD" stopOpacity="0.26" />
        </radialGradient>
        <linearGradient
          id="ntNavOrbSideStroke"
          x1="0%"
          y1="20%"
          x2="100%"
          y2="85%"
        >
          <stop offset="0%" stopColor="#1E3068" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#4169E1" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.02" />
        </linearGradient>

        <linearGradient id="ntNavOrbsFadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
          <stop offset="18%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="98%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="ntNavOrbsMask">
          <rect
            x="0"
            y="0"
            width="1440"
            height="900"
            fill="url(#ntNavOrbsFadeGrad)"
          />
        </mask>
      </defs>

      <g mask="url(#ntNavOrbsMask)">
        {/* Soft upper-right translucent sphere echoing Why Us */}
        <circle
          cx="1110"
          cy="260"
          r="295"
          fill="url(#ntNavOrbTopFill)"
          stroke="url(#ntNavOrbTopStroke)"
          strokeWidth="1.2"
        />

        {/* Far-right upper secondary glass lens */}
        <circle
          cx="1375"
          cy="140"
          r="240"
          fill="url(#ntNavOrbSideFill)"
          stroke="url(#ntNavOrbSideStroke)"
          strokeWidth="1.1"
        />

        {/* Subtle lower-right lens anchor balancing the bottom empty area */}
        <circle
          cx="1245"
          cy="760"
          r="210"
          fill="url(#ntNavOrbSideFill)"
          stroke="url(#ntNavOrbTopStroke)"
          strokeWidth="1.05"
          opacity="0.7"
        />
      </g>
    </svg>
  );
}
