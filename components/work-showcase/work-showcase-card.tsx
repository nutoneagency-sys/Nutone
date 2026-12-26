"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import {
  memo,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Badge, Card, StatusDot } from "@/components/ui";
import { SectionLink } from "@/components/ui/section-link";
import { cn } from "@/lib/cn";
import { gsap } from "@/lib/gsap";
import type { ProjectItem } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/scroll";

export interface WorkShowcaseCardProps {
  project: ProjectItem;
  index?: number;
  isActive: boolean;
  isPeek?: boolean;
  variant?: "stage" | "grid";
  onActivate?: (index: number) => void;
}

interface TiltQuickSetters {
  rotateX: gsap.QuickToFunc;
  rotateY: gsap.QuickToFunc;
  glareX: gsap.QuickToFunc;
  glareY: gsap.QuickToFunc;
  glareAutoAlpha: gsap.QuickToFunc;
}

const MAX_TILT_DEG = 5;
const CARD_SHADOW_CLASS =
  "shadow-[0_26px_56px_-26px_rgba(31,61,150,0.28),0_4px_14px_rgba(11,15,26,0.05),inset_0_1.5px_0_rgba(255,255,255,1)]";

function isFinePointerAllowed(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !prefersReducedMotion()
  );
}

export const WorkShowcaseCard = memo(function WorkShowcaseCard({
  project,
  index = 0,
  isActive,
  isPeek = false,
  variant = "stage",
  onActivate,
}: WorkShowcaseCardProps) {
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const quickRef = useRef<TiltQuickSetters | null>(null);
  const tiltRectRef = useRef<DOMRect | null>(null);
  const isTiltingRef = useRef(false);

  const tiltEnabled = variant === "grid" || isActive;

  useEffect(() => {
    if (tiltEnabled) return;

    const tiltEl = tiltRef.current;
    const glareEl = glareRef.current;
    tiltRectRef.current = null;

    if (isTiltingRef.current || quickRef.current) {
      isTiltingRef.current = false;
      if (tiltEl) {
        gsap.killTweensOf(tiltEl);
        gsap.set(tiltEl, { clearProps: "transform" });
      }
      if (glareEl) {
        gsap.killTweensOf(glareEl);
        gsap.set(glareEl, { autoAlpha: 0 });
      }
    }
    quickRef.current = null;
  }, [tiltEnabled]);

  useEffect(() => {
    const tiltEl = tiltRef.current;
    const glareEl = glareRef.current;
    return () => {
      if (tiltEl) gsap.killTweensOf(tiltEl);
      if (glareEl) gsap.killTweensOf(glareEl);
      quickRef.current = null;
      tiltRectRef.current = null;
      isTiltingRef.current = false;
    };
  }, []);

  const ensureQuickSetters = (): TiltQuickSetters | null => {
    if (quickRef.current) return quickRef.current;
    const tiltEl = tiltRef.current;
    const glareEl = glareRef.current;
    if (!tiltEl || !glareEl) return null;

    quickRef.current = {
      rotateX: gsap.quickTo(tiltEl, "rotateX", {
        duration: 0.36,
        ease: "power3.out",
      }),
      rotateY: gsap.quickTo(tiltEl, "rotateY", {
        duration: 0.36,
        ease: "power3.out",
      }),
      glareX: gsap.quickTo(glareEl, "xPercent", {
        duration: 0.42,
        ease: "power3.out",
      }),
      glareY: gsap.quickTo(glareEl, "yPercent", {
        duration: 0.42,
        ease: "power3.out",
      }),
      glareAutoAlpha: gsap.quickTo(glareEl, "autoAlpha", {
        duration: 0.28,
        ease: "power2.out",
      }),
    };
    return quickRef.current;
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled || event.pointerType !== "mouse") return;
    if (!isFinePointerAllowed()) return;

    const tiltEl = tiltRef.current;
    if (!tiltEl) return;

    gsap.set(tiltEl, { transformPerspective: 1200 });
    tiltRectRef.current = tiltEl.getBoundingClientRect();
    isTiltingRef.current = true;
    ensureQuickSetters();
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled || event.pointerType !== "mouse") return;
    if (!isTiltingRef.current) {
      if (!isFinePointerAllowed() || !tiltRef.current) return;
      gsap.set(tiltRef.current, { transformPerspective: 1200 });
      tiltRectRef.current = tiltRef.current.getBoundingClientRect();
      isTiltingRef.current = true;
    }

    const quick = ensureQuickSetters();
    const rect =
      tiltRectRef.current ?? tiltRef.current?.getBoundingClientRect();
    if (!quick || !rect || rect.width <= 0 || rect.height <= 0) return;

    const clampedX = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width),
    );
    const clampedY = Math.max(
      0,
      Math.min(1, (event.clientY - rect.top) / rect.height),
    );

    quick.rotateY((clampedX - 0.5) * 2 * MAX_TILT_DEG);
    quick.rotateX((0.5 - clampedY) * 2 * MAX_TILT_DEG);
    quick.glareX((clampedX - 0.5) * 44);
    quick.glareY((clampedY - 0.5) * 44);
    quick.glareAutoAlpha(0.55);
  };

  const handlePointerLeave = () => {
    tiltRectRef.current = null;
    if (!isTiltingRef.current) return;
    isTiltingRef.current = false;

    const quick = quickRef.current;
    if (!quick) return;
    quick.rotateX(0);
    quick.rotateY(0);
    quick.glareAutoAlpha(0);
  };

  const isInteractiveView = variant === "grid" || isActive;

  return (
    <div
      className="h-full w-full"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={tiltRef} data-showcase-tilt="" className="h-full w-full">
        <Card
          surface="solid"
          interactive={variant === "grid"}
          className={cn(
            "group relative flex h-full w-full flex-col rounded-[24px] sm:rounded-[28px]",
            CARD_SHADOW_CLASS,
            variant === "stage"
              ? "aspect-[1.08/1] sm:aspect-[1.52/1]"
              : "aspect-[1.46/1]",
          )}
        >
          {/* Full-bleed project visual */}
          <div className="absolute inset-0 overflow-hidden bg-[var(--color-canvas-subtle)]">
            <div data-showcase-card-media="" className="relative h-full w-full">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                loading="lazy"
                draggable={false}
                quality={85}
                sizes={
                  variant === "grid"
                    ? "(max-width: 639px) 94vw, (max-width: 1023px) 48vw, 580px"
                    : "(max-width: 639px) 92vw, (max-width: 1023px) 78vw, 580px"
                }
                className={cn(
                  "object-cover object-[50%_24%] transition-transform duration-500 ease-[var(--ease-frequency)]",
                  isInteractiveView && "group-hover:scale-[1.035]",
                )}
              />
            </div>

            {/* Subtle top glass refraction tint matching light-first brand palette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_12%_8%,rgba(195,214,253,0.24),transparent_58%)]"
            />
          </div>

          {/* Smooth bottom frosted glass gradient wash for crisp Navy text contrast (no blur over images) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,transparent_0%,transparent_52%,rgba(246,249,255,0.46)_66%,rgba(249,251,255,0.92)_80%,rgba(255,255,255,0.98)_100%)]"
          />

          {/* Dynamic 3D glass specular highlight (visibility hidden until hover) */}
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none invisible absolute -inset-[22%] z-10 opacity-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.52)_0%,rgba(255,255,255,0.14)_34%,transparent_66%)]"
          />

          {/* Soft translucent edge ring inside glass frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-inset ring-[rgba(206,220,252,0.72)]"
          />

          {/* Bottom editorial card metadata */}
          <div
            className={cn(
              "relative z-20 mt-auto flex flex-col justify-end",
              variant === "stage"
                ? "px-5 pb-5 pt-6 sm:px-7 sm:pb-6 sm:pt-8"
                : "px-5 pb-5 pt-6",
            )}
          >
            <div>
              <Badge
                variant="lavender"
                size="sm"
                className="inline-flex items-center gap-2 !border-white/95 !bg-white/92 px-3 py-1 text-[11.5px] font-semibold text-navy shadow-[0_6px_16px_-8px_rgba(36,68,162,0.22)] sm:text-[12px]"
              >
                <StatusDot tone="active" />
                <span>{project.categoryLabel}</span>
              </Badge>
            </div>

            <div className="mt-2.5 flex items-end justify-between gap-4 sm:mt-3">
              <div className="min-w-0">
                <h3
                  className={cn(
                    "font-display font-semibold leading-[1.2] tracking-[-0.022em] text-navy",
                    variant === "stage"
                      ? "text-[19px] sm:text-[23px] lg:text-[25px]"
                      : "text-[18.5px]",
                  )}
                >
                  {project.title}
                </h3>
                <p
                  className={cn(
                    "mt-1 font-medium leading-[1.45] text-ink-secondary line-clamp-1 sm:line-clamp-2",
                    variant === "stage"
                      ? "text-[13px] sm:text-[14.5px]"
                      : "text-[13.5px]",
                  )}
                >
                  {project.description}
                </p>
              </div>

              {isInteractiveView ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[rgba(28,52,118,0.24)] bg-white/80 text-navy shadow-[0_6px_16px_-8px_rgba(36,68,162,0.2)] transition-[color,background-color,border-color,box-shadow,transform,translate,scale] duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:!border-signal-blue group-hover:!bg-signal-blue group-hover:text-white group-hover:shadow-[var(--glow-signal-sm)]",
                    variant === "stage"
                      ? "h-10 w-10 sm:h-11 sm:w-11"
                      : "h-10 w-10",
                  )}
                >
                  <ArrowRight size={17} strokeWidth={1.85} />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[rgba(28,52,118,0.2)] bg-white/75 text-navy/80 sm:h-11 sm:w-11"
                >
                  <ArrowRight size={17} strokeWidth={1.85} />
                </span>
              )}
            </div>
          </div>

          {/* Non-nested clickable trigger for the peeking neighbor card */}
          {!isInteractiveView && isPeek && onActivate && (
            <button
              type="button"
              onClick={() => onActivate(index)}
              aria-label={`Focus ${project.title}`}
              className="nt-focus-ring absolute inset-0 z-30 cursor-pointer rounded-[inherit] bg-transparent"
            />
          )}

          {/* Single full-card link to start-project CTA (preserves carousel drag via data-card-hit-area) */}
          {isInteractiveView && (
            <SectionLink
              href="/#final-cta"
              scrollTarget="final-cta"
              data-card-hit-area=""
              draggable={false}
              aria-label={`Start your project with NUTONE — ${project.title}`}
              className="nt-focus-ring absolute inset-0 z-30 cursor-pointer rounded-[inherit]"
            >
              <span className="sr-only">
                Start your project with NUTONE
              </span>
            </SectionLink>
          )}
        </Card>
      </div>
    </div>
  );
});
