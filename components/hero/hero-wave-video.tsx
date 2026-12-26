"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

export function HeroWaveVideo() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    video.defaultMuted = true;
    video.muted = true;

    let isInView = true;
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const syncPlayback = () => {
      if (document.hidden || !isInView) {
        video.pause();
        return;
      }
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Autoplay may wait for user interaction under strict browser policies.
        });
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isInView = entry.isIntersecting;
              syncPlayback();
            },
            { threshold: 0.01 },
          )
        : null;
    observer?.observe(wrapper);

    if (!prefersReducedMotion()) {
      syncPlayback();
    } else {
      video.pause();
    }

    video.addEventListener("loadeddata", syncPlayback);
    video.addEventListener("canplay", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotionQuery.addEventListener("change", syncPlayback);

    return () => {
      observer?.disconnect();
      video.removeEventListener("loadeddata", syncPlayback);
      video.removeEventListener("canplay", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotionQuery.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 sm:-bottom-12 z-[3] flex justify-center overflow-hidden mix-blend-multiply"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 4%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 4%, black 92%, transparent 100%)",
      }}
    >
      <div className="relative aspect-video w-[142%] max-w-none shrink-0 sm:w-[116%] lg:w-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/media/hero-wave-poster.webp"
          className="h-full w-full object-cover object-bottom brightness-[1.015] contrast-[1.03] saturate-[1.12]"
        >
          <source src="/media/hero-wave.webm" type="video/webm" />
          <source src="/media/hero-wave.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
