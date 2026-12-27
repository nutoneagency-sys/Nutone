import { ServicesGlassOrbs } from "@/components/services/services-glass-orbs";
import { WhyUsAmbientLights } from "@/components/why-us/why-us-ambient-lights";

/**
 * Quiet atmospheric layer behind the continuous vertical FAQ flow.
 * Every orb and SVG uses fixed pixel vertical anchors (no % top/bottom) and
 * CSS containment so expanding/collapsing FAQ rows never shifts or repaints
 * the background artwork.
 */
export function FaqAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden [contain:layout_style_paint]"
    >
      {/* Upper orbital glass framing Category 01 */}
      <div className="absolute inset-x-0 top-0 h-[900px] opacity-85">
        <ServicesGlassOrbs />
      </div>

      {/* Mid-page soft cobalt wash framing Categories 02–03 */}
      <div className="absolute inset-x-0 top-[860px] h-[960px] opacity-75">
        <WhyUsAmbientLights />
      </div>

      {/* Lower-mid mirrored orbital accent framing Categories 04–05 */}
      <div className="absolute inset-x-0 top-[1680px] h-[900px] -scale-x-100 opacity-60">
        <ServicesGlassOrbs />
      </div>

      {/* Lower-left soft radial bloom (no runtime Gaussian blur filter repaint) */}
      <div
        className="nt-ambient-drift absolute -left-[12%] top-[2320px] h-[640px] w-[54%]"
        style={{
          background:
            "radial-gradient(ellipse at 35% 50%, rgba(142, 172, 245, 0.22) 0%, rgba(206, 222, 254, 0.09) 42%, transparent 72%)",
        }}
      />

      {/* Lower-right soft radial bloom */}
      <div
        className="nt-ambient-drift-reverse absolute -right-[10%] top-[2560px] h-[580px] w-[48%]"
        style={{
          background:
            "radial-gradient(ellipse at 65% 50%, rgba(65, 105, 225, 0.14) 0%, rgba(182, 204, 252, 0.07) 42%, transparent 72%)",
        }}
      />

      {/* Gentle white readability veil down the central reading column */}
      <div
        className="absolute inset-y-0 left-1/2 w-[min(100%,1080px)] -translate-x-1/2"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 14%, rgba(255,255,255,0.56) 50%, rgba(255,255,255,0.42) 86%, transparent 100%)",
        }}
      />
    </div>
  );
}
