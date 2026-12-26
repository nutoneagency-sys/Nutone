import { preload } from "react-dom";
import { HeroAmbientLights } from "@/components/hero/hero-ambient-lights";
import { HeroGlassOrbs } from "@/components/hero/hero-glass-orbs";
import { HeroWaveVideo } from "@/components/hero/hero-wave-video";
import { PricingHeroContent } from "./pricing-hero-content";
import { PricingHeroFrequencyVisual } from "./pricing-hero-frequency-visual";

export function PricingHeroSection() {
  preload("/media/hero-wave-poster.webp", {
    as: "image",
    type: "image/webp",
    fetchPriority: "high",
  });

  return (
    <section
      id="pricing-hero"
      aria-labelledby="pricing-hero-heading"
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-x-clip bg-transparent px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:px-14 lg:pb-20 lg:pt-28 xl:px-16"
    >
      {/* Signature homepage luminous silk frequency hero backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible"
      >
        <HeroAmbientLights />
        <HeroGlassOrbs />
        <HeroWaveVideo />
      </div>

      <PricingHeroContent />
      <PricingHeroFrequencyVisual />
    </section>
  );
}
