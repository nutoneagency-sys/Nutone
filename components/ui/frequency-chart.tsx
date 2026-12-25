import { cn } from "@/lib/cn";

export function FrequencyChart({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-[54px] w-full", className)}>
      <svg
        viewBox="0 0 320 64"
        className="h-full w-full overflow-visible"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ntFreqFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-signal-blue)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--color-signal-blue)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ntFreqStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--color-signal-blue-300)" />
            <stop offset="45%" stopColor="var(--color-signal-blue)" />
            <stop offset="100%" stopColor="var(--color-signal-blue-400)" />
          </linearGradient>
        </defs>
        <path
          d="M 2 48 C 20 50, 32 42, 48 36 C 64 30, 74 20, 88 26 C 102 32, 114 48, 130 40 C 146 32, 158 10, 174 14 C 190 18, 202 52, 224 50 C 246 48, 260 34, 276 26 C 292 18, 304 16, 318 14 L 318 62 L 2 62 Z"
          fill="url(#ntFreqFill)"
        />
        <path
          d="M 2 48 C 20 50, 32 42, 48 36 C 64 30, 74 20, 88 26 C 102 32, 114 48, 130 40 C 146 32, 158 10, 174 14 C 190 18, 202 52, 224 50 C 246 48, 260 34, 276 26 C 292 18, 304 16, 318 14"
          fill="none"
          stroke="url(#ntFreqStroke)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="272" cy="28" r="8" fill="var(--color-signal-blue)" fillOpacity="0.16" />
        <circle cx="272" cy="28" r="3.6" fill="var(--color-signal-blue)" />
      </svg>
    </div>
  );
}
