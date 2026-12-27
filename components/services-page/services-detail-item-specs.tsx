import { ArrowRight } from "lucide-react";
import { CheckMarkIcon } from "@/components/icons";
import {
  getRelatedProjectsForService,
  type DetailedServiceItem,
} from "@/lib/services-page";
import { ServicesDetailRelatedProjects } from "./services-detail-related-projects";
import { ServicesModalTrigger } from "./services-modal-trigger";

export interface ServicesDetailItemSpecsProps {
  service: DetailedServiceItem;
  compact?: boolean;
}

export function ServicesDetailItemSpecs({
  service,
  compact = false,
}: ServicesDetailItemSpecsProps) {
  const relatedProjects = getRelatedProjectsForService(
    service.relatedDisciplines,
  );

  return (
    <div className="flex h-full flex-col">
      <dl className={compact ? "space-y-4" : "space-y-5"}>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-blue">
            What It Is
          </dt>
          <dd className="mt-1.5 text-[14.5px] font-medium leading-[1.6] text-ink-secondary sm:text-[15px]">
            {service.whatItIs}
          </dd>
        </div>

        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            What It Solves
          </dt>
          <dd className="mt-1.5 text-[14.5px] font-normal leading-[1.6] text-ink-secondary sm:text-[15px]">
            {service.whatItSolves}
          </dd>
        </div>

        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            Key Capabilities
          </dt>
          <dd className="mt-2">
            <ul className="space-y-2">
              {service.keyCapabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-2.5 text-[13.5px] font-medium leading-[1.5] text-navy/85 sm:text-[14px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-signal-blue-100 text-signal-blue-700"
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
          <dd className="mt-1.5 text-[14px] font-medium leading-[1.58] text-ink-secondary">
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
              <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
            </span>
          }
          className="group/cta h-auto !px-0 py-1 text-[14px] font-semibold text-navy hover:bg-transparent hover:text-signal-blue active:bg-transparent"
        >
          {service.ctaLabel}
        </ServicesModalTrigger>
      </div>
    </div>
  );
}
