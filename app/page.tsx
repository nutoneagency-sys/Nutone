import { AboutSection } from "@/components/about/about-section";
import { ApproachProcessSection } from "@/components/approach-process/approach-process-section";
import { FinalCtaSection } from "@/components/final-cta/final-cta-section";
import { HeroSection } from "@/components/hero/hero-section";
import { ServicesSection } from "@/components/services/services-section";
import { WhyUsSection } from "@/components/why-us/why-us-section";
import { WorkShowcaseSection } from "@/components/work-showcase/work-showcase-section";
import { buildHomeJsonLd, serializeJsonLd } from "@/lib/site";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh w-full flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildHomeJsonLd()),
        }}
      />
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
