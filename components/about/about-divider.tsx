import { StatusDot } from "@/components/ui";

export function AboutDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full items-center justify-center py-2 lg:h-full lg:min-h-[280px] lg:w-6 lg:flex-col lg:py-0"
    >
      <span className="h-px w-full bg-gradient-to-r from-transparent via-signal-blue/55 to-transparent lg:h-full lg:w-px lg:bg-gradient-to-b" />
      <span className="absolute flex items-center justify-center rounded-full shadow-[var(--glow-signal-dot)]">
        <StatusDot tone="active" halo />
      </span>
    </div>
  );
}
