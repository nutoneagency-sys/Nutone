import Image from "next/image";
import { SERVICES_HERO } from "@/lib/services-page";

export function ServicesHeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center sm:max-w-[500px] lg:max-w-[580px]">
      <div
        aria-hidden="true"
        className="nt-ambient-drift pointer-events-none absolute inset-[12%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(65, 105, 225, 0.16) 0%, rgba(168, 196, 252, 0.09) 52%, transparent 78%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%] rounded-full border border-signal-blue/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[15%] rounded-full border border-dashed border-navy/8"
      />

      <div
        className="relative aspect-square w-full mix-blend-multiply"
        style={{
          maskImage:
            "radial-gradient(ellipse 52% 52% at 50% 50%, black 66%, rgba(0,0,0,0.55) 84%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 52% 52% at 50% 50%, black 66%, rgba(0,0,0,0.55) 84%, transparent 100%)",
        }}
      >
        <Image
          src={SERVICES_HERO.heroImageSrc}
          alt={SERVICES_HERO.heroImageAlt}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 500px, 580px"
          quality={85}
          className="object-contain object-center brightness-[1.03] contrast-[1.04] saturate-[1.06]"
        />
      </div>
    </div>
  );
}
