import type { Metadata } from "next";
import { ServicesApproachSection } from "@/components/services-page/services-approach-section";
import { ServicesCapabilitiesSection } from "@/components/services-page/services-capabilities-section";
import { ServicesDetailSection } from "@/components/services-page/services-detail-section";
import { ServicesFaqSection } from "@/components/services-page/services-faq-section";
import { ServicesFinalCtaSection } from "@/components/services-page/services-final-cta-section";
import { ServicesHeroSection } from "@/components/services-page/services-hero-section";
import { ServicesModalProvider } from "@/components/services-page/services-modal-context";
import { ServicesOverviewSection } from "@/components/services-page/services-overview-section";
import { ServicesPricingDirectionSection } from "@/components/services-page/services-pricing-direction-section";
import { ServicesScrollMotion } from "@/components/services-page/services-scroll-motion";
import { ServicesWhySection } from "@/components/services-page/services-why-section";
import { ServicesWorkSection } from "@/components/services-page/services-work-section";
import {
  SERVICES_PAGE_DESCRIPTION,
  SERVICES_PAGE_TITLE,
  buildPageMetadata,
  buildServicesJsonLd,
  serializeJsonLd,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/services",
  title: SERVICES_PAGE_TITLE,
  description: SERVICES_PAGE_DESCRIPTION,
});

export default function ServicesPage() {
  const jsonLd = buildServicesJsonLd();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex min-h-dvh w-full flex-1 flex-col outline-none"
    >
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(jsonLd),
          }}
        />
      ) : null}
      <ServicesModalProvider>
        <ServicesScrollMotion>
          <ServicesHeroSection />
          <ServicesOverviewSection />
          <ServicesDetailSection />
          <ServicesCapabilitiesSection />
          <ServicesApproachSection />
          <ServicesWhySection />
          <ServicesWorkSection />
          <ServicesPricingDirectionSection />
          <ServicesFaqSection />
          <ServicesFinalCtaSection />
        </ServicesScrollMotion>
      </ServicesModalProvider>
    </main>
  );
}
