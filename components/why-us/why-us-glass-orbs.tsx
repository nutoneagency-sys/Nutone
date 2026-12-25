export function WhyUsGlassOrbs() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 860"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full opacity-50"
    >
      <defs>
        <radialGradient id="ntWhyUsOrbTopFill" cx="42%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.40" />
          <stop offset="68%" stopColor="#EAF1FE" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#C3D5FD" stopOpacity="0.28" />
        </radialGradient>
        <linearGradient
          id="ntWhyUsOrbTopStroke"
          x1="0%"
          y1="0%"
          x2="86%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.22" />
          <stop offset="56%" stopColor="#26408B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="ntWhyUsOrbSideFill" cx="38%" cy="46%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="66%" stopColor="#E6EEFE" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#BCD0FD" stopOpacity="0.24" />
        </radialGradient>
        <linearGradient
          id="ntWhyUsOrbSideStroke"
          x1="0%"
          y1="20%"
          x2="100%"
          y2="85%"
        >
          <stop offset="0%" stopColor="#1E3068" stopOpacity="0.20" />
          <stop offset="55%" stopColor="#4169E1" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.02" />
        </linearGradient>

        <linearGradient id="ntWhyUsOrbsFadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="16%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="76%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="94%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="ntWhyUsOrbsMask">
          <rect
            x="0"
            y="0"
            width="1440"
            height="860"
            fill="url(#ntWhyUsOrbsFadeGrad)"
          />
        </mask>
      </defs>

      <g mask="url(#ntWhyUsOrbsMask)">
        {/* Soft upper-right translucent sphere echoing the mockup background */}
        <circle
          cx="1115"
          cy="225"
          r="290"
          fill="url(#ntWhyUsOrbTopFill)"
          stroke="url(#ntWhyUsOrbTopStroke)"
          strokeWidth="1.15"
        />

        {/* Far-right upper secondary glass lens */}
        <circle
          cx="1370"
          cy="110"
          r="235"
          fill="url(#ntWhyUsOrbSideFill)"
          stroke="url(#ntWhyUsOrbSideStroke)"
          strokeWidth="1.05"
        />
      </g>
    </svg>
  );
}
