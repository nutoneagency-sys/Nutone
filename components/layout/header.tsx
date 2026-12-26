"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { FinalCtaProjectModal } from "@/components/final-cta/final-cta-project-modal";
import { Button, NutoneLogo } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { FooterInfoItem } from "@/lib/footer";
import { ensureGsapRegistered, getScrollSmoother, ScrollTrigger } from "@/lib/gsap";
import {
  detectHeaderBackdropTone,
  type HeaderBackdropTone,
} from "@/lib/header-backdrop";
import {
  resolveActiveNavId,
  type NavDropOrigin,
  type SiteNavItem,
  type SiteNavLink,
} from "@/lib/navigation";
import { scrollToElement, scrollToTop } from "@/lib/scroll";
import { FooterInfoModal } from "./footer/footer-info-modal";
import { NavOverlay } from "./nav-menu/nav-overlay";

const TOP_RESET_THRESHOLD_PX = 4;

export interface HeaderProps {
  className?: string;
}

function getBackdropClasses(tone: HeaderBackdropTone): string {
  if (tone === "dark") {
    return "opacity-100 bg-[rgba(255,255,255,0.88)] supports-[backdrop-filter]:bg-[rgba(255,255,255,0.64)] supports-[backdrop-filter]:backdrop-blur-[18px] supports-[backdrop-filter]:backdrop-saturate-[1.4]";
  }
  if (tone === "light") {
    return "opacity-100 bg-[rgba(255,255,255,0.72)] supports-[backdrop-filter]:bg-[rgba(255,255,255,0.34)] supports-[backdrop-filter]:backdrop-blur-[14px] supports-[backdrop-filter]:backdrop-saturate-[1.35]";
  }
  return "opacity-0";
}

export function Header({ className }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState<NavDropOrigin | null>(null);
  const [activeNavId, setActiveNavId] = useState<string | null>("home");
  const [activeInfo, setActiveInfo] = useState<FooterInfoItem | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [logoBackdrop, setLogoBackdrop] = useState<HeaderBackdropTone>("none");
  const [menuBackdrop, setMenuBackdrop] = useState<HeaderBackdropTone>("none");

  const headerRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLSpanElement | null>(null);
  const menuBtnRef = useRef<HTMLSpanElement | null>(null);

  const isHiddenRoute = pathname?.startsWith("/design-system") ?? false;

  useEffect(() => {
    if (isHiddenRoute) return;

    ensureGsapRegistered();

    let rafId: number | null = null;

    const evaluateBackdrops = () => {
      rafId = null;
      const smoother = getScrollSmoother();
      const scrollTop = Math.max(
        window.scrollY,
        smoother ? smoother.scrollTop() : 0,
      );
      const isAtTop = scrollTop <= TOP_RESET_THRESHOLD_PX;

      const nextLogo = detectHeaderBackdropTone(
        logoRef.current,
        headerRef.current,
        isAtTop,
      );
      const nextMenu = detectHeaderBackdropTone(
        menuBtnRef.current,
        headerRef.current,
        isAtTop,
      );

      setLogoBackdrop((prev) => (prev === nextLogo ? prev : nextLogo));
      setMenuBackdrop((prev) => (prev === nextMenu ? prev : nextMenu));
    };

    const scheduleEvaluate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateBackdrops);
    };

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: scheduleEvaluate,
    });

    scheduleEvaluate();
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    document.addEventListener("scroll", scheduleEvaluate, {
      passive: true,
      capture: true,
    });
    window.addEventListener("hashchange", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      trigger.kill();
      window.removeEventListener("scroll", scheduleEvaluate);
      document.removeEventListener("scroll", scheduleEvaluate, true);
      window.removeEventListener("hashchange", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
    };
  }, [isHiddenRoute, pathname]);

  if (isHiddenRoute) {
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
        ref={headerRef}
        data-logo-backdrop={logoBackdrop}
        data-menu-backdrop={menuBackdrop}
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-40 mx-auto flex w-full max-w-[1600px] items-center justify-between bg-transparent px-5 pt-5 sm:px-9 sm:pt-7 lg:px-14 lg:pt-8",
          className,
        )}
      >
        <Link
          href="/"
          onClick={handleLogoClick}
          aria-label="NUTONE home"
          className="nt-focus-ring pointer-events-auto relative inline-flex items-center rounded-[var(--radius-sm)] text-left"
        >
          <span
            ref={logoRef}
            className="relative inline-flex origin-left scale-[0.72] sm:scale-[0.78] lg:scale-[0.76]"
          >
            {/* Borderless blur veil appears outward only when real content sits behind logo */}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -inset-x-5 -inset-y-3 rounded-[var(--radius-pill)] transition-opacity duration-[260ms] ease-[var(--ease-frequency)]",
                getBackdropClasses(logoBackdrop),
              )}
            />
            <span className="relative z-10 inline-flex">
              <NutoneLogo size="md" preload fetchPriority="high" />
            </span>
          </span>
        </Link>

        <span ref={menuBtnRef} className="pointer-events-auto relative inline-flex">
          {/* Borderless blur veil appears only when real content sits behind menu button */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-0.5 rounded-[var(--radius-pill)] transition-opacity duration-[260ms] ease-[var(--ease-frequency)]",
              getBackdropClasses(menuBackdrop),
            )}
          />
          <Button
            variant="ghost"
            size="md"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="site-navigation-overlay"
            onClick={handleOpenMenu}
            className="relative z-10 h-11 w-11 rounded-[var(--radius-pill)] px-0 text-navy hover:bg-navy/[0.06]"
          >
            <Menu size={30} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </span>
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
