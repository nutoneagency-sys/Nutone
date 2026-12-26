import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicesGlassOrbs } from "@/components/services/services-glass-orbs";
import { PROJECT_PRICING } from "@/lib/pricing";
import { PricingSectionHeader } from "../pricing-section-header";
import { ProjectPricingCategoryHeader } from "./project-pricing-category-header";
import { ProjectPricingPlatformCard } from "./project-pricing-platform-card";
import { ProjectPricingTierCard } from "./project-pricing-tier-card";

export function ProjectPricingSection() {
  const [websitesCategory, platformsCategory] = PROJECT_PRICING.categories;

  return (
    <section
      id="project-pricing"
      data-pricing-section=""
      aria-labelledby="project-pricing-heading"
      className="relative w-full scroll-mt-10 overflow-x-clip bg-transparent px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <ServicesGlassOrbs />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <PricingSectionHeader
          headingId="project-pricing-heading"
          eyebrow={PROJECT_PRICING.eyebrow}
          titlePrefix={PROJECT_PRICING.titlePrefix}
          titleAccent={PROJECT_PRICING.titleAccent}
          subtitle={PROJECT_PRICING.subtitle}
        />

        {/* Group 1: Website & E-commerce — sculptural ServicesCardWave gallery */}
        <div className="mt-14 sm:mt-16 lg:mt-20">
          <ProjectPricingCategoryHeader
            label={websitesCategory.label}
            countLabel={websitesCategory.shortLabel}
          />
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-5">
            {websitesCategory.items.map((item) => (
              <ProjectPricingTierCard key={item.id} item={item} />
            ))}
          </div>

          {websitesCategory.footnote && (
            <p
              data-pricing-reveal=""
              className="mt-7 flex items-center gap-4 border-l-2 border-signal-blue pl-5 text-[14.5px] font-medium leading-[1.6] text-ink-secondary sm:max-w-[960px] sm:text-[15px]"
            >
              {websitesCategory.footnote}
            </p>
          )}
        </div>

        {/* Group 2: Web Applications & Platforms — Airy -> Cobalt -> Midnight crescendo */}
        <div className="mt-20 sm:mt-24 lg:mt-28">
          <ProjectPricingCategoryHeader
            label={platformsCategory.label}
            countLabel={platformsCategory.shortLabel}
            subtitle={platformsCategory.subtitle}
          />
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {platformsCategory.items.map((item, idx) => (
              <ProjectPricingPlatformCard
                key={item.id}
                item={item}
                levelNumber={(idx + 1) as 1 | 2 | 3}
              />
            ))}
          </div>

          {platformsCategory.footnote && (
            <p
              data-pricing-reveal=""
              className="mt-8 flex items-center gap-4 border-l-2 border-signal-blue pl-5 text-[15px] font-medium leading-[1.6] text-ink-secondary sm:max-w-[780px] sm:text-[16px]"
            >
              {platformsCategory.footnote}
            </p>
          )}

          <nav
            aria-label="Related studio sections"
            data-pricing-reveal=""
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 pl-5 text-[13.5px] font-semibold text-navy"
          >
            <Link
              href="/#services"
              className="nt-focus-ring group inline-flex items-center gap-1 rounded-[var(--radius-xs)] transition-colors duration-[var(--duration-fast)] hover:text-signal-blue"
            >
              <span>Explore our services</span>
              <ArrowUpRight
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className="text-signal-blue transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/#work-showcase"
              className="nt-focus-ring group inline-flex items-center gap-1 rounded-[var(--radius-xs)] transition-colors duration-[var(--duration-fast)] hover:text-signal-blue"
            >
              <span>View selected work</span>
              <ArrowUpRight
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className="text-signal-blue transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/#process"
              className="nt-focus-ring group inline-flex items-center gap-1 rounded-[var(--radius-xs)] transition-colors duration-[var(--duration-fast)] hover:text-signal-blue"
            >
              <span>See our 6-stage process</span>
              <ArrowUpRight
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className="text-signal-blue transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
