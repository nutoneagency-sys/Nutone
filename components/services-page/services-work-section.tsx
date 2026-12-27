import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge, Card, StatusDot } from "@/components/ui";
import {
  SERVICES_WORK_SECTION,
  SERVICE_OVERVIEW_CATEGORIES,
  getRealPublishedProjects,
} from "@/lib/services-page";
import { ServicesAnchorLink } from "./services-anchor-link";
import { ServicesModalTrigger } from "./services-modal-trigger";
import { ServicesSectionHeader } from "./services-section-header";

export function ServicesWorkSection() {
  const realProjects = getRealPublishedProjects();
  const hasRealProjects = realProjects.length > 0;

  return (
    <section
      id="selected-work"
      data-services-section=""
      aria-labelledby="services-work-heading"
      className="relative w-full overflow-x-clip border-t border-navy/8 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <ServicesSectionHeader
            headingId="services-work-heading"
            eyebrow={SERVICES_WORK_SECTION.eyebrow}
            titlePrefix={SERVICES_WORK_SECTION.titlePrefix}
            titleAccent={SERVICES_WORK_SECTION.titleAccent}
            subtitle={SERVICES_WORK_SECTION.description}
          />

          <div data-services-reveal="" className="shrink-0">
            <Link
              href={SERVICES_WORK_SECTION.ctaHref}
              className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-6 text-[14px] font-medium text-white sm:h-12 sm:px-7 sm:text-[14.5px]"
            >
              <span>{SERVICES_WORK_SECTION.ctaLabel}</span>
              <ArrowRight
                size={16}
                strokeWidth={1.85}
                aria-hidden="true"
                className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {hasRealProjects ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {realProjects.map((project) => (
              <Card
                key={project.id}
                interactive
                data-services-reveal=""
                className="group flex flex-col overflow-hidden !rounded-[24px] !border-white/90 !bg-white/78"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas-subtle">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 410px"
                    className="object-cover transition-transform duration-500 ease-[var(--ease-frequency)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2">
                    <Badge variant="lavender" size="sm">
                      {project.categoryLabel}
                    </Badge>
                  </div>
                  <h3 className="mt-4 font-display text-[20px] font-semibold leading-[1.22] tracking-[-0.02em] text-navy">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.58] text-ink-secondary">
                    {project.description}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href="/#work-showcase"
                      className="nt-focus-ring inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] text-[14px] font-semibold text-signal-blue transition-colors hover:text-signal-blue-700"
                    >
                      <span>View Project</span>
                      <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div
            data-services-reveal=""
            className="nt-glass-panel mt-12 grid grid-cols-1 overflow-hidden rounded-[28px] lg:mt-16 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas-subtle lg:aspect-auto lg:min-h-[340px]">
              <Image
                src={SERVICES_WORK_SECTION.emptyImageSrc}
                alt={SERVICES_WORK_SECTION.emptyImageAlt}
                fill
                loading="lazy"
                quality={85}
                sizes="(max-width: 1024px) 92vw, 52vw"
                className="object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <Badge
                variant="lavender"
                size="sm"
                className="inline-flex w-fit items-center gap-2 !border-white/95 !bg-white/90 px-3 py-1 text-navy"
              >
                <StatusDot tone="active" />
                <span>{SERVICES_WORK_SECTION.emptyEyebrow}</span>
              </Badge>

              <h3 className="mt-5 font-display text-[clamp(1.6rem,2.5vw,2.15rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-navy">
                {SERVICES_WORK_SECTION.emptyTitle}
              </h3>

              <p className="mt-3 max-w-[46ch] text-[15px] font-medium leading-[1.64] text-ink-secondary">
                {SERVICES_WORK_SECTION.emptyDescription}
              </p>

              <div className="mt-6 border-t border-navy/10 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Open Project Tracks
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {SERVICE_OVERVIEW_CATEGORIES.map((category) => (
                    <li key={category.id}>
                      <ServicesAnchorLink
                        targetId={category.anchorId}
                        className="nt-focus-ring inline-flex items-center rounded-[var(--radius-pill)] border border-navy/12 bg-white/75 px-3 py-1 text-[12.5px] font-semibold text-navy transition-colors duration-[var(--duration-fast)] hover:border-signal-blue/40 hover:text-signal-blue"
                      >
                        {category.title}
                      </ServicesAnchorLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <ServicesModalTrigger
                  variant="primary"
                  size="md"
                  rightIcon={
                    <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
                  }
                  className="group"
                >
                  Start a Project
                </ServicesModalTrigger>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
