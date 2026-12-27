import { ServicesHeroContent } from "./services-hero-content";
import { ServicesHeroRail } from "./services-hero-rail";
import { ServicesHeroVisual } from "./services-hero-visual";

export function ServicesHeroSection() {
  return (
    <section
      id="services-hero"
      aria-labelledby="services-hero-heading"
      className="relative flex min-h-[82dvh] w-full flex-col justify-between overflow-x-clip bg-transparent px-5 pb-12 pt-28 sm:px-8 sm:pb-14 sm:pt-32 lg:min-h-[88dvh] lg:px-14 lg:pb-16 lg:pt-32 xl:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -right-[10%] top-[4%] h-[78%] w-[56%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 55% 45%, rgba(65, 105, 225, 0.12) 0%, rgba(186, 206, 253, 0.08) 52%, transparent 78%)",
          }}
        />
        <div
          className="absolute -left-[8%] bottom-[12%] h-[48%] w-[36%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 40% 50%, rgba(168, 196, 252, 0.14) 0%, transparent 72%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-12 xl:gap-16">
        <ServicesHeroContent />
        <ServicesHeroVisual />
      </div>

      <ServicesHeroRail />
    </section>
  );
}
