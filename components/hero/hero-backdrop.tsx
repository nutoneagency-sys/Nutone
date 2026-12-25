const HERO_BACKDROP_IMAGE = [
  // Narrow luminous white oval behind headline & CTAs so surrounding sky stays rich periwinkle
  "radial-gradient(ellipse 38% 44% at 50% 36%, rgba(252, 252, 255, 0.92) 0%, rgba(246, 247, 254, 0.58) 54%, transparent 86%)",
  // Top-center soft atmospheric glow
  "radial-gradient(ellipse 36% 26% at 50% 4%, rgba(248, 249, 255, 0.84) 0%, rgba(235, 239, 254, 0.34) 56%, transparent 100%)",
  // Left mid-edge deep periwinkle bloom sweeping behind left wave crest
  "radial-gradient(ellipse 46% 60% at 0% 56%, rgba(154, 183, 252, 0.80) 0%, rgba(196, 211, 252, 0.44) 50%, transparent 80%)",
  // Right mid-edge deep periwinkle bloom sweeping behind right wave & upper orbital arcs
  "radial-gradient(ellipse 46% 64% at 100% 44%, rgba(148, 178, 252, 0.82) 0%, rgba(192, 209, 252, 0.45) 50%, transparent 82%)",
  // Top-left corner cool periwinkle wash
  "radial-gradient(ellipse 40% 38% at 0% 0%, rgba(182, 202, 253, 0.72) 0%, transparent 74%)",
  // Top-right corner cool periwinkle wash
  "radial-gradient(ellipse 38% 36% at 100% 0%, rgba(180, 200, 253, 0.72) 0%, transparent 74%)",
  // Bottom-horizon periwinkle base
  "radial-gradient(ellipse 70% 36% at 50% 100%, rgba(178, 199, 253, 0.60) 0%, rgba(218, 227, 253, 0.36) 56%, transparent 86%)",
  // Base vertical tone gradient
  "linear-gradient(180deg, #DDE4FD 0%, #E7ECFD 38%, #DFE7FD 74%, #E4EBFD 100%)",
].join(", ");

export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-30"
      style={{ backgroundImage: HERO_BACKDROP_IMAGE }}
    />
  );
}
