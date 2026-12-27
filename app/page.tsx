import type { Metadata } from "next";
import { AboutSection } from "@/components/about/about-section";
import { ApproachProcessSection } from "@/components/approach-process/approach-process-section";
import { FinalCtaSection } from "@/components/final-cta/final-cta-section";
import { HeroSection } from "@/components/hero/hero-section";
import { ServicesSection } from "@/components/services/services-section";
import { WhyUsSection } from "@/components/why-us/why-us-section";
import { WorkShowcaseSection } from "@/components/work-showcase/work-showcase-section";
import {
  SITE_DESCRIPTION,
  SITE_TITLE,
  buildHomeJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  isHome: true,
});

export default function Home() {
  const jsonLd = buildHomeJsonLd();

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
      <div className="relative w-full overflow-x-clip bg-transparent">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WorkShowcaseSection />
        <ApproachProcessSection />
        <WhyUsSection />
        <FinalCtaSection />
      </div>
    </main>
  );
}
