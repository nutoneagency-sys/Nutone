import { getScrollSmoother } from "@/lib/gsap";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getScrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? "auto" : "smooth";
}

export function scrollToY(top: number): void {
  if (typeof window === "undefined") return;
  const smoother = getScrollSmoother();
  if (smoother) {
    smoother.scrollTo(top, true);
    return;
  }
  window.scrollTo({ top, behavior: getScrollBehavior() });
}

export function scrollToTop(): void {
  scrollToY(0);
}

export function scrollToElement(id: string): void {
  if (typeof document === "undefined") return;
  const target = document.getElementById(id);
  if (!target) return;
  const smoother = getScrollSmoother();
  if (smoother) {
    smoother.scrollTo(target, true, "top top");
    return;
  }
  target.scrollIntoView({ behavior: getScrollBehavior() });
}
