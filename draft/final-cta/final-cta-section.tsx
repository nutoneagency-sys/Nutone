"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { scrollToElement } from "@/lib/scroll";
import { FinalCtaAmbientLights } from "./final-cta-ambient-lights";
import { FinalCtaArch } from "./final-cta-arch";
import { FinalCtaContent } from "./final-cta-content";
import { FinalCtaFooter } from "./final-cta-footer";
import { FinalCtaOrbitalLines } from "./final-cta-orbital-lines";
import { FinalCtaProjectModal } from "./final-cta-project-modal";

ensureGsapRegistered();

export function FinalCtaSection() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasEnteredRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        const targets = [
          "[data-final-cta-eyebrow]",
          "[data-final-cta-heading]",
          "[data-final-cta-copy]",
          "[data-final-cta-actions]",
          "[data-final-cta-arch]",
          "[data-final-cta-footer]",
        ];

        const alreadyPastThreshold =
          section.getBoundingClientRect().top < window.innerHeight * 0.88;

        if (reduceMotion || hasEnteredRef.current || alreadyPastThreshold) {
          hasEnteredRef.current = true;
          gsap.set(targets, { clearProps: "transform,opacity,visibility" });
          return;
        }

        const entranceTl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
            refreshPriority: 0,
            onEnter: () => {
              hasEnteredRef.current = true;
              if (
                section.getBoundingClientRect().top <
                -window.innerHeight * 0.15
              ) {
                entranceTl.progress(1);
              }
            },
          },
          onComplete: () => {
            hasEnteredRef.current = true;
            gsap.set(targets, { clearProps: "transform,opacity,visibility" });
          },
        });

        entranceTl
          .from("[data-final-cta-eyebrow]", {
            y: isDesktop ? 16 : 10,
            autoAlpha: 0,
            duration: isDesktop ? 0.52 : 0.36,
          })
          .from(
            "[data-final-cta-heading]",
            {
              y: isDesktop ? 26 : 14,
              autoAlpha: 0,
              duration: isDesktop ? 0.64 : 0.42,
            },
            "<0.08"
          )
          .from(
            "[data-final-cta-copy]",
            {
              y: isDesktop ? 18 : 10,
              autoAlpha: 0,
              duration: isDesktop ? 0.52 : 0.36,
            },
            "<0.1"
          )
          .from(
            "[data-final-cta-actions]",
            {
              y: isDesktop ? 16 : 10,
              autoAlpha: 0,
              duration: isDesktop ? 0.48 : 0.34,
            },
            "<0.1"
          )
          .from(
            "[data-final-cta-arch]",
            {
              y: isDesktop ? 30 : 18,
              autoAlpha: 0,
              duration: isDesktop ? 0.72 : 0.48,
            },
            "<0.04"
          )
          .from(
            "[data-final-cta-footer]",
            {
              y: 12,
              autoAlpha: 0,
              duration: isDesktop ? 0.46 : 0.32,
            },
            "<0.16"
          );
      },
      section
    );

    return () => mm.revert();
  }, []);

  const handleLearnMore = () => {
    scrollToElement("about");
  };

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-transparent"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <FinalCtaAmbientLights />
        <FinalCtaOrbitalLines />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-9 px-5 pt-14 sm:gap-12 sm:px-8 sm:pt-24 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-8 lg:px-14 lg:pt-20 xl:px-16">
        <FinalCtaContent
          onStartProject={() => setProjectModalOpen(true)}
          onLearnMore={handleLearnMore}
        />

        <div className="flex w-full items-center justify-center lg:justify-end lg:pr-4 xl:pr-8">
          <FinalCtaArch />
        </div>
      </div>

      <FinalCtaFooter />

      <FinalCtaProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />
    </section>
  );
}
