"use client";

import { useState } from "react";
import { HeroAmbientLights } from "./hero-ambient-lights";
import { HeroContent } from "./hero-content";
import { HeroGlassOrbs } from "./hero-glass-orbs";
import { HeroIntroModal } from "./hero-intro-modal";
import { HeroWaveVideo } from "./hero-wave-video";

export function HeroSection() {
  const [introOpen, setIntroOpen] = useState(false);

  return (
    <section
      aria-label="NUTONE — Hybrid Digital Agency and Creative Studio"
      className="relative flex min-h-dvh w-full flex-col bg-transparent pt-16 sm:pt-[72px] lg:pt-[76px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible"
      >
        <HeroAmbientLights />
        <HeroGlassOrbs />
        <HeroWaveVideo />
      </div>
      <HeroContent onWatchIntro={() => setIntroOpen(true)} />
      <HeroIntroModal open={introOpen} onClose={() => setIntroOpen(false)} />
    </section>
  );
}
