import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SERVICES_APPROACH_STAGES } from "@/lib/services-page";
import { ServicesApproachTimeline } from "./services-approach-timeline";
import { ServicesSectionHeader } from "./services-section-header";

export function ServicesApproachSection() {
  return (
    <section
      id="our-approach"
      data-services-section=""
      aria-labelledby="services-approach-heading"
      className="relative w-full overflow-x-clip px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <ServicesSectionHeader
            headingId="services-approach-heading"
            eyebrow="Our Approach"
            titlePrefix="From Idea to"
            titleAccent="Digital Experience."
            subtitle="Every engagement follows a clear six-stage path from initial discovery to structured delivery — keeping scope, decisions, and expectations aligned."
          />

          <div data-services-reveal="" className="shrink-0">
            <Link
              href="/#process"
              className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-6 text-[14px] font-medium text-white sm:h-12 sm:px-7 sm:text-[14.5px]"
            >
              <span>Explore Our Process</span>
              <ArrowRight
                size={16}
                strokeWidth={1.85}
                aria-hidden="true"
                className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        <ServicesApproachTimeline stages={SERVICES_APPROACH_STAGES} />
      </div>
    </section>
  );
}
