export function FooterBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.22) 16%, rgba(0,0,0,0.72) 32%, black 48%, black 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.22) 16%, rgba(0,0,0,0.72) 32%, black 48%, black 100%)",
      }}
    >
      {/* Subtle bottom atmospheric wash fading cleanly into the shared canvas */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to top, rgba(226, 236, 254, 0.34) 0%, rgba(238, 243, 252, 0.14) 48%, transparent 100%)",
        }}
      />

      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMin slice"
        className="relative h-full w-full"
      >
        <defs>
          <linearGradient
            id="ntFooterLeftArc"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#8EACF5" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#4169E1" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient
            id="ntFooterLeftWash"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#B8CEFD" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#E6EEFE" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="ntFooterRightRing"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#8EACF5" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#6385ED" stopOpacity="0.22" />
          </linearGradient>

          <linearGradient
            id="ntFooterRightWash"
            x1="100%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#BED2FE" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -40 -20 L 245 -20 C 195 95, 92 162, -40 168 Z"
          fill="url(#ntFooterLeftWash)"
          stroke="url(#ntFooterLeftArc)"
          strokeWidth="1.4"
        />

        <circle
          cx="1345"
          cy="-20"
          r="195"
          fill="none"
          stroke="url(#ntFooterRightRing)"
          strokeWidth="1.25"
        />

        <path
          d="M 1480 120 C 1390 120, 1320 170, 1278 242 C 1365 245, 1435 224, 1480 198 Z"
          fill="url(#ntFooterRightWash)"
          stroke="url(#ntFooterLeftArc)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
