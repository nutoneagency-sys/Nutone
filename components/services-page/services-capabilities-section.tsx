import { EXECUTION_CAPABILITIES } from "@/lib/services-page";
import { ServicesCapabilityRow } from "./services-capability-row";
import { ServicesSectionHeader } from "./services-section-header";

/**
 * High-contrast dark Navy architectural band introducing NUTONE's 8 execution
 * disciplines — explicitly positioned as built-in capabilities inside every
 * project rather than standalone purchasable packages.
 */
export function ServicesCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      data-services-section=""
      aria-labelledby="capabilities-heading"
      className="relative w-full overflow-hidden"
    >
      {/* Non-section bg-navy surface lets lib/header-backdrop.ts detect dark contrast */}
      <div className="relative w-full bg-navy px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -left-[10%] -top-[20%] h-[72%] w-[56%] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse at 45% 45%, rgba(65, 105, 225, 0.24) 0%, rgba(22, 51, 138, 0.14) 48%, transparent 74%)",
            }}
          />
          <div
            className="absolute -bottom-[24%] -right-[10%] h-[70%] w-[50%] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse at 55% 55%, rgba(99, 133, 237, 0.18) 0%, transparent 70%)",
            }}
          />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1320px]">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)] lg:gap-14">
            <ServicesSectionHeader
              headingId="capabilities-heading"
              eyebrow="Capabilities"
              titlePrefix="What Goes Into"
              titleAccent="Every Solution."
              subtitle="Eight core disciplines that support our websites, stores, web applications, and business systems from concept through handover."
              tone="dark"
            />

            <p
              data-services-reveal=""
              className="border-l border-signal-blue-400/55 pl-5 text-[14px] font-medium leading-[1.65] text-white/76 lg:mb-1"
            >
              These are integrated execution capabilities — not standalone
              services or separate packages. Each project brings together the
              right disciplines needed to deliver a complete, dependable product.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 border-b border-white/12 md:grid-cols-2 md:gap-x-12 lg:mt-16 lg:gap-x-16">
            {EXECUTION_CAPABILITIES.map((capability) => (
              <ServicesCapabilityRow
                key={capability.id}
                capability={capability}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
