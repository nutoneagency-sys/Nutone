"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

const CURSOR_ACTIVE_CLASS = "nt-has-custom-cursor";
const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  '[role="button"]:not([aria-disabled="true"])',
  "select:not(:disabled)",
  "summary",
  "label",
  '[data-cursor="pointer"]',
  '[data-cursor="interactive"]',
].join(",");
const TEXT_INPUT_SELECTOR = [
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"])',
  "textarea",
  '[contenteditable="true"]',
].join(",");

type CursorMode = "default" | "interactive" | "text";

function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  if (target.closest(TEXT_INPUT_SELECTOR)) return "text";
  if (target.closest(INTERACTIVE_SELECTOR)) return "interactive";
  return "default";
}

function getCursorTimings(reduced: boolean) {
  // Match SmoothScrollProvider / ApproachProcessJourney / FinalCtaSection:
  // soften motion under prefers-reduced-motion instead of hiding the cursor.
  return reduced
    ? {
        dotFollow: 0.08,
        ringFollow: 0.24,
        stateDuration: 0.16,
        pulseDuration: 0.38,
      }
    : {
        dotFollow: 0.14,
        ringFollow: 0.42,
        stateDuration: 0.26,
        pulseDuration: 0.56,
      };
}

export function CustomCursor() {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const pulseRef = useRef<HTMLDivElement | null>(null);
  const isDisabledRoute = pathname?.startsWith("/design-system") ?? false;

  useEffect(() => {
    if (isDisabledRoute) {
      document.documentElement.classList.remove(CURSOR_ACTIVE_CLASS);
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const pulse = pulseRef.current;
    if (!dot || !ring || !pulse) return;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!pointerQuery.matches) return;

    ensureGsapRegistered();

    let isVisible = false;
    let isPressed = false;
    let currentMode: CursorMode = "default";
    let lastX = 0;
    let lastY = 0;
    let pulseTween: gsap.core.Tween | null = null;
    let timings = getCursorTimings(reducedQuery.matches);

    gsap.set([dot, ring, pulse], {
      xPercent: -50,
      yPercent: -50,
      autoAlpha: 0,
      scale: 1,
    });

    let dotX = gsap.quickTo(dot, "x", {
      duration: timings.dotFollow,
      ease: "power3.out",
    });
    let dotY = gsap.quickTo(dot, "y", {
      duration: timings.dotFollow,
      ease: "power3.out",
    });
    let ringX = gsap.quickTo(ring, "x", {
      duration: timings.ringFollow,
      ease: "power3.out",
    });
    let ringY = gsap.quickTo(ring, "y", {
      duration: timings.ringFollow,
      ease: "power3.out",
    });

    const rebuildFollowSetters = () => {
      timings = getCursorTimings(reducedQuery.matches);
      dotX = gsap.quickTo(dot, "x", {
        duration: timings.dotFollow,
        ease: "power3.out",
      });
      dotY = gsap.quickTo(dot, "y", {
        duration: timings.dotFollow,
        ease: "power3.out",
      });
      ringX = gsap.quickTo(ring, "x", {
        duration: timings.ringFollow,
        ease: "power3.out",
      });
      ringY = gsap.quickTo(ring, "y", {
        duration: timings.ringFollow,
        ease: "power3.out",
      });
    };

    const applyVisualState = () => {
      if (!isVisible) {
        gsap.to([dot, ring], {
          autoAlpha: 0,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
        return;
      }

      if (currentMode === "text") {
        gsap.to(dot, {
          autoAlpha: 0.22,
          scale: isPressed ? 0.45 : 0.6,
          duration: timings.stateDuration,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(ring, {
          autoAlpha: 0.16,
          scale: 0.55,
          duration: timings.stateDuration,
          ease: "power3.out",
          overwrite: "auto",
        });
        return;
      }

      if (currentMode === "interactive") {
        gsap.to(dot, {
          autoAlpha: 1,
          scale: isPressed ? 0.45 : 0.62,
          duration: timings.stateDuration,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(ring, {
          autoAlpha: 1,
          scale: isPressed ? 1.2 : 1.58,
          backgroundColor: "rgba(65, 105, 225, 0.08)",
          borderColor: "rgba(65, 105, 225, 0.85)",
          duration: timings.stateDuration,
          ease: "power3.out",
          overwrite: "auto",
        });
        return;
      }

      gsap.to(dot, {
        autoAlpha: 1,
        scale: isPressed ? 0.7 : 1,
        duration: timings.stateDuration,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(ring, {
        autoAlpha: 1,
        scale: isPressed ? 0.8 : 1,
        backgroundColor: "rgba(65, 105, 225, 0.04)",
        borderColor: "rgba(65, 105, 225, 0.45)",
        duration: timings.stateDuration,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const showAt = (x: number, y: number, target: EventTarget | null) => {
      lastX = x;
      lastY = y;

      if (!isVisible) {
        isVisible = true;
        document.documentElement.classList.add(CURSOR_ACTIVE_CLASS);
        gsap.set([dot, ring], { x, y });
        currentMode = resolveCursorMode(target);
        applyVisualState();
        return;
      }

      dotX(x);
      dotY(y);
      ringX(x);
      ringY(y);

      const nextMode = resolveCursorMode(target);
      if (nextMode !== currentMode) {
        currentMode = nextMode;
        applyVisualState();
      }
    };

    const hideCursor = () => {
      if (!isVisible) return;
      isVisible = false;
      isPressed = false;
      applyVisualState();
    };

    const emitPulse = (x: number, y: number) => {
      pulseTween?.kill();
      gsap.set(pulse, {
        x,
        y,
        scale: 0.75,
        autoAlpha: 0.6,
      });
      pulseTween = gsap.to(pulse, {
        scale: 2.35,
        autoAlpha: 0,
        duration: timings.pulseDuration,
        ease: "power2.out",
        onComplete: () => {
          pulseTween = null;
        },
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hideCursor();
        document.documentElement.classList.remove(CURSOR_ACTIVE_CLASS);
        return;
      }
      showAt(event.clientX, event.clientY, event.target);
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !isVisible) return;
      const nextMode = resolveCursorMode(event.target);
      if (nextMode !== currentMode) {
        currentMode = nextMode;
        applyVisualState();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      showAt(event.clientX, event.clientY, event.target);
      isPressed = true;
      applyVisualState();
      if (currentMode !== "text") {
        emitPulse(event.clientX, event.clientY);
      }
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      isPressed = false;
      currentMode = resolveCursorMode(event.target);
      applyVisualState();
    };

    const handlePointerLeave = () => {
      hideCursor();
    };

    const handleScroll = () => {
      if (!isVisible) return;
      const target = document.elementFromPoint(lastX, lastY);
      const nextMode = resolveCursorMode(target);
      if (nextMode !== currentMode) {
        currentMode = nextMode;
        applyVisualState();
      }
    };

    const handlePointerCapChange = () => {
      if (!pointerQuery.matches) {
        hideCursor();
        document.documentElement.classList.remove(CURSOR_ACTIVE_CLASS);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("blur", handlePointerLeave);
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    reducedQuery.addEventListener("change", rebuildFollowSetters);
    pointerQuery.addEventListener("change", handlePointerCapChange);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("blur", handlePointerLeave);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave,
      );
      reducedQuery.removeEventListener("change", rebuildFollowSetters);
      pointerQuery.removeEventListener("change", handlePointerCapChange);
      pulseTween?.kill();
      gsap.killTweensOf([dot, ring, pulse]);
      document.documentElement.classList.remove(CURSOR_ACTIVE_CLASS);
    };
  }, [isDisabledRoute]);

  if (isDisabledRoute) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998] hidden overflow-hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <div
        ref={pulseRef}
        data-custom-cursor="pulse"
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-signal-blue/55 opacity-0 will-change-transform"
      />
      <div
        ref={ringRef}
        data-custom-cursor="ring"
        className="fixed left-0 top-0 h-9 w-9 rounded-full border-[1.25px] border-signal-blue/45 bg-signal-blue/[0.04] opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        data-custom-cursor="dot"
        className="fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-signal-blue opacity-0 shadow-[0_0_0_1.5px_rgba(255,255,255,0.88),0_0_12px_rgba(65,105,225,0.4)] will-change-transform"
      />
    </div>
  );
}
