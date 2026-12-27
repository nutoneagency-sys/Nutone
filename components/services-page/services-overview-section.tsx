import { SERVICE_OVERVIEW_CATEGORIES } from "@/lib/services-page";
import { ServicesOverviewRow } from "./services-overview-row";
import { ServicesSectionHeader } from "./services-section-header";

export function ServicesOverviewSection() {
  return (
    <section
      id="services-overview"
      data-services-section=""
      aria-labelledby="services-overview-heading"
      className="relative w-full overflow-x-clip px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28 xl:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:items-start lg:gap-14 xl:gap-20">
        <div className="lg:sticky lg:top-28">
          <ServicesSectionHeader
            headingId="services-overview-heading"
            eyebrow="Overview"
            titlePrefix="What We"
            titleAccent="Do."
            subtitle="Four focused disciplines covering everything from brand websites and online stores to custom digital products and operational systems."
          />

          <p
            data-services-reveal=""
            className="mt-6 max-w-[34ch] border-l border-signal-blue/40 pl-4 text-[13.5px] font-medium leading-[1.6] text-ink-muted"
          >
            Select any category to jump straight to its detailed solutions,
            capabilities, and ideal use cases below.
          </p>
        </div>

        <ol className="flex flex-col">
          {SERVICE_OVERVIEW_CATEGORIES.map((category) => (
            <ServicesOverviewRow key={category.id} category={category} />
          ))}
        </ol>
      </div>
    </section>
  );
}
