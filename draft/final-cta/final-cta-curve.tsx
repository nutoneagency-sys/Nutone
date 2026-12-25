export function FinalCtaCurve() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 920 610"
      className="pointer-events-none absolute -left-[113.1%] top-0 z-20 h-full w-[273.8%] overflow-visible"
    >
      <defs>
        <linearGradient
          id="ntFinalCtaCurvePrimary"
          x1="0%"
          y1="100%"
          x2="100%"
          y2="20%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0" />
          <stop offset="16%" stopColor="#4169E1" stopOpacity="0.52" />
          <stop offset="41.3%" stopColor="#1D56E8" stopOpacity="0.96" />
          <stop offset="86%" stopColor="#2563EB" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient
          id="ntFinalCtaCurveGhost"
          x1="0%"
          y1="100%"
          x2="100%"
          y2="40%"
        >
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0" />
          <stop offset="28%" stopColor="#6385ED" stopOpacity="0.24" />
          <stop offset="76%" stopColor="#4169E1" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Secondary soft diagonal contour beneath the primary frequency line */}
      <path
        data-final-cta-curve-secondary=""
        d="M -40 606 C 145 554, 340 492, 540 434 C 700 388, 825 322, 960 278"
        fill="none"
        stroke="url(#ntFinalCtaCurveGhost)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />

      {/* Primary sweeping curve passing directly through (380, 462) on the arch's left border */}
      <path
        data-final-cta-curve-primary=""
        d="M -90 584 C 102 544, 260 508, 380 462 C 518 409, 646 254, 955 190"
        fill="none"
        stroke="url(#ntFinalCtaCurvePrimary)"
        strokeWidth="1.75"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
