import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment, type MouseEvent } from "react";
import { cn } from "@/lib/cn";
import type { SiteNavLink } from "@/lib/navigation";

export interface NavOverlaySecondaryProps {
  items: SiteNavLink[];
  onItemSelect: (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    item: SiteNavLink,
  ) => void;
  onStartProject: () => void;
  className?: string;
}

const SECONDARY_ITEM_CLASSES =
  "nt-focus-ring inline-flex cursor-pointer items-center rounded-[var(--radius-xs)] py-1 font-sans text-[15px] font-semibold tracking-[-0.01em] text-navy/80 transition-[color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:text-signal-blue sm:text-[15.5px]";

export function NavOverlaySecondary({
  items,
  onItemSelect,
  onStartProject,
  className,
}: NavOverlaySecondaryProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 lg:gap-7",
        className,
      )}
    >
      <nav aria-label="Secondary navigation">
        <ul className="flex flex-wrap items-center gap-5 sm:gap-6">
          {items.map((item, index) => (
            <Fragment key={item.id}>
              {index > 0 && (
                <li aria-hidden="true" className="h-4 w-px bg-navy/20" />
              )}
              <li>
                {item.kind === "link" ? (
                  <Link
                    href={item.href}
                    onClick={(event) => onItemSelect(event, item)}
                    className={SECONDARY_ITEM_CLASSES}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={(event) => onItemSelect(event, item)}
                    className={SECONDARY_ITEM_CLASSES}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            </Fragment>
          ))}
        </ul>
      </nav>

      <span
        aria-hidden="true"
        className="hidden h-6 w-px bg-navy/20 sm:inline-block"
      />

      <button
        type="button"
        onClick={onStartProject}
        className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-11 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-6 text-[14px] font-medium text-white select-none sm:h-12 sm:px-7 sm:text-[14.5px]"
      >
        <span>Start New Project</span>
        <ArrowRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
        />
      </button>
    </div>
  );
}
