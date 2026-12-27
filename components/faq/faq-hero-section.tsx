import { FaqHeroContent } from "./faq-hero-content";
import { FaqHeroVisual } from "./faq-hero-visual";

/**
 * Distinct asymmetric split hero for /faq — pairs left-aligned editorial copy
 * with a bespoke 3D crystal frequency sculpture, separated from the centered
 * silk-wave heroes used on Home and Pricing.
 */
export function FaqHeroSection() {
  return (
    <section
      id="faq-hero"
      aria-labelledby="faq-hero-heading"
      className="relative flex min-h-[78dvh] w-full flex-col justify-center overflow-x-clip bg-transparent px-5 pb-14 pt-28 sm:min-h-[80dvh] sm:px-8 sm:pb-20 sm:pt-32 lg:min-h-[84dvh] lg:px-14 lg:pb-24 lg:pt-32 xl:px-16"
    >
      {/* Subtle diagonal soft canvas sheen unique to /faq hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -right-[8%] top-[8%] h-[78%] w-[58%] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at 55% 48%, rgba(65, 105, 225, 0.11) 0%, rgba(186, 206, 253, 0.08) 54%, transparent 80%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-navy/10 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
        <FaqHeroContent />
        <FaqHeroVisual />
      </div>
    </section>
  );
}
