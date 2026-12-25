import { cn } from "@/lib/cn";

export function LinePatternGraphic({ className }: { className?: string }) {
  const lines = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 220 180"
      className={cn("h-full w-full", className)}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ntLineBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5F8FE" />
          <stop offset="100%" stopColor="#E6EEFD" />
        </linearGradient>
        <linearGradient id="ntContour" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#4169E1" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#4169E1" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <rect width="220" height="180" fill="url(#ntLineBg)" />
      {lines.map((i) => {
        const y = -10 + i * 15;
        return (
          <path
            key={i}
            d={`M -20 ${y + 24} C 45 ${y - 26}, 100 ${y + 42}, 155 ${y - 8} C 185 ${y - 32}, 215 ${y + 16}, 245 ${y - 6}`}
            fill="none"
            stroke="url(#ntContour)"
            strokeWidth={i % 3 === 0 ? "1.35" : "0.95"}
          />
        );
      })}
    </svg>
  );
}
