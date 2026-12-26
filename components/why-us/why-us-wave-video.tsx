"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

export function WhyUsWaveVideo() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    video.defaultMuted = true;
    video.muted = true;

    let isInView = false;
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const syncPlayback = () => {
      if (document.hidden || !isInView) {
        video.pause();
        return;
      }
      if (video.preload === "none") {
        video.preload = "auto";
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
            { rootMargin: "320px 0px", threshold: 0.01 },
          )
        : null;
    observer?.observe(wrapper);

    if (!observer && !prefersReducedMotion()) {
      isInView = true;
      syncPlayback();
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
      className="pointer-events-none -bottom-20 opacity-25 absolute inset-0 z-[6] overflow-hidden mix-blend-multiply"
    >
      <div
        className="absolute -right-[22%] bottom-[2%] aspect-video w-[148%] max-w-none opacity-32 sm:-right-[14%] sm:bottom-[6%] sm:w-[110%] sm:opacity-42 lg:-right-[8%] lg:bottom-auto lg:top-[47%] lg:w-[72%] lg:-translate-y-1/2 lg:opacity-95 xl:-right-[6%] xl:w-[68%]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.06) 14%, rgba(0,0,0,0.42) 30%, rgba(0,0,0,0.92) 46%, black 58%, black 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 82%, transparent 98%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.06) 14%, rgba(0,0,0,0.42) 30%, rgba(0,0,0,0.92) 46%, black 58%, black 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 82%, transparent 98%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="none"
          poster="/media/why-us-wave-poster.webp"
          className="h-full w-full object-cover object-center brightness-[1.015] contrast-[1.03] saturate-[1.12]"
        >
          <source src="/media/why-us-wave.webm" type="video/webm" />
          <source src="/media/why-us-wave.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
