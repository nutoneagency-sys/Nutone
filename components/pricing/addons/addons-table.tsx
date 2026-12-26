import { Badge } from "@/components/ui";
import type { AddonItem } from "@/lib/pricing";

export interface AddonsTableProps {
  addonHeader: string;
  priceHeader: string;
  items: readonly AddonItem[];
  footnote: string;
}

/**
 * Open typographic ledger directly on the canvas (no outer white box card),
 * paired with a sweeping hairline underline on row hover.
 */
export function AddonsTable({
  addonHeader,
  priceHeader,
  items,
  footnote,
}: AddonsTableProps) {
  return (
    <div data-pricing-reveal="" className="w-full">
      <div className="w-full overflow-x-auto nt-scrollbar">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Optional project add-ons and starting prices in USD
          </caption>
          <thead>
            <tr className="border-b border-navy/18">
              <th
                scope="col"
                className="pb-4 pr-4 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-muted sm:pb-5"
              >
                {addonHeader}
              </th>
              <th
                scope="col"
                className="pb-4 pl-4 text-right font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-muted whitespace-nowrap sm:pb-5"
              >
                {priceHeader}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10">
            {items.map((addon, idx) => (
              <tr
                key={addon.id}
                className="group transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-white/48"
              >
                <td className="py-5 pr-4 sm:py-6">
                  <div className="flex items-center gap-3.5 sm:gap-5">
                    <span className="font-sans text-[12px] font-semibold tracking-[0.06em] text-signal-blue/80 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[17px] font-semibold leading-[1.35] tracking-[-0.018em] text-navy transition-colors duration-[var(--duration-fast)] group-hover:text-signal-blue sm:text-[20px]">
                      {addon.name}
                    </span>
                  </div>
                </td>
                <td className="py-5 pl-4 text-right whitespace-nowrap sm:py-6">
                  {addon.isCustom ? (
                    <Badge variant="soft" size="md">
                      {addon.price}
                    </Badge>
                  ) : (
                    <span className="font-display text-[19px] font-semibold tracking-[-0.025em] text-navy tabular-nums sm:text-[23px]">
                      {addon.price}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-[14.5px] font-medium leading-[1.6] text-ink-secondary lg:hidden">
        {footnote}
      </p>
    </div>
  );
}
