"use client";

import { Fragment } from "react";
import { Button } from "@/components/ui";
import {
  FOOTER_COPYRIGHT_YEAR,
  FOOTER_LEGAL_ITEMS,
  type FooterInfoItem,
} from "@/lib/footer";
import { SITE_NAME } from "@/lib/site";

export interface FooterBottomBarProps {
  onInfoSelect: (info: FooterInfoItem) => void;
}

export function FooterBottomBar({ onInfoSelect }: FooterBottomBarProps) {
  return (
    <div className="border-t border-[var(--color-border-default)]/75 pb-8 pt-6 sm:pb-10 sm:pt-7 lg:pb-12">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-[13.5px] leading-[1.5] text-ink-secondary">
          &copy; {FOOTER_COPYRIGHT_YEAR}{" "}
          <strong className="font-semibold text-navy">{SITE_NAME}</strong>. All
          rights reserved.
        </p>

        <nav aria-label="Legal" className="w-full sm:w-auto">
          <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-2 sm:gap-x-4">
            {FOOTER_LEGAL_ITEMS.map((item, index) => (
              <Fragment key={item.id}>
                {index > 0 && (
                  <li aria-hidden="true" className="flex items-center">
                    <span className="h-3.5 w-px bg-[var(--color-border-default)]" />
                  </li>
                )}
                <li>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onInfoSelect(item.info)}
                    className="h-auto min-h-0 rounded-[var(--radius-xs)] !px-0 py-0 text-[12px] font-medium leading-[1.5] !text-ink-secondary hover:bg-transparent hover:!text-navy active:bg-transparent sm:text-[13.5px]"
                  >
                    {item.label}
                  </Button>
                </li>
              </Fragment>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
