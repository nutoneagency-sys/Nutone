"use client";

import type { WhyUsItem } from "@/lib/why-us";
import { WhyUsCard } from "./why-us-card";

export interface WhyUsGridProps {
  items: WhyUsItem[];
  onSelectItem: (item: WhyUsItem) => void;
}

export function WhyUsGrid({ items, onSelectItem }: WhyUsGridProps) {
  return (
    <div className="mt-8 grid w-full max-w-[876px] grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:gap-[18px]">
      {items.map((item, index) => {
        const isTrailingOdd =
          items.length % 2 === 1 && index === items.length - 1;
        return (
          <WhyUsCard
            key={item.id}
            item={item}
            onSelect={onSelectItem}
            className={isTrailingOdd ? "sm:col-span-2" : undefined}
          />
        );
      })}
    </div>
  );
}
