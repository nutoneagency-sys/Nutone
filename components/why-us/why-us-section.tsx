"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { WHY_US_ITEMS, type WhyUsItem } from "@/lib/why-us";
import { WhyUsActions } from "./why-us-actions";
import { WhyUsAmbientLights } from "./why-us-ambient-lights";
import { WhyUsDetailModal } from "./why-us-detail-modal";
import { WhyUsFooter } from "./why-us-footer";
import { WhyUsGlassOrbs } from "./why-us-glass-orbs";
import { WhyUsGrid } from "./why-us-grid";
import { WhyUsHeader } from "./why-us-header";
import { WhyUsWaveVideo } from "./why-us-wave-video";

ensureGsapRegistered();

export function WhyUsSection() {
  const [selectedItem, setSelectedItem] = useState<WhyUsItem | null>(null);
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
          "[data-why-us-eyebrow]",
          "[data-why-us-heading]",
          "[data-why-us-copy]",
          "[data-why-us-card]",
          "[data-why-us-actions]",
          "[data-why-us-footer]",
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
          .from("[data-why-us-eyebrow]", {
            y: isDesktop ? 16 : 10,
            autoAlpha: 0,
            duration: isDesktop ? 0.5 : 0.36,
          })
          .from(
            "[data-why-us-heading]",
            {
              y: isDesktop ? 24 : 14,
              autoAlpha: 0,
              duration: isDesktop ? 0.6 : 0.42,
            },
            "<0.08"
          )
          .from(
            "[data-why-us-copy]",
            {
              y: isDesktop ? 16 : 10,
              autoAlpha: 0,
              duration: isDesktop ? 0.48 : 0.36,
            },
            "<0.08"
          )
          .from(
            "[data-why-us-card]",
            {
              y: isDesktop ? 18 : 12,
              autoAlpha: 0,
              duration: isDesktop ? 0.46 : 0.34,
              stagger: isDesktop ? 0.055 : 0.04,
            },
            "<0.08"
          )
          .from(
            "[data-why-us-actions]",
            {
              y: isDesktop ? 14 : 10,
              autoAlpha: 0,
              duration: isDesktop ? 0.44 : 0.32,
            },
            "<0.12"
          )
          .from(
            "[data-why-us-footer]",
            {
              y: 10,
              autoAlpha: 0,
              duration: isDesktop ? 0.4 : 0.3,
            },
            "<0.14"
          );
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      aria-labelledby="why-us-heading"
      className="relative flex w-full flex-col justify-between overflow-hidden bg-transparent lg:min-h-[min(100dvh,900px)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <WhyUsAmbientLights />
        <WhyUsGlassOrbs />
        <WhyUsWaveVideo />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-6 pt-20 sm:px-8 sm:pb-8 sm:pt-24 lg:px-14 lg:pb-8 lg:pt-24 xl:px-16">
        <WhyUsHeader />
        <WhyUsGrid items={WHY_US_ITEMS} onSelectItem={setSelectedItem} />
        <WhyUsActions />
      </div>

      <WhyUsFooter />

      <WhyUsDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}
