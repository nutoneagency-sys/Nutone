import { ArrowRight, Clock } from "lucide-react";
import Image from "next/image";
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
      data-pricing-reveal=""
      className={cn(
        "group/card relative flex h-full flex-col overflow-hidden !rounded-[26px] p-7 sm:p-8",
        isGrowth
          ? "!border-[rgba(99,133,237,0.58)] !bg-[linear-gradient(155deg,rgba(255,255,255,0.92)_0%,rgba(229,238,254,0.88)_60%,rgba(209,224,253,0.76)_100%)] shadow-[0_24px_54px_-18px_rgba(37,99,235,0.28),inset_0_1px_0_rgba(255,255,255,1)]"
          : "!border-[rgba(206,220,250,0.82)] !bg-white/70 shadow-[0_14px_34px_-16px_rgba(36,68,162,0.14),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-[var(--blur-glass-md)]",
      )}
    >
      {isGrowth && (
        <Image
          src="/design-system/wave-deep-blue.jpg"
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          aria-hidden="true"
          className="pointer-events-none object-cover object-bottom opacity-[0.11] mix-blend-multiply transition-transform duration-700 ease-[var(--ease-frequency)] group-hover/card:scale-[1.04]"
        />
      )}

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-[23px] font-semibold tracking-[-0.022em] text-navy">
            {plan.name}
          </h3>
          <span className="font-sans text-[12.5px] font-semibold tracking-[0.06em] text-signal-blue tabular-nums">
            {plan.index}
          </span>
        </div>

        <div className="mt-7 flex items-baseline gap-1.5">
          <span className="font-display text-[clamp(2.65rem,4.1vw,3.4rem)] font-semibold leading-none tracking-[-0.036em] text-navy tabular-nums">
            {plan.price}
          </span>
          <span className="text-[15.5px] font-medium text-ink-muted">
            {plan.cadence}
          </span>
        </div>

        <div className="mt-7 border-t border-navy/10 pt-5">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-navy">
              <Clock
                size={16}
                strokeWidth={1.9}
                aria-hidden="true"
                className="text-signal-blue"
              />
              <span className="font-display text-[17px] font-semibold tabular-nums">
                {plan.hoursDisplay}
              </span>
            </div>
            <span className="text-[13px] font-medium text-ink-secondary">
              {plan.hoursLabel}
            </span>
          </div>

          <LinearProgress
            value={ratio}
            showValue={false}
            label={`${plan.name} monthly allocation: ${plan.hoursDisplay}`}
            className="mt-3.5"
          />
        </div>

        <div className="mt-auto pt-8">
          <PricingModalTrigger
            variant={isGrowth ? "primary" : "secondary"}
            size="lg"
            fullWidth
            aria-label={`Inquire about the ${plan.name} Monthly Care plan`}
            rightIcon={
              <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
            }
            className="group/btn h-12 px-5"
          >
            Inquire About {plan.name}
          </PricingModalTrigger>
        </div>
      </div>
    </Card>
  );
}
