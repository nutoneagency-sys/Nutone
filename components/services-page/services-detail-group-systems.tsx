import Image from "next/image";
import { CheckMarkIcon } from "@/components/icons";
import {
  getRelatedProjectsForService,
  type ServiceGroupData,
} from "@/lib/services-page";
import { ArrowRight } from "lucide-react";
import { ServicesDetailRelatedProjects } from "./services-detail-related-projects";
import { ServicesModalTrigger } from "./services-modal-trigger";

export interface ServicesDetailGroupSystemsProps {
  group: ServiceGroupData;
}

/**
 * Group D — Business Systems.
 * Editorial split header followed by full-width horizontal specification rows
 * echoing a bespoke studio system blueprint.
 */
export function ServicesDetailGroupSystems({
  group,
}: ServicesDetailGroupSystemsProps) {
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

      <div className="mt-12 border-t border-navy/14 lg:mt-16">
        {group.services.map((service) => {
          const relatedProjects = getRelatedProjectsForService(
            service.relatedDisciplines,
          );
          return (
            <article
              key={service.id}
              id={service.id}
              data-services-reveal=""
              className="scroll-mt-32 grid grid-cols-1 gap-8 border-b border-navy/12 py-10 lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] lg:gap-14 lg:py-12"
            >
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-[13px] font-semibold tracking-[0.06em] text-signal-blue tabular-nums">
                    {service.index}
                  </span>
                  <h4 className="font-display text-[clamp(1.4rem,2.1vw,1.75rem)] font-semibold leading-[1.18] tracking-[-0.022em] text-navy">
                    {service.title}
                  </h4>
                </div>

                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-blue">
                      What It Is
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-medium leading-[1.62] text-ink-secondary">
                      {service.whatItIs}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      What It Solves
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-normal leading-[1.62] text-ink-secondary">
                      {service.whatItSolves}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col">
                <dl className="space-y-5">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Key Capabilities
                    </dt>
                    <dd className="mt-2.5">
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                        {service.keyCapabilities.map((capability) => (
                          <li
                            key={capability}
                            className="flex items-start gap-2.5 text-[13.5px] font-medium leading-[1.48] text-navy/85 sm:text-[14px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-signal-blue-100 text-signal-blue-700"
                            >
                              <CheckMarkIcon size={9} strokeWidth={2.8} />
                            </span>
                            <span>{capability}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Who It&apos;s For
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] font-medium leading-[1.6] text-ink-secondary">
                      {service.whoItsFor}
                    </dd>
                  </div>
                </dl>

                <ServicesDetailRelatedProjects projects={relatedProjects} />

                <div className="mt-auto pt-6">
                  <ServicesModalTrigger
                    variant="ghost"
                    size="sm"
                    aria-label={`${service.ctaLabel} — ${service.title}`}
                    rightIcon={
                      <span className="ml-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-navy/20 bg-white/80 text-navy transition-[color,background-color,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover/cta:border-signal-blue group-hover/cta:bg-signal-blue group-hover/cta:text-white group-hover/cta:shadow-[var(--glow-signal-sm)]">
                        <ArrowRight
                          size={14}
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                      </span>
                    }
                    className="group/cta h-auto !px-0 py-1 text-[14px] font-semibold text-navy hover:bg-transparent hover:text-signal-blue active:bg-transparent"
                  >
                    {service.ctaLabel}
                  </ServicesModalTrigger>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
