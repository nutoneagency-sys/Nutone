import { ArrowRight, Clock } from "lucide-react";
import Image from "next/image";
import { CheckMarkIcon } from "@/components/icons";
import { Card, LinearProgress } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { MonthlyCarePlan } from "@/lib/pricing";
import { PricingModalTrigger } from "../pricing-modal-trigger";

export interface MonthlyCarePlanCardProps {
  plan: MonthlyCarePlan;
}

export function MonthlyCarePlanCard({ plan }: MonthlyCarePlanCardProps) {
  const ratio = (plan.hours / plan.maxHours) * 100;
  const isGrowth = Boolean(plan.featured);

  return (
    <Card
      interactive
      surface={isGrowth ? "solid" : "glass"}
      data-pricing-reveal=""
      className={cn(
        "group/card relative flex h-full flex-col overflow-hidden !rounded-[26px] p-7 sm:p-8",
        isGrowth
          ? "!border-[rgba(99,133,237,0.45)] !bg-[#0B1638] shadow-[0_30px_68px_-18px_rgba(37,99,235,0.48),0_2px_10px_rgba(11,15,26,0.22),inset_0_1px_0_rgba(255,255,255,0.28)]"
          : "!border-[rgba(206,220,250,0.84)] !bg-white/80 shadow-[0_14px_34px_-16px_rgba(36,68,162,0.14),0_2px_8px_rgba(11,15,26,0.03),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-[var(--blur-glass-md)] hover:!border-[rgba(176,200,248,0.96)]",
      )}
    >
      {/* Signature NUTONE deep cobalt silk wave backdrop matching Enterprise / Portal */}
      {isGrowth && (
        <>
          <Image
            src="/design-system/wave-deep-blue.jpg"
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            aria-hidden="true"
            className="pointer-events-none object-cover object-center opacity-80 transition-transform duration-700 ease-[var(--ease-frequency)] group-hover/card:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(165deg,rgba(8,18,52,0.86)_0%,rgba(16,38,108,0.68)_48%,rgba(20,52,148,0.84)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(142,172,245,0.28)_0%,rgba(65,105,225,0.08)_50%,transparent_72%)]"
          />
        </>
      )}

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between gap-3">
          <h3
            className={cn(
              "font-display text-[23px] font-semibold tracking-[-0.022em]",
              isGrowth ? "text-white" : "text-navy",
            )}
          >
            {plan.name}
          </h3>
          <span
            className={cn(
              "font-sans text-[12.5px] font-semibold tracking-[0.06em] tabular-nums",
              isGrowth ? "text-signal-blue-200" : "text-signal-blue",
            )}
          >
            {plan.index}
          </span>
        </div>

        <div className="mt-7 flex items-baseline gap-1.5">
          <span
            className={cn(
              "font-display text-[clamp(2.65rem,4.1vw,3.4rem)] font-semibold leading-none tracking-[-0.036em] tabular-nums",
              isGrowth ? "text-white" : "text-navy",
            )}
          >
            {plan.price}
          </span>
          <span
            className={cn(
              "text-[15.5px] font-medium",
              isGrowth ? "text-white/65" : "text-ink-muted",
            )}
          >
            {plan.cadence}
          </span>
        </div>

        {/* Clean open hairline allocation row (no box-inside-box) */}
        <div
          className={cn(
            "mt-7 border-t pt-5",
            isGrowth ? "border-white/15" : "border-navy/10",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <div
              className={cn(
                "inline-flex items-center gap-2",
                isGrowth ? "text-white" : "text-navy",
              )}
            >
              <Clock
                size={16}
                strokeWidth={1.9}
                aria-hidden="true"
                className={isGrowth ? "text-signal-blue-200" : "text-signal-blue"}
              />
              <span className="font-display text-[17px] font-semibold tabular-nums">
                {plan.hoursDisplay}
              </span>
            </div>
            <span
              className={cn(
                "text-[13px] font-medium",
                isGrowth ? "text-white/70" : "text-ink-secondary",
              )}
            >
              {plan.hoursLabel}
            </span>
          </div>

          {isGrowth ? (
            <div
              role="progressbar"
              aria-valuenow={Math.round(ratio)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${plan.name} monthly allocation: ${plan.hoursDisplay}`}
              className="mt-3.5 h-[6px] w-full overflow-hidden rounded-[var(--radius-pill)] bg-white/18"
            >
              <div
                className="h-full rounded-[var(--radius-pill)] bg-[linear-gradient(90deg,#FFFFFF_0%,#B7CEFE_100%)] shadow-[0_0_12px_rgba(183,206,254,0.65)]"
                style={{ width: `${ratio}%` }}
              />
            </div>
          ) : (
            <LinearProgress
              value={ratio}
              showValue={false}
              label={`${plan.name} monthly allocation: ${plan.hoursDisplay}`}
              className="mt-3.5"
            />
          )}
        </div>

        {plan.highlights && plan.highlights.length > 0 && (
          <ul
            className={cn(
              "mt-6 flex flex-col gap-2.5 border-t pt-5",
              isGrowth ? "border-white/15" : "border-navy/10",
            )}
          >
            {plan.highlights.map((item) => (
              <li
                key={item}
                className={cn(
                  "flex items-start gap-2.5 text-[13.5px] font-medium leading-[1.45]",
                  isGrowth ? "text-white/88" : "text-ink-secondary",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full",
                    isGrowth
                      ? "bg-white/16 text-white ring-1 ring-white/25"
                      : "bg-signal-blue-100 text-signal-blue-700",
                  )}
                >
                  <CheckMarkIcon size={9.5} strokeWidth={2.8} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-8">
          <PricingModalTrigger
            variant={isGrowth ? "outline" : "secondary"}
            size="lg"
            fullWidth
            aria-label={`Inquire about the ${plan.name} Monthly Care plan`}
            rightIcon={
              <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
            }
            className={cn(
              "group/btn h-12 px-5",
              isGrowth &&
                "!border-white/95 !bg-white !text-navy shadow-[0_14px_30px_-10px_rgba(6,9,17,0.45)] hover:!bg-signal-blue-50 hover:!text-signal-blue-800 active:!bg-white",
            )}
          >
            Inquire About {plan.name}
          </PricingModalTrigger>
        </div>
      </div>
    </Card>
  );
}
