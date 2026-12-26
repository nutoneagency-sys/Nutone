import { PRICING_PRINCIPLES } from "@/lib/pricing";
import { PricingSectionHeader } from "../pricing-section-header";
import { PricingPrinciplesList } from "./pricing-principles-list";
import { PricingShopifyClarification } from "./pricing-shopify-clarification";

export function PricingPrinciplesSection() {
  return (
    <section
      id="pricing-principles"
      data-pricing-section=""
      aria-labelledby="pricing-principles-heading"
      className="relative w-full scroll-mt-10 overflow-x-clip px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <PricingSectionHeader
          headingId="pricing-principles-heading"
          eyebrow={PRICING_PRINCIPLES.eyebrow}
          titlePrefix={PRICING_PRINCIPLES.titlePrefix}
          titleAccent={PRICING_PRINCIPLES.titleAccent}
          subtitle={PRICING_PRINCIPLES.subtitle}
          align="left"
        />

        <div className="mt-10 max-w-[980px] sm:mt-12">
          <PricingPrinciplesList principles={PRICING_PRINCIPLES.principles} />
          <PricingShopifyClarification
            id="third-party-costs"
            tone="warning"
            label={PRICING_PRINCIPLES.thirdPartyNoteLabel}
            message={PRICING_PRINCIPLES.thirdPartyNote}
          />
        </div>
      </div>
    </section>
  );
}
