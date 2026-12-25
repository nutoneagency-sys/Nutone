export interface ProcessConnectorSegment {
  id: string;
  d: string;
  harmonicD: string;
  isForward: boolean;
}

export interface TailPathSpec {
  d: string;
  harmonicD: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface ApproachProcessConnectorLayerProps {
  width: number;
  height: number;
  segments: ProcessConnectorSegment[];
  tailPath: TailPathSpec | null;
}

export function ApproachProcessConnectorLayer({
  width,
  height,
  segments,
  tailPath,
}: ApproachProcessConnectorLayerProps) {
  if (width <= 0 || height <= 0 || segments.length === 0) {
    return null;
  }

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="pointer-events-none absolute inset-0 z-0 overflow-visible"
    >
      <defs>
        <linearGradient
          id="ntProcessForwardGrad"
          x1="0"
          y1="0"
          x2={width}
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="12%" stopColor="#94B3FA" />
          <stop offset="48%" stopColor="#5D84F1" />
          <stop offset="62%" stopColor="#4169E1" />
        </linearGradient>

        <linearGradient
          id="ntProcessReturnGrad"
          x1={width}
          y1="0"
          x2="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="38%" stopColor="#4169E1" />
          <stop offset="56%" stopColor="#5D84F1" />
          <stop offset="88%" stopColor="#94B3FA" />
        </linearGradient>

        <linearGradient
          id="ntProcessVerticalGrad"
          x1="0"
          y1="0"
          x2="0"
          y2={height}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7C9EF6" />
          <stop offset="50%" stopColor="#4169E1" />
          <stop offset="100%" stopColor="#3156C5" />
        </linearGradient>

        {tailPath && (
          <linearGradient
            id="ntProcessTailGrad"
            x1={tailPath.x1}
            y1={tailPath.y1}
            x2={tailPath.x2}
            y2={tailPath.y2}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#4169E1" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#6D91F2" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#A9C1F9" stopOpacity="0" />
          </linearGradient>
        )}
      </defs>

      {/* Subtle dissipating frequency tail resolving down the center spine toward the CTA */}
      {tailPath && (
        <>
          <path
            d={tailPath.harmonicD}
            fill="none"
            stroke="url(#ntProcessTailGrad)"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d={tailPath.d}
            fill="none"
            stroke="url(#ntProcessTailGrad)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Whisper-faint base frequency guide tracks showing the harmonic path ahead */}
      {segments.map((segment) => (
        <path
          key={`track-${segment.id}`}
          d={segment.d}
          fill="none"
          stroke="rgba(65, 105, 225, 0.13)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      ))}

      {/* Scroll-drawn secondary harmonic echo contour (standing-wave resonance) */}
      {segments.map((segment, index) => (
        <path
          key={`harmonic-${segment.id}`}
          data-process-segment-stroke={index}
          d={segment.harmonicD}
          fill="none"
          stroke={
            width < 640
              ? "url(#ntProcessVerticalGrad)"
              : segment.isForward
                ? "url(#ntProcessForwardGrad)"
                : "url(#ntProcessReturnGrad)"
          }
          strokeWidth="1.2"
          strokeOpacity="0.42"
          strokeLinecap="round"
        />
      ))}

      {/* Scroll-drawn soft glow halos synced with the primary frequency wave */}
      {segments.map((segment, index) => (
        <path
          key={`halo-${segment.id}`}
          data-process-segment-stroke={index}
          d={segment.d}
          fill="none"
          stroke="rgba(65, 105, 225, 0.16)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      ))}

      {/* Scroll-drawn primary luminous frequency wave */}
      {segments.map((segment, index) => (
        <path
          key={`core-${segment.id}`}
          data-process-segment-stroke={index}
          d={segment.d}
          fill="none"
          stroke={
            width < 640
              ? "url(#ntProcessVerticalGrad)"
              : segment.isForward
                ? "url(#ntProcessForwardGrad)"
                : "url(#ntProcessReturnGrad)"
          }
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
