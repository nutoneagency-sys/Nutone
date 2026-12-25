import { StatusDot } from "@/components/ui";
import { FinalCtaCurve } from "./final-cta-curve";

export function FinalCtaArch() {
  return (
    <div
      data-final-cta-arch=""
      className="relative mx-auto flex w-[min(220px,59vw)] items-center justify-center sm:w-[292px] lg:mx-0 lg:w-[336px] xl:w-[364px]"
    >
      <div className="relative aspect-[336/610] w-full">
        {/* Soft luminous cobalt backlight halo behind the arch crown */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[18%] -top-[6%] h-[68%] rounded-full blur-[54px]"
          style={{
            background:
              "radial-gradient(ellipse at 52% 38%, rgba(65, 105, 225, 0.24) 0%, rgba(142, 172, 245, 0.14) 54%, transparent 80%)",
          }}
        />

        {/* Gradient monolith arch body dissolving smoothly into the canvas */}
        <div
          className="relative z-10 h-full w-full overflow-hidden rounded-t-full border-x border-t border-white/85"
          style={{
            background: [
              "radial-gradient(ellipse 92% 58% at 16% 12%, rgba(28, 72, 209, 0.96) 0%, rgba(56, 104, 232, 0.72) 44%, transparent 82%)",
              "linear-gradient(150deg, rgba(46, 92, 224, 0.94) 0%, rgba(92, 134, 240, 0.70) 36%, rgba(162, 190, 250, 0.36) 66%, rgba(235, 242, 255, 0) 96%)",
            ].join(", "),
            maskImage:
              "linear-gradient(to bottom, #000000 0%, #000000 52%, rgba(0,0,0,0.68) 72%, rgba(0,0,0,0.22) 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000000 0%, #000000 52%, rgba(0,0,0,0.68) 72%, rgba(0,0,0,0.22) 88%, transparent 100%)",
          }}
        >
          {/* Inner top-right specular light wash for frosted glass depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 48% at 88% 18%, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.14) 48%, transparent 78%)",
            }}
          />

          <div className="relative z-10 flex h-[62%] w-full flex-col items-center justify-center px-6 pt-8 sm:px-8 sm:pt-10">
            <div className="flex flex-col items-start text-left">
              <p className="font-sans text-[11.5px] font-medium uppercase leading-[1.68] tracking-[0.26em] text-white/95 sm:text-[13.5px] lg:text-[15px]">
                Let&apos;s
                <br />
                Build
                <br />
                Together
              </p>
              <span
                aria-hidden="true"
                className="mt-5 h-px w-12 bg-white/80 sm:mt-6 sm:w-16"
              />
            </div>
          </div>
        </div>

        {/* Sweeping frequency curve anchored to exact arch coordinates */}
        <FinalCtaCurve />

        {/* Node dot locked directly onto (x=380, y=462) => left: 0, top: 75.7377% */}
        <div
          aria-hidden="true"
          data-final-cta-node=""
          className="pointer-events-none absolute left-0 top-[75.7377%] z-30 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          <StatusDot
            tone="active"
            halo
            className="gap-0 [&>span]:h-3.5 [&>span]:w-3.5 sm:[&>span]:h-4 sm:[&>span]:w-4 lg:[&>span]:h-[18px] lg:[&>span]:w-[18px]"
          />
        </div>
      </div>
    </div>
  );
}
