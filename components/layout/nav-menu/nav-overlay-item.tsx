import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { MouseEvent } from "react";
import { cn } from "@/lib/cn";
import type { SiteNavItem } from "@/lib/navigation";

export interface NavOverlayItemProps {
  item: SiteNavItem;
  highlighted: boolean;
  isCurrent: boolean;
  onHighlight: (id: string) => void;
  onSelect: (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    item: SiteNavItem,
  ) => void;
}

const ITEM_CLASS =
  "nt-focus-ring group inline-flex max-w-full cursor-pointer items-center rounded-[var(--radius-md)] py-1 pr-2 text-left";

export function NavOverlayItem({
  item,
  highlighted,
  isCurrent,
  onHighlight,
  onSelect,
}: NavOverlayItemProps) {
  const inner = (
    <>
      <span className="w-7 shrink-0 font-display text-[14px] font-semibold tabular-nums text-signal-blue sm:w-8 sm:text-[16px] lg:text-[18px]">
        {item.index}
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "ml-3 h-px w-5 shrink-0 transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)] sm:ml-4 sm:w-7 lg:ml-5 lg:w-8",
          highlighted ? "bg-signal-blue" : "bg-signal-blue/50",
        )}
      />

      <span
        className={cn(
          "ml-4 whitespace-nowrap font-display text-[32px] font-medium leading-[1.12] tracking-[-0.025em] transition-colors duration-[var(--duration-base)] ease-[var(--ease-frequency)] sm:ml-6 sm:text-[46px] lg:ml-7 lg:text-[56px] xl:text-[var(--text-display)]",
          highlighted
            ? "text-signal-blue"
            : "text-navy group-hover:text-signal-blue",
        )}
      >
        {item.label}
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "hidden h-px shrink-0 origin-left bg-signal-blue/70 transition-all duration-[var(--duration-base)] ease-[var(--ease-frequency)] sm:block",
          highlighted
            ? "ml-6 w-14 scale-x-100 opacity-100 md:w-24 lg:ml-9 lg:w-36 xl:w-44"
            : "ml-0 w-0 scale-x-0 opacity-0",
        )}
      />

      <span
        aria-hidden="true"
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border-blue)]/85 bg-white/55 text-signal-blue shadow-[var(--shadow-subtle)] transition-all duration-[var(--duration-base)] ease-[var(--ease-frequency)]",
          highlighted
            ? "ml-4 h-10 w-10 scale-100 opacity-100 sm:ml-5 sm:h-14 sm:w-14 lg:ml-6 lg:h-[60px] lg:w-[60px]"
            : "pointer-events-none ml-0 h-10 w-0 scale-75 overflow-hidden border-transparent opacity-0 sm:h-14 lg:h-[60px]",
        )}
      >
        <ArrowRight
          size={20}
          strokeWidth={1.65}
          className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5 sm:h-6 sm:w-6"
        />
      </span>
    </>
  );

  return (
    <li className="w-full max-w-full">
      {item.kind === "link" ? (
        <Link
          href={item.href}
          aria-current={isCurrent ? "page" : undefined}
          onMouseEnter={() => onHighlight(item.id)}
          onFocus={() => onHighlight(item.id)}
          onClick={(event) => onSelect(event, item)}
          className={ITEM_CLASS}
        >
          {inner}
        </Link>
      ) : (
        <button
          type="button"
          onMouseEnter={() => onHighlight(item.id)}
          onFocus={() => onHighlight(item.id)}
          onClick={(event) => onSelect(event, item)}
          className={ITEM_CLASS}
        >
          {inner}
        </button>
      )}
    </li>
  );
}
