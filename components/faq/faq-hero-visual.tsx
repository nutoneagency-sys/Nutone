import Image from "next/image";

/**
 * Bespoke isometric frosted-glass & Signal Blue frequency sculpture generated
 * specifically for /faq. Blended directly onto the light canvas with zero frame
 * so it can be swapped or animated independently later.
 */
export function FaqHeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center sm:max-w-[480px] lg:max-w-[560px]">
      {/* Whisper-soft luminous cobalt halo behind the glass sculpture */}
      <div
        aria-hidden="true"
        className="nt-ambient-drift pointer-events-none absolute inset-[14%] rounded-full blur-[68px]"
        style={{
          background:
            "radial-gradient(circle, rgba(65, 105, 225, 0.18) 0%, rgba(168, 196, 252, 0.10) 56%, transparent 82%)",
        }}
      />

      {/* Precision hairline calibration frame subtly grounding the sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8%] rounded-full border border-signal-blue/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[16%] rounded-full border border-dashed border-navy/8"
      />

      {/* Seamless blended 3D visual ready to animate independently */}
      <div
        data-faq-hero-visual=""
        className="relative aspect-square w-full mix-blend-multiply"
        style={{
          maskImage:
            "radial-gradient(ellipse 50% 50% at 50% 50%, black 66%, rgba(0,0,0,0.6) 84%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 50% 50% at 50% 50%, black 66%, rgba(0,0,0,0.6) 84%, transparent 100%)",
        }}
      >
        <Image
          src="/media/faq-hero-visual.jpg"
          alt="Abstract translucent glass planes and Signal Blue curved frequency ribbons representing structured answers and clarity"
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 480px, 560px"
          quality={85}
          className="object-contain object-center brightness-[1.03] contrast-[1.04] saturate-[1.08]"
        />
      </div>
    </div>
  );
}
