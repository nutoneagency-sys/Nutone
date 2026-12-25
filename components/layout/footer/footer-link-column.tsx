"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { FooterColumn, FooterInfoItem, FooterLinkItem } from "@/lib/footer";

export interface FooterLinkColumnProps {
  column: FooterColumn;
  onLinkClick: (
    event: MouseEvent<HTMLAnchorElement>,
    item: Extract<FooterLinkItem, { kind: "link" }>,
  ) => void;
  onStartProject: () => void;
  onInfoSelect: (info: FooterInfoItem) => void;
  className?: string;
  listClassName?: string;
}

const LINK_CLASSES =
  "nt-focus-ring inline-flex rounded-[var(--radius-xs)] text-[14.5px] leading-[1.45] text-ink-secondary transition-[color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:text-navy";

const BUTTON_LINK_CLASSES =
  "h-auto min-h-0 rounded-[var(--radius-xs)] !px-0 py-0 text-[14.5px] font-medium leading-[1.45] !text-ink-secondary hover:bg-transparent hover:!text-navy active:bg-transparent";

export function FooterLinkColumn({
  column,
  onLinkClick,
  onStartProject,
  onInfoSelect,
  className,
  listClassName,
}: FooterLinkColumnProps) {
  return (
    <nav
      aria-labelledby={`footer-col-${column.id}`}
      className={cn(
        "flex flex-col items-start lg:border-l lg:border-[var(--color-border-default)]/80 lg:pl-7 xl:pl-10 lg:pr-5 xl:pr-6",
        className,
      )}
    >
      <h3
        id={`footer-col-${column.id}`}
        className="font-display text-[17.5px] font-semibold leading-[1.3] tracking-[-0.015em] text-navy"
      >
        {column.heading}
      </h3>

      <ul className={cn("mt-4 flex flex-col items-start gap-3 sm:mt-5 sm:gap-3.5", listClassName)}>
        {column.items.map((item) => (
          <li key={item.id}>
            {item.kind === "link" ? (
              <Link
                href={item.href}
                onClick={(event) => onLinkClick(event, item)}
                className={LINK_CLASSES}
              >
                {item.label}
              </Link>
            ) : item.kind === "action" ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={onStartProject}
                className={BUTTON_LINK_CLASSES}
              >
                {item.label}
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onInfoSelect(item.info)}
                className={BUTTON_LINK_CLASSES}
              >
                {item.label}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
