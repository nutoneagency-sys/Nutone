"use client";

import { useEffect, useRef } from "react";

const VIDEO_MASK_STYLE = {
  maskImage:
    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 16%, rgba(0,0,0,0.48) 32%, rgba(0,0,0,0.92) 48%, black 60%, black 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 86%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 16%, rgba(0,0,0,0.48) 32%, rgba(0,0,0,0.92) 48%, black 60%, black 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 86%, transparent 100%)",
  maskComposite: "intersect" as const,
  WebkitMaskComposite: "source-in" as const,
};

export function NavOverlayWaveVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    const syncPlayback = () => {
      if (document.hidden) {
        video.pause();
        return;
      }
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Autoplay may be blocked under strict browser policies.
        });
      }
    };

    syncPlayback();
    video.addEventListener("loadeddata", syncPlayback);
    video.addEventListener("canplay", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      video.pause();
      video.removeEventListener("loadeddata", syncPlayback);
      video.removeEventListener("canplay", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3] overflow-hidden mix-blend-multiply opacity-25"
    >
      <div
        className="absolute -right-[24%] bottom-[2%] aspect-video w-[142%] max-w-none opacity-20 sm:-right-[14%] sm:bottom-[6%] sm:w-[105%] sm:opacity-34 lg:-right-[6%] lg:bottom-auto lg:top-[52%] lg:w-[66%] lg:-translate-y-1/2 lg:opacity-82 xl:-right-[4%] xl:w-[62%] xl:opacity-88"
        style={VIDEO_MASK_STYLE}
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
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
