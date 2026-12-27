import Image from "next/image";
import type { ServiceGroupData } from "@/lib/services-page";
import { ServicesDetailItemSpecs } from "./services-detail-item-specs";

export interface ServicesDetailGroupEcommerceProps {
  group: ServiceGroupData;
}

/**
 * Group B — E-commerce Solutions.
 * Flagship single-service horizontal frosted-glass feature slab so Shopify
 * E-commerce feels intentional and focal rather than a lone card in a grid.
 */
export function ServicesDetailGroupEcommerce({
  group,
}: ServicesDetailGroupEcommerceProps) {
  const service = group.services[0];
  if (!service) return null;

  return (
    <section
      id={group.anchorId}
      data-service-group={group.id}
      data-services-section=""
      aria-labelledby={`${group.anchorId}-heading`}
      className="scroll-mt-32 border-t border-navy/10 pt-14 sm:pt-20 lg:pt-24"
    >
      <div
        data-services-reveal=""
        className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 lg:flex-row lg:items-end"
      >
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-signal-blue sm:text-[12px]">
            {group.label}
          </p>
          <h3
            id={`${group.anchorId}-heading`}
            className="mt-3 font-display text-[clamp(1.75rem,3.3vw,2.7rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-navy"
          >
            {group.title}
          </h3>
        </div>
        <p className="max-w-[46ch] text-[15px] font-medium leading-[1.6] text-ink-secondary lg:text-right">
          {group.description}
        </p>
      </div>

      <article
        id={service.id}
        data-services-reveal=""
        className="nt-glass-panel scroll-mt-32 overflow-hidden rounded-[28px] p-6 sm:p-9 lg:p-12"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <div
            className="relative mx-auto aspect-[4/3] w-full max-w-[500px] mix-blend-multiply"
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
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 500px, 42vw"
              className="object-contain object-center"
            />
          </div>

          <div className="flex flex-col">
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-navy/10 pb-5">
              <h4 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-navy">
                {service.title}
              </h4>
              <span className="shrink-0 font-display text-[13.5px] font-semibold tracking-[0.06em] text-signal-blue tabular-nums">
                {service.index}
              </span>
            </div>

            <ServicesDetailItemSpecs service={service} />
          </div>
        </div>
      </article>
    </section>
  );
}
