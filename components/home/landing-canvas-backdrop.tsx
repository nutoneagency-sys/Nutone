// Viewport-sized fixed backdrop (3 lightweight gradients rasterized once) instead of
// 16 full-document (~7,700px) overlapping gradients that stall scroll rasterization and
// exhaust GPU tile memory on high-DPR displays. Kept fixed outside #smooth-wrapper
// so ScrollSmoother's content transform does not break viewport coverage.
const VIEWPORT_CANVAS_IMAGE = [
  "radial-gradient(ellipse 56% 70% at 50% 46%, rgba(255, 255, 255, 0.92) 0%, rgba(246, 249, 255, 0.48) 54%, transparent 100%)",
  "linear-gradient(90deg, rgba(164, 190, 253, 0.30) 0%, rgba(204, 218, 253, 0.13) 18%, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0) 60%, rgba(200, 216, 253, 0.14) 82%, rgba(158, 185, 253, 0.32) 100%)",
  "linear-gradient(180deg, #F4F7FE 0%, #FFFFFF 36%, #F1F5FD 100%)",
].join(", ");

export function LandingCanvasBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-clip"
      style={{ backgroundImage: VIEWPORT_CANVAS_IMAGE }}
    />
  );
}
