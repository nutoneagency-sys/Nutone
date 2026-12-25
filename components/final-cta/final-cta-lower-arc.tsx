export function FinalCtaLowerArc() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 z-[2] w-[260px] sm:w-[420px] lg:w-[53%] lg:max-w-[760px]"
      style={{
        maskImage:
          "linear-gradient(to bottom, black 0%, black 48%, rgba(0,0,0,0.52) 70%, rgba(0,0,0,0.12) 88%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 0%, black 48%, rgba(0,0,0,0.52) 70%, rgba(0,0,0,0.12) 88%, transparent 100%)",
      }}
    >
      <svg
        viewBox="0 0 760 440"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient
            id="ntFinalCtaLowerLine"
            x1="0%"
            y1="15%"
            x2="82%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#6B8EF0" stopOpacity="0.22" />
            <stop offset="46%" stopColor="#4169E1" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#6B8EF0" stopOpacity="0.26" />
          </linearGradient>

          <radialGradient
            id="ntFinalCtaLowerDome"
            cx="24%"
            cy="88%"
            r="78%"
            fx="22%"
            fy="92%"
          >
            <stop offset="0%" stopColor="#9AB9FB" stopOpacity="0.44" />
            <stop offset="52%" stopColor="#C2D5FD" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#E6EEFE" stopOpacity="0.06" />
          </radialGradient>
        </defs>

        {/* Soft translucent periwinkle dome sweeping up from bottom-left */}
        <path
          d="M -20 445 L -20 205 C 125 162, 340 245, 445 445 Z"
          fill="url(#ntFinalCtaLowerDome)"
        />

        {/* Delicate outer sweeping hairline framing the bottom-left corner */}
        <path
          data-final-cta-lower-arc=""
          d="M -20 164 C 195 152, 415 215, 558 445"
          fill="none"
          stroke="url(#ntFinalCtaLowerLine)"
          strokeWidth="1.35"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
