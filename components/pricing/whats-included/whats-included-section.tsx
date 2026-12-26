import { AboutDivider } from "@/components/about/about-divider";
import { WHATS_INCLUDED } from "@/lib/pricing";
import { PricingSectionHeader } from "../pricing-section-header";
import { WhatsIncludedCallout } from "./whats-included-callout";
import { WhatsIncludedGrid } from "./whats-included-grid";

export function WhatsIncludedSection() {
  return (
    <section
      id="whats-included"
      data-pricing-section=""
      aria-labelledby="whats-included-heading"
      className="relative w-full scroll-mt-10 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_auto_minmax(0,1.08fr)] lg:gap-12 xl:gap-16">
        <div className="flex flex-col items-start">
          <PricingSectionHeader
            headingId="whats-included-heading"
            eyebrow={WHATS_INCLUDED.eyebrow}
            titlePrefix={WHATS_INCLUDED.titlePrefix}
            titleAccent={WHATS_INCLUDED.titleAccent}
            subtitle={WHATS_INCLUDED.subtitle}
            align="left"
          />

          <WhatsIncludedCallout
            label={WHATS_INCLUDED.importantLabel}
            message={WHATS_INCLUDED.importantNote}
          />
        </div>

        <AboutDivider />

        <WhatsIncludedGrid items={WHATS_INCLUDED.items} />
      </div>
    </section>
  );
}
