import type { MouseEvent } from "react";
import { SocialIcon } from "@/components/icons";
import { IconButton } from "@/components/ui";
import { FOOTER_SOCIAL_ITEMS, type FooterInfoItem } from "@/lib/footer";
import type { SiteNavLink } from "@/lib/navigation";
import { NavOverlaySecondary } from "./nav-overlay-secondary";

export interface NavOverlayFooterProps {
  secondaryItems: SiteNavLink[];
  onInfoSelect: (info: FooterInfoItem) => void;
  onSecondarySelect: (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    item: SiteNavLink,
  ) => void;
  onStartProject: () => void;
}

const SOCIAL_LINK_CLASSES =
  "nt-focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border-blue)]/75 bg-white/55 text-navy shadow-[var(--shadow-subtle)] transition-[color,background-color,border-color,box-shadow,transform,translate,scale] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:border-signal-blue/60 hover:bg-white hover:text-signal-blue active:bg-off-white";

export function NavOverlayFooter({
  secondaryItems,
  onInfoSelect,
  onSecondarySelect,
  onStartProject,
}: NavOverlayFooterProps) {
  return (
    <div className="flex w-full flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
      <div className="order-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5 lg:order-1 lg:gap-6">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <span
            aria-hidden="true"
            className="h-px w-10 shrink-0 bg-signal-blue/65 sm:w-14"
          />
          <span className="whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-navy">
            Follow Us
          </span>
        </div>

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
                    className="border-[var(--color-border-blue)]/75 bg-white/55 text-navy shadow-[var(--shadow-subtle)] hover:border-signal-blue/60 hover:bg-white hover:text-signal-blue"
                  >
                    <SocialIcon name={item.id} size={16} />
                  </IconButton>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <NavOverlaySecondary
        items={secondaryItems}
        onItemSelect={onSecondarySelect}
        onStartProject={onStartProject}
        className="order-1 w-full border-t border-signal-blue/20 pt-5 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0"
      />
    </div>
  );
}
