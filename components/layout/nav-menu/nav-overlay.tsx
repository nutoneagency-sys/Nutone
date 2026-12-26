"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import type { FooterInfoItem } from "@/lib/footer";
import { gsap, lockSmoothScroll } from "@/lib/gsap";
import {
  SITE_NAV_ITEMS,
  SITE_SECONDARY_NAV_ITEMS,
  type NavDropOrigin,
  type SiteNavItem,
  type SiteNavLink,
} from "@/lib/navigation";
import { prefersReducedMotion } from "@/lib/scroll";
import { NavDropRipple, type NavDropRippleHandle } from "./nav-drop-ripple";
import { NavOverlayAmbientLights } from "./nav-overlay-ambient-lights";
import { NavOverlayFooter } from "./nav-overlay-footer";
import { NavOverlayGlassOrbs } from "./nav-overlay-glass-orbs";
import { NavOverlayHeader } from "./nav-overlay-header";
import { NavOverlayList } from "./nav-overlay-list";
import { NavOverlayWaveVideo } from "./nav-overlay-wave-video";

export interface NavOverlayProps {
  open: boolean;
  origin: NavDropOrigin | null;
  activeNavId: string | null;
  pathname: string | null;
  onClose: () => void;
  onNavigate: (item: SiteNavItem | SiteNavLink) => void;
  onInfoSelect: (info: FooterInfoItem) => void;
  onStartProject: () => void;
}

const OPEN_DURATION_S = 1.05;
const OPEN_DURATION_REDUCED_S = 0.78;
const CLOSE_DURATION_S = 0.78;
const CLOSE_DURATION_REDUCED_S = 0.58;
const INITIAL_DROP_RADIUS_PX = 20;

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function resolveViewportOrigin(origin: NavDropOrigin | null): NavDropOrigin {
  if (origin) return origin;
  return {
    x: Math.max(24, window.innerWidth - 52),
    y: 52,
  };
}

function getMaxDropRadius(origin: NavDropOrigin): number {
  const dx = Math.max(origin.x, window.innerWidth - origin.x);
  const dy = Math.max(origin.y, window.innerHeight - origin.y);
  return Math.hypot(dx, dy) + 16;
}

function getButtonCenter(el: Element | null): NavDropOrigin | null {
  if (!(el instanceof HTMLElement)) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return null;
  return {
    x: Math.round(rect.left + rect.width / 2),
    y: Math.round(rect.top + rect.height / 2),
  };
}

function clearTransitionStyles(dialogEl: HTMLDivElement | null) {
  if (!dialogEl) return;
  dialogEl.style.clipPath = "";
  dialogEl.style.pointerEvents = "";
  dialogEl.style.willChange = "";
}

export function NavOverlay({
  open,
  origin,
  activeNavId,
  pathname,
  onClose,
  onNavigate,
  onInfoSelect,
  onStartProject,
}: NavOverlayProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<NavDropRippleHandle | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);
  const isClosingRef = useRef(false);
  const shouldRestoreFocusRef = useRef(true);
  const originRef = useRef<NavDropOrigin | null>(origin);

  const defaultHighlightedId = activeNavId ?? SITE_NAV_ITEMS[0]?.id ?? null;
  const highlightedId = hoveredId ?? defaultHighlightedId;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    originRef.current = origin;
  }, [origin]);

  const startClosing = useCallback(() => {
    if (isClosingRef.current) return;

    const dialogEl = dialogRef.current;
    if (!dialogEl) {
      setHoveredId(null);
      onCloseRef.current();
      return;
    }

    const reduced = prefersReducedMotion();
    isClosingRef.current = true;
    activeTweenRef.current?.kill();
    activeTweenRef.current = null;

    const closeBtnCenter = getButtonCenter(
      dialogEl.querySelector("[data-nav-close]"),
    );
    const closeOrigin = resolveViewportOrigin(
      closeBtnCenter ?? originRef.current,
    );
    const maxR = getMaxDropRadius(closeOrigin);
    const state = { p: 1 };

    dialogEl.style.pointerEvents = "none";
    dialogEl.style.willChange = "clip-path";

    const applyCloseClip = (reverse: number) => {
      const r = Math.max(0, maxR * reverse);
      dialogEl.style.clipPath = `circle(${r.toFixed(2)}px at ${closeOrigin.x}px ${closeOrigin.y}px)`;
      rippleRef.current?.update({
        x: closeOrigin.x,
        y: closeOrigin.y,
        r,
        maxR,
        progress: reverse,
        reduced,
      });
    };

    rippleRef.current?.show();
    applyCloseClip(1);

    activeTweenRef.current = gsap.to(state, {
      p: 0,
      duration: reduced ? CLOSE_DURATION_REDUCED_S : CLOSE_DURATION_S,
      ease: "power2.inOut",
      onUpdate: () => {
        applyCloseClip(state.p);
      },
      onComplete: () => {
        activeTweenRef.current = null;
        isClosingRef.current = false;
        rippleRef.current?.hide();
        setHoveredId(null);
        onCloseRef.current();
      },
    });
  }, []);

  // Opening water-drop expansion anchored to the clicked burger icon center
  useLayoutEffect(() => {
    if (!open) return;

    const dialogEl = dialogRef.current;
    const ripple = rippleRef.current;
    if (!dialogEl) return;

    isClosingRef.current = false;
    activeTweenRef.current?.kill();
    activeTweenRef.current = null;
    clearTransitionStyles(dialogEl);

    const reduced = prefersReducedMotion();
    const openOrigin = resolveViewportOrigin(originRef.current);
    const maxR = getMaxDropRadius(openOrigin);
    const state = { p: 0 };

    const applyClip = (progress: number) => {
      const r =
        INITIAL_DROP_RADIUS_PX + (maxR - INITIAL_DROP_RADIUS_PX) * progress;
      dialogEl.style.clipPath = `circle(${r.toFixed(2)}px at ${openOrigin.x}px ${openOrigin.y}px)`;
      ripple?.update({
        x: openOrigin.x,
        y: openOrigin.y,
        r,
        maxR,
        progress,
        reduced,
      });
    };

    dialogEl.style.willChange = "clip-path";
    ripple?.show();
    applyClip(0);

    const tween = gsap.to(state, {
      p: 1,
      duration: reduced ? OPEN_DURATION_REDUCED_S : OPEN_DURATION_S,
      ease: "power2.inOut",
      onUpdate: () => {
        applyClip(state.p);
      },
      onComplete: () => {
        activeTweenRef.current = null;
        ripple?.hide();
        clearTransitionStyles(dialogEl);
      },
    });
    activeTweenRef.current = tween;

    return () => {
      tween.kill();
      if (activeTweenRef.current === tween) {
        activeTweenRef.current = null;
      }
      isClosingRef.current = false;
      ripple?.hide();
      clearTransitionStyles(dialogEl);
    };
  }, [open]);

  // Lock background scrolling without toggling root/body overflow or padding
  // (html has overflow-x: clip, so mutating body overflow/paddingRight caused a horizontal snap).
  useEffect(() => {
    if (!open) return;

    shouldRestoreFocusRef.current = true;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const container = dialogRef.current;
    const rafId = requestAnimationFrame(() => {
      const first = container?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      if (first) first.focus({ preventScroll: true });
      else container?.focus({ preventScroll: true });
    });

    const preventBackgroundScroll = (event: WheelEvent | TouchEvent) => {
      if (!container) return;
      if (container.scrollHeight <= container.clientHeight + 1) {
        event.preventDefault();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        startClosing();
        return;
      }

      if (
        container &&
        container.scrollHeight <= container.clientHeight + 1 &&
        (event.key === "ArrowUp" ||
          event.key === "ArrowDown" ||
          event.key === "PageUp" ||
          event.key === "PageDown" ||
          event.key === "Home" ||
          event.key === "End")
      ) {
        event.preventDefault();
        return;
      }

      if (event.key !== "Tab" || !container || isClosingRef.current) return;
      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const unlockSmoothScroll = lockSmoothScroll();

    document.addEventListener("wheel", preventBackgroundScroll, {
      passive: false,
    });
    document.addEventListener("touchmove", preventBackgroundScroll, {
      passive: false,
    });
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("wheel", preventBackgroundScroll);
      document.removeEventListener("touchmove", preventBackgroundScroll);
      document.removeEventListener("keydown", handleKeyDown);
      unlockSmoothScroll();
      if (shouldRestoreFocusRef.current) {
        previousFocusRef.current?.focus({ preventScroll: true });
      }
      previousFocusRef.current = null;
    };
  }, [open, startClosing]);

  if (!open || typeof document === "undefined") return null;

  const handleSelect = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    item: SiteNavItem | SiteNavLink,
  ) => {
    activeTweenRef.current?.kill();
    activeTweenRef.current = null;
    rippleRef.current?.hide();
    shouldRestoreFocusRef.current = false;
    setHoveredId(null);
    if (item.kind === "link" && pathname === "/" && item.scrollTarget) {
      event.preventDefault();
    }
    onNavigate(item);
  };

  const handleStartProjectClick = () => {
    activeTweenRef.current?.kill();
    activeTweenRef.current = null;
    rippleRef.current?.hide();
    shouldRestoreFocusRef.current = false;
    setHoveredId(null);
    onStartProject();
  };

  const handleInfoSelect = (info: FooterInfoItem) => {
    activeTweenRef.current?.kill();
    activeTweenRef.current = null;
    rippleRef.current?.hide();
    shouldRestoreFocusRef.current = false;
    setHoveredId(null);
    onInfoSelect(info);
  };

  return createPortal(
    <>
      <div
        id="site-navigation-overlay"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        tabIndex={-1}
        className="nt-nav-overlay-surface fixed inset-0 z-50 overflow-y-hidden overscroll-contain outline-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <NavOverlayAmbientLights />
          <NavOverlayGlassOrbs />
          <NavOverlayWaveVideo />
        </div>

        <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1600px] flex-col justify-between px-5 pb-8 pt-5 sm:px-9 sm:pb-10 sm:pt-7 lg:px-14 lg:pb-12 lg:pt-8">
          <NavOverlayHeader onClose={startClosing} />

          <NavOverlayList
            items={SITE_NAV_ITEMS}
            activeNavId={activeNavId}
            highlightedId={highlightedId}
            onHighlight={setHoveredId}
            onResetHighlight={() => setHoveredId(null)}
            onSelect={handleSelect}
          />

          <NavOverlayFooter
            secondaryItems={SITE_SECONDARY_NAV_ITEMS}
            onInfoSelect={handleInfoSelect}
            onSecondarySelect={handleSelect}
            onStartProject={handleStartProjectClick}
          />
        </div>
      </div>

      <NavDropRipple ref={rippleRef} />
    </>,
    document.body,
  );
}
