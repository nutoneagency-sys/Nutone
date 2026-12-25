import { SERVICES } from "@/lib/services";
import { ServicesCta } from "./services-cta";
import { ServicesGlassOrbs } from "./services-glass-orbs";
import { ServicesGrid } from "./services-grid";
import { ServicesHeader } from "./services-header";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative flex w-full flex-col bg-transparent pb-20 pt-24 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <ServicesGlassOrbs />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-8 xl:px-10">
        <ServicesHeader />
        <ServicesGrid services={SERVICES} />
        <ServicesCta />
      </div>
    </section>
  );
}
