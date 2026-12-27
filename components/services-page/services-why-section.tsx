import { SERVICES_WHY_PRINCIPLES } from "@/lib/services-page";
import { ServicesSectionHeader } from "./services-section-header";
import { ServicesWhyPrincipleItem } from "./services-why-principle-item";

export function ServicesWhySection() {
  return (
    <section
      id="why-nutone"
      data-services-section=""
      aria-labelledby="services-why-heading"
      className="relative w-full overflow-x-clip border-t border-navy/8 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:items-start lg:gap-16 xl:gap-20">
        <div className="lg:sticky lg:top-28">
          <ServicesSectionHeader
            headingId="services-why-heading"
            eyebrow="Why NUTONE"
            titlePrefix="More Than Just"
            titleAccent="Development."
            subtitle="Design thinking, engineering precision, and honest communication — working together so the final product serves your business well beyond launch."
          />

          <p
            data-services-reveal=""
            className="mt-6 font-display text-[13.5px] font-semibold uppercase tracking-[0.08em] text-navy/60"
          >
            A New Tone to Your Ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-12">
          {SERVICES_WHY_PRINCIPLES.map((principle) => (
            <ServicesWhyPrincipleItem
              key={principle.id}
              principle={principle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
