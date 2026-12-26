import { WhyUsAmbientLights } from "@/components/why-us/why-us-ambient-lights";
import { WhyUsGlassOrbs } from "@/components/why-us/why-us-glass-orbs";
import { WhyUsWaveVideo } from "@/components/why-us/why-us-wave-video";
import { MONTHLY_CARE } from "@/lib/pricing";
import { PricingSectionHeader } from "../pricing-section-header";
import { MonthlyCarePlanCard } from "./monthly-care-plan-card";
import { MonthlyCareScopePanel } from "./monthly-care-scope-panel";

export function MonthlyCareSection() {
  return (
    <section
      id="monthly-care"
      data-pricing-section=""
      aria-labelledby="monthly-care-heading"
      className="relative w-full scroll-mt-10 overflow-hidden bg-transparent px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      {/* Signature homepage WhyUs luminous silk wave backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <WhyUsAmbientLights />
        <WhyUsGlassOrbs />
        <WhyUsWaveVideo />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <PricingSectionHeader
          headingId="monthly-care-heading"
          eyebrow={MONTHLY_CARE.eyebrow}
          titlePrefix={MONTHLY_CARE.titlePrefix}
          titleAccent={MONTHLY_CARE.titleAccent}
          subtitle={MONTHLY_CARE.subtitle}
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-3 lg:gap-6">
          {MONTHLY_CARE.plans.map((plan) => (
            <MonthlyCarePlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <MonthlyCareScopePanel
          includedHeading={MONTHLY_CARE.includedHeading}
          included={MONTHLY_CARE.included}
          notIncludedHeading={MONTHLY_CARE.notIncludedHeading}
          notIncluded={MONTHLY_CARE.notIncluded}
        />
      </div>
    </section>
  );
}
