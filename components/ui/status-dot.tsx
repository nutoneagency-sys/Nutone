import { cn } from "@/lib/cn";

export type StatusTone =
  | "active"
  | "online"
  | "live"
  | "in-progress"
  | "completed"
  | "warning"
  | "error"
  | "inactive";

export interface StatusDotProps {
  tone?: StatusTone;
  label?: string;
  halo?: boolean;
  className?: string;
}

const DOT_COLOR_MAP: Record<StatusTone, string> = {
  active: "bg-signal-blue",
  online: "bg-success",
  live: "bg-success",
  "in-progress": "bg-signal-blue",
  completed: "bg-completed",
  warning: "bg-warning",
  error: "bg-error",
  inactive: "bg-silver",
};

const DOT_TEXT_MAP: Record<StatusTone, string> = {
  active: "text-navy",
  online: "text-ink-secondary",
  live: "text-success-text",
  "in-progress": "text-signal-blue-600",
  completed: "text-completed",
  warning: "text-warning-text",
  error: "text-error-text",
  inactive: "text-ink-muted",
};

const DOT_HALO_MAP: Partial<Record<StatusTone, string>> = {
  online: "shadow-[var(--glow-success-dot)]",
  live: "shadow-[0_0_0_3px_rgba(22,163,74,0.16)]",
  active: "shadow-[0_0_0_3px_rgba(65,105,225,0.18)]",
  "in-progress": "shadow-[0_0_0_3px_rgba(65,105,225,0.16)]",
  completed: "shadow-[0_0_0_3px_rgba(124,58,237,0.16)]",
};

export function StatusDot({
  tone = "active",
  label,
  halo = false,
  className,
}: StatusDotProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[12.5px] font-medium whitespace-nowrap",
        DOT_TEXT_MAP[tone],
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-2 w-2 rounded-full shrink-0",
          DOT_COLOR_MAP[tone],
          halo && DOT_HALO_MAP[tone]
        )}
      />
      {label && <span>{label}</span>}
    </span>
  );
}
