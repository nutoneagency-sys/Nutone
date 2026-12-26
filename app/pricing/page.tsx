import type { Metadata } from "next";
import { AddonsSection } from "@/components/pricing/addons/addons-section";
import { PricingFaqSection } from "@/components/pricing/faq/pricing-faq-section";
import { PricingFinalCtaSection } from "@/components/pricing/final-cta/pricing-final-cta-section";
import { PricingHeroSection } from "@/components/pricing/hero/pricing-hero-section";
import { MonthlyCareSection } from "@/components/pricing/monthly-care/monthly-care-section";
import { PaymentStructureSection } from "@/components/pricing/payment-structure/payment-structure-section";
import { PricingModalProvider } from "@/components/pricing/pricing-modal-context";
import { PricingPrinciplesSection } from "@/components/pricing/pricing-principles/pricing-principles-section";
import { PricingScrollMotion } from "@/components/pricing/pricing-scroll-motion";
import { ProjectPricingSection } from "@/components/pricing/project-pricing/project-pricing-section";
import { WhatsIncludedSection } from "@/components/pricing/whats-included/whats-included-section";
import {
  BASE_OPEN_GRAPH,
  BASE_TWITTER,
  PRICING_PAGE_DESCRIPTION,
  PRICING_PAGE_TITLE,
  SITE_NAME,
  buildPricingJsonLd,
  serializeJsonLd,
} from "@/lib/site";

export const metadata: Metadata = {
  title: PRICING_PAGE_TITLE,
  description: PRICING_PAGE_DESCRIPTION,
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `${PRICING_PAGE_TITLE} | ${SITE_NAME}`,
    description: PRICING_PAGE_DESCRIPTION,
    url: "/pricing",
  },
  twitter: {
    ...BASE_TWITTER,
    title: `${PRICING_PAGE_TITLE} | ${SITE_NAME}`,
    description: PRICING_PAGE_DESCRIPTION,
  },
};

export default function PricingPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex min-h-dvh w-full flex-1 flex-col outline-none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildPricingJsonLd()),
        }}
      />
      <PricingModalProvider>
        <PricingScrollMotion>
          <PricingHeroSection />
          <ProjectPricingSection />
          <WhatsIncludedSection />
          <AddonsSection />
          <MonthlyCareSection />
          <PaymentStructureSection />
          <PricingPrinciplesSection />
          <PricingFaqSection />
          <PricingFinalCtaSection />
        </PricingScrollMotion>
      </PricingModalProvider>
    </main>
  );
}
