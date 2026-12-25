"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { SocialIcon } from "@/components/icons";
import { IconButton, NutoneLogo } from "@/components/ui";
import {
  FOOTER_DESCRIPTION_LINES,
  FOOTER_SOCIAL_ITEMS,
  FOOTER_TAGLINE,
  type FooterInfoItem,
} from "@/lib/footer";

export interface FooterBrandProps {
  onLogoClick: (event: MouseEvent<HTMLAnchorElement>) => void;
  onInfoSelect: (info: FooterInfoItem) => void;
}

const SOCIAL_LINK_CLASSES =
  "nt-focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border-default)] bg-white/55 text-navy shadow-[0_1px_2px_rgba(11,15,26,0.03)] transition-[color,background-color,border-color,box-shadow,transform,translate,scale] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:border-navy/45 hover:bg-white hover:text-signal-blue active:bg-off-white";

export function FooterBrand({ onLogoClick, onInfoSelect }: FooterBrandProps) {
  return (
    <div className="flex flex-col items-start lg:pr-8 xl:pr-10">
      <Link
        href="/"
        onClick={onLogoClick}
        aria-label="NUTONE home"
        className="nt-focus-ring inline-flex max-w-full items-center rounded-[var(--radius-sm)]"
      >
        <NutoneLogo size="md" />
      </Link>

      <p className="mt-4 font-sans text-[11px] font-medium uppercase leading-[1.45] tracking-[0.2em] text-ink-secondary">
        {FOOTER_TAGLINE}
      </p>

      <div className="mt-5 space-y-1 text-[14.5px] leading-[1.55] text-ink-secondary">
        {FOOTER_DESCRIPTION_LINES.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="my-6 h-px w-full max-w-[272px] bg-[var(--color-border-default)]/90"
      />

      <ul
        aria-label="Social and contact channels"
        className="flex flex-wrap items-center gap-2.5 sm:gap-3"
      >
        {FOOTER_SOCIAL_ITEMS.map((item) => {
          const isExternal = item.href?.startsWith("http") ?? false;

          return (
            <li key={item.id}>
              {item.href ? (
                <a
                  href={item.href}
                  aria-label={item.label}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className={SOCIAL_LINK_CLASSES}
                >
                  <SocialIcon name={item.id} size={16} />
                </a>
              ) : (
                <IconButton
                  variant="outline"
                  size="md"
                  shape="circle"
                  aria-label={`${item.label} (pending setup)`}
                  onClick={() => onInfoSelect(item.info)}
                  className="bg-white/55 text-navy shadow-[0_1px_2px_rgba(11,15,26,0.03)] hover:border-navy/45 hover:bg-white hover:text-signal-blue"
                >
                  <SocialIcon name={item.id} size={16} />
                </IconButton>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
