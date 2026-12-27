import Image from "next/image";
import type { ServiceGroupData } from "@/lib/services-page";
import { ServicesDetailItemSpecs } from "./services-detail-item-specs";

export interface ServicesDetailGroupWebsitesProps {
  group: ServiceGroupData;
}

/**
 * Group A — Websites & Digital Presence.
 * Editorial split header paired with a 2x2 bare hairline-ruled dossier grid
 * (no boxed card clutter).
 */
export function ServicesDetailGroupWebsites({
  group,
}: ServicesDetailGroupWebsitesProps) {
  return (
    <section
      id={group.anchorId}
      data-service-group={group.id}
      data-services-section=""
      aria-labelledby={`${group.anchorId}-heading`}
      className="scroll-mt-32 border-t border-navy/10 pt-14 sm:pt-20 lg:pt-24"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-14">
        <div data-services-reveal="">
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

        <div
          data-services-reveal=""
          className="relative mx-auto aspect-[4/3] w-full max-w-[520px] mix-blend-multiply"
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
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:mt-16 lg:gap-x-16 lg:gap-y-16">
        {group.services.map((service) => (
          <article
            key={service.id}
            id={service.id}
            data-services-reveal=""
            className="scroll-mt-32 flex flex-col border-t border-navy/14 pt-7"
          >
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h4 className="font-display text-[clamp(1.3rem,2vw,1.65rem)] font-semibold leading-[1.2] tracking-[-0.022em] text-navy">
                {service.title}
              </h4>
              <span className="shrink-0 font-display text-[13px] font-semibold tracking-[0.06em] text-signal-blue tabular-nums">
                {service.index}
              </span>
            </div>

            <ServicesDetailItemSpecs service={service} compact />
          </article>
        ))}
      </div>
    </section>
  );
}
