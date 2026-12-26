import { ADDONS } from "@/lib/pricing";
import { PricingSectionHeader } from "../pricing-section-header";
import { AddonsTable } from "./addons-table";

export function AddonsSection() {
  return (
    <section
      id="add-ons"
      data-pricing-section=""
      aria-labelledby="add-ons-heading"
      className="relative w-full scroll-mt-10 overflow-x-clip px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-16"
    >
      {/* Subtle sweeping orbital lens framing the left edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -left-48 top-1/2 z-0 h-[520px] w-[520px] -translate-y-1/2 opacity-55"
      >
        <defs>
          <radialGradient id="ntAddonsOrb" cx="60%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="68%" stopColor="#DCE7FD" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#B8CBFC" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle
          cx="300"
          cy="300"
          r="260"
          fill="url(#ntAddonsOrb)"
          stroke="rgba(65,105,225,0.20)"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start lg:gap-16 xl:gap-20">
        <div className="flex flex-col items-start">
          <PricingSectionHeader
            headingId="add-ons-heading"
            eyebrow={ADDONS.eyebrow}
            titlePrefix={ADDONS.titlePrefix}
            titleAccent={ADDONS.titleAccent}
            subtitle={ADDONS.subtitle}
            align="left"
          />

          <p
            data-pricing-reveal=""
            className="mt-8 hidden border-l-2 border-signal-blue/60 pl-4 text-[14.5px] font-medium leading-[1.6] text-ink-secondary lg:block lg:max-w-[360px]"
          >
            {ADDONS.footnote}
          </p>
        </div>

        <AddonsTable
          addonHeader={ADDONS.columnLabels.addon}
          priceHeader={ADDONS.columnLabels.price}
          items={ADDONS.items}
          footnote={ADDONS.footnote}
        />
      </div>
    </section>
  );
}
