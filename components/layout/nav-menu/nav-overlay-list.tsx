import type { MouseEvent } from "react";
import type { SiteNavItem } from "@/lib/navigation";
import { NavOverlayItem } from "./nav-overlay-item";

export interface NavOverlayListProps {
  items: SiteNavItem[];
  activeNavId: string | null;
  highlightedId: string | null;
  onHighlight: (id: string) => void;
  onResetHighlight: () => void;
  onSelect: (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    item: SiteNavItem,
  ) => void;
}

export function NavOverlayList({
  items,
  activeNavId,
  highlightedId,
  onHighlight,
  onResetHighlight,
  onSelect,
}: NavOverlayListProps) {
  return (
    <nav
      aria-label="Primary navigation"
      onMouseLeave={onResetHighlight}
      className="my-auto py-8 sm:py-10 lg:py-12"
    >
      <ul className="flex flex-col items-start gap-3 sm:gap-3.5 lg:gap-4">
        {items.map((item) => (
          <NavOverlayItem
            key={item.id}
            item={item}
            highlighted={highlightedId === item.id}
            isCurrent={activeNavId === item.id}
            onHighlight={onHighlight}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </nav>
  );
}
