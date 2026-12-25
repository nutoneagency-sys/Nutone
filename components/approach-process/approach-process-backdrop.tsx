export function ApproachProcessBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 1600"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-75"
    >
      <defs>
        <radialGradient id="ntProcessOrbTopRight" cx="35%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="68%" stopColor="#E6EEFE" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#C1D4FD" stopOpacity="0.24" />
        </radialGradient>
        <radialGradient id="ntProcessOrbBottomLeft" cx="62%" cy="48%" r="66%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="66%" stopColor="#E3ECFE" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#B8CEFD" stopOpacity="0.26" />
        </radialGradient>
        <linearGradient id="ntProcessArcFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="10%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="90%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="ntProcessBackdropMask">
          <rect
            x="0"
            y="0"
            width="1440"
            height="1600"
            fill="url(#ntProcessArcFade)"
          />
        </mask>
      </defs>

      <g mask="url(#ntProcessBackdropMask)">
        <circle
          cx="1340"
          cy="140"
          r="340"
          fill="url(#ntProcessOrbTopRight)"
          stroke="rgba(65,105,225,0.14)"
          strokeWidth="1.2"
        />
        <circle
          cx="1260"
          cy="110"
          r="210"
          fill="none"
          stroke="rgba(65,105,225,0.10)"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="1420"
          r="420"
          fill="url(#ntProcessOrbBottomLeft)"
          stroke="rgba(65,105,225,0.12)"
          strokeWidth="1.2"
        />
        <circle
          cx="1420"
          cy="1540"
          r="310"
          fill="url(#ntProcessOrbTopRight)"
          stroke="rgba(65,105,225,0.10)"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
