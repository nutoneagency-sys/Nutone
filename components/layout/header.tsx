"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { FinalCtaProjectModal } from "@/components/final-cta/final-cta-project-modal";
import { Button, NutoneLogo } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { FooterInfoItem } from "@/lib/footer";
import {
  resolveActiveNavId,
  type NavDropOrigin,
  type SiteNavItem,
  type SiteNavLink,
} from "@/lib/navigation";
import { scrollToElement, scrollToTop } from "@/lib/scroll";
import { FooterInfoModal } from "./footer/footer-info-modal";
import { NavOverlay } from "./nav-menu/nav-overlay";

export interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState<NavDropOrigin | null>(null);
  const [activeNavId, setActiveNavId] = useState<string | null>("home");
  const [activeInfo, setActiveInfo] = useState<FooterInfoItem | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);

  if (pathname?.startsWith("/design-system")) {
    return null;
  }

  const handleOpenMenu = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setMenuOrigin({
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
    });
    setActiveNavId(resolveActiveNavId(pathname));
    setMenuOpen(true);
  };

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      scrollToTop();
    }
  };

  const scrollTargetAfterClose = (target?: "top" | string) => {
    if (pathname !== "/" || !target) return;

    requestAnimationFrame(() => {
      if (target === "top") {
        scrollToTop();
      } else {
        scrollToElement(target);
      }
    });
  };

  const handleNavigate = (item: SiteNavItem | SiteNavLink) => {
    setMenuOpen(false);
    if (item.kind === "info") {
      setActiveInfo(item.info);
      return;
    }
    scrollTargetAfterClose(item.scrollTarget);
  };

  const handleInfoSelect = (info: FooterInfoItem) => {
    setMenuOpen(false);
    setActiveInfo(info);
  };

  const handleStartProject = () => {
    setMenuOpen(false);
    setActiveInfo(null);
    setProjectModalOpen(true);
  };

  return (
    <>
      <header
        className={cn(
          "absolute inset-x-0 top-0 z-30 mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 pt-5 sm:px-9 sm:pt-7 lg:px-14 lg:pt-8",
          className,
        )}
      >
        <Link
          href="/"
          onClick={handleLogoClick}
          aria-label="NUTONE home"
          className="nt-focus-ring inline-flex items-center rounded-[var(--radius-sm)] text-left"
        >
          <span className="inline-flex origin-left scale-[0.72] sm:scale-[0.78] lg:scale-[0.76]">
            <NutoneLogo size="md" preload fetchPriority="high" />
          </span>
        </Link>

        <Button
          variant="ghost"
          size="md"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-controls="site-navigation-overlay"
          onClick={handleOpenMenu}
          className="h-11 w-11 px-0 text-navy hover:bg-navy/[0.06]"
        >
          <Menu size={30} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </header>

      <NavOverlay
        open={menuOpen}
        origin={menuOrigin}
        activeNavId={activeNavId}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
        onInfoSelect={handleInfoSelect}
        onStartProject={handleStartProject}
      />

      <FooterInfoModal
        item={activeInfo}
        onClose={() => setActiveInfo(null)}
        onStartProject={handleStartProject}
      />

      <FinalCtaProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />
    </>
  );
}
