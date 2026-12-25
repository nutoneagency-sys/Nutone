export function NavOverlayAmbientLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      {/* Upper-right soft periwinkle atmospheric glow framing the wave video */}
      <div
        className="nt-ambient-drift-reverse absolute -right-[6%] top-[4%] h-[68%] w-[54%] rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at 58% 48%, rgba(164, 192, 253, 0.38) 0%, rgba(206, 222, 254, 0.18) 54%, transparent 82%)",
        }}
      />

      {/* Mid-right cobalt aura sitting softly behind the sweeping blue ribbon */}
      <div
        className="nt-ambient-drift absolute right-[4%] top-[30%] h-[52%] w-[42%] rounded-full blur-[82px]"
        style={{
          background:
            "radial-gradient(circle, rgba(132, 168, 250, 0.28) 0%, rgba(188, 208, 253, 0.12) 56%, transparent 82%)",
        }}
      />

      {/* Lower-right cool ambient bounce echo beneath the ribbon tail */}
      <div
        className="nt-ambient-drift-reverse absolute bottom-[2%] right-[10%] h-[36%] w-[38%] rounded-full blur-[78px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(65, 105, 225, 0.16) 0%, rgba(164, 192, 253, 0.10) 56%, transparent 82%)",
        }}
      />

      {/* Bright soft white clearing behind the left navigation list */}
      <div
        className="absolute left-[22%] top-[50%] h-[82%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255, 255, 255, 0.82) 0%, rgba(247, 250, 255, 0.48) 56%, transparent 84%)",
        }}
      />
    </div>
  );
}
