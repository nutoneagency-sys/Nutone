import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;
let isRefreshing = false;
let refreshTimer: number | null = null;
let fontsListenerAttached = false;
let smoothScrollLockCount = 0;

export function ensureGsapRegistered(): void {
  if (typeof window === "undefined") return;
  if (!isRegistered) {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    ScrollTrigger.config({ ignoreMobileResize: true });
    ScrollTrigger.addEventListener("refreshInit", () => {
      isRefreshing = true;
    });
    ScrollTrigger.addEventListener("refresh", () => {
      isRefreshing = false;
    });
    isRegistered = true;
  }
  if (!fontsListenerAttached && document.fonts?.ready) {
    fontsListenerAttached = true;
    document.fonts.ready
      .then(() => {
        scheduleScrollTriggerRefresh(60);
      })
      .catch(() => {
        // Ignore font readiness errors; ScrollTrigger still refreshes on resize.
      });
  }
}

export function getScrollSmoother(): ScrollSmoother | null {
  if (typeof window === "undefined" || !isRegistered) return null;
  return ScrollSmoother.get() ?? null;
}

/**
 * Re-applies the active lock count after ScrollSmoother is created or resumed
 * so overlapping overlays/modals never leave scrolling prematurely unlocked.
 */
export function syncSmoothScrollLock(): void {
  const smoother = getScrollSmoother();
  if (!smoother) return;
  smoother.paused(smoothScrollLockCount > 0);
}

/**
 * Reference-counted pause lock for ScrollSmoother while overlays or modals are
 * open. Returns an idempotent release function.
 */
export function lockSmoothScroll(): () => void {
  if (typeof window === "undefined") return () => {};
  smoothScrollLockCount += 1;
  syncSmoothScrollLock();

  let released = false;
  return () => {
    if (released) return;
    released = true;
    smoothScrollLockCount = Math.max(0, smoothScrollLockCount - 1);
    syncSmoothScrollLock();
  };
}

/**
 * Debounced ScrollTrigger refresh helper shared across sections so layout shifts
 * (filters, expansion, fonts, ResizeObserver) coalesce into one refresh pass.
 */
export function scheduleScrollTriggerRefresh(delayMs = 120): void {
  if (typeof window === "undefined") return;
  if (!isRegistered) return;

  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    if (isRefreshing) {
      scheduleScrollTriggerRefresh(delayMs);
      return;
    }
    ScrollTrigger.refresh();
  }, delayMs);
}

export { gsap, ScrollSmoother, ScrollTrigger };
