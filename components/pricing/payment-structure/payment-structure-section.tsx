import { PAYMENT_STRUCTURE } from "@/lib/pricing";
import { PricingSectionHeader } from "../pricing-section-header";
import { PaymentStructureNote } from "./payment-structure-note";
import { PaymentStructureTimeline } from "./payment-structure-timeline";

export function PaymentStructureSection() {
  return (
    <section
      id="payment-structure"
      data-pricing-section=""
      aria-labelledby="payment-structure-heading"
      className="relative w-full scroll-mt-10 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <PricingSectionHeader
          headingId="payment-structure-heading"
          eyebrow={PAYMENT_STRUCTURE.eyebrow}
          titlePrefix={PAYMENT_STRUCTURE.titlePrefix}
          titleAccent={PAYMENT_STRUCTURE.titleAccent}
          subtitle={PAYMENT_STRUCTURE.subtitle}
        />

        <div className="mt-14 sm:mt-16">
          <PaymentStructureTimeline milestones={PAYMENT_STRUCTURE.milestones} />
          <PaymentStructureNote note={PAYMENT_STRUCTURE.note} />
        </div>
      </div>
    </section>
  );
}
