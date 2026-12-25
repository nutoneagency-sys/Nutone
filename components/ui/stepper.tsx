"use client";

import { cn } from "@/lib/cn";

export interface StepItem {
  label: string;
  id?: string;
}

export interface StepperProps {
  steps: StepItem[];
  currentStep: number; // 1-indexed
  onStepChange?: (step: number) => void;
  className?: string;
}

export function Stepper({
  steps,
  currentStep,
  onStepChange,
  className,
}: StepperProps) {
  return (
    <ol className={cn("flex w-full items-start justify-between gap-2", className)}>
      {steps.map((step, idx) => {
        const stepNum = idx + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;
        const isLast = idx === steps.length - 1;

        return (
          <li
            key={step.id ?? step.label}
            className={cn("relative flex flex-1 flex-col items-center")}
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-[calc(50%+16px)] right-[calc(-50%+16px)] top-[13px] h-[1.5px] transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)]",
                  isCompleted ? "bg-signal-blue/60" : "bg-[var(--color-border-subtle)]"
                )}
              />
            )}
            <button
              type="button"
              onClick={() => onStepChange?.(stepNum)}
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "nt-focus-ring relative z-10 flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold transition-[color,background-color,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] cursor-pointer",
                isActive
                  ? "bg-signal-blue text-white shadow-[var(--glow-signal-sm)]"
                  : isCompleted
                  ? "bg-signal-blue-100 text-signal-blue-700 border border-signal-blue/30"
                  : "bg-white/90 text-navy border border-[var(--color-border-default)] hover:border-signal-blue/60"
              )}
            >
              {stepNum}
            </button>
            <span
              className={cn(
                "mt-1.5 text-center text-[11px] font-medium whitespace-nowrap transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)]",
                isActive ? "text-navy" : "text-ink-secondary"
              )}
            >
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
