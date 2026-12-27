import Image from "next/image";
import type { ServiceGroupData } from "@/lib/services-page";
import { ServicesDetailItemSpecs } from "./services-detail-item-specs";

export interface ServicesDetailGroupWebAppsProps {
  group: ServiceGroupData;
}

/**
 * Group C — Web Applications & Platforms.
 * Reversed split header followed by a 3-column progressive hairline layout
 * expressing complexity scaling from Custom App -> MVP -> Digital Platform.
 */
export function ServicesDetailGroupWebApps({
  group,
}: ServicesDetailGroupWebAppsProps) {
  return (
    <section
      id={group.anchorId}
      data-service-group={group.id}
      data-services-section=""
      aria-labelledby={`${group.anchorId}-heading`}
      className="scroll-mt-32 border-t border-navy/10 pt-14 sm:pt-20 lg:pt-24"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:gap-14">
        <div
          data-services-reveal=""
          className="relative order-2 mx-auto aspect-[4/3] w-full max-w-[520px] mix-blend-multiply lg:order-1"
          style={{
            maskImage:
              "radial-gradient(ellipse 56% 56% at 50% 50%, black 66%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 56% 56% at 50% 50%, black 66%, transparent 100%)",
          }}
        >
          <Image
            src={group.imageSrc}
            alt={group.imageAlt}
            fill
            loading="lazy"
            quality={85}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 520px, 46vw"
            className="object-contain object-center"
          />
        </div>

        <div data-services-reveal="" className="order-1 lg:order-2">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-signal-blue sm:text-[12px]">
            {group.label}
          </p>
          <h3
            id={`${group.anchorId}-heading`}
            className="mt-3 font-display text-[clamp(1.75rem,3.3vw,2.7rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-navy"
          >
            {group.title}
          </h3>
          <p className="mt-4 max-w-[52ch] text-[15.5px] font-medium leading-[1.64] text-ink-secondary sm:text-[16.5px]">
            {group.description}
          </p>
        </div>
      </div>

      {/* Subtle rising frequency rule connecting the 3 product columns */}
      <div
        aria-hidden="true"
        className="mt-12 hidden h-px w-full bg-gradient-to-r from-navy/12 via-signal-blue/50 to-navy/12 lg:mt-16 lg:block"
      />

      <div className="mt-12 grid grid-cols-1 divide-y divide-navy/12 lg:mt-0 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {group.services.map((service, idx) => (
          <article
            key={service.id}
            id={service.id}
            data-services-reveal=""
            className="scroll-mt-32 flex flex-col py-9 first:pt-0 last:pb-0 lg:px-8 lg:py-10 lg:first:pl-0 lg:last:pr-0"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="font-display text-[12px] font-semibold uppercase tracking-[0.1em] text-signal-blue tabular-nums">
                {service.index} &middot; Track 0{idx + 1}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-signal-blue/70"
              />
            </div>

            <h4 className="mb-6 font-display text-[clamp(1.3rem,1.9vw,1.6rem)] font-semibold leading-[1.2] tracking-[-0.022em] text-navy">
              {service.title}
            </h4>

            <ServicesDetailItemSpecs service={service} compact />
          </article>
        ))}
      </div>
    </section>
  );
}
