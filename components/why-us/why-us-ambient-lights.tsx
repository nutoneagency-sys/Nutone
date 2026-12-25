export function WhyUsAmbientLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, black 28%, black 70%, rgba(0,0,0,0.28) 86%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, black 28%, black 70%, rgba(0,0,0,0.28) 86%, transparent 100%)",
      }}
    >
      {/* Upper-right soft periwinkle atmospheric glow framing the ribbon wave */}
      <div
        className="nt-ambient-drift-reverse absolute -right-[6%] top-[2%] h-[68%] w-[54%] rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at 58% 48%, rgba(164, 192, 253, 0.34) 0%, rgba(206, 222, 254, 0.16) 54%, transparent 82%)",
        }}
      />

      {/* Mid-right cobalt aura sitting softly behind the sweeping blue ribbon */}
      <div
        className="nt-ambient-drift absolute right-[6%] top-[28%] h-[50%] w-[40%] rounded-full blur-[82px]"
        style={{
          background:
            "radial-gradient(circle, rgba(132, 168, 250, 0.22) 0%, rgba(188, 208, 253, 0.10) 56%, transparent 82%)",
        }}
      />

      {/* Bright soft white clearing behind the left headline and glass cards */}
      <div
        className="absolute left-[26%] top-[48%] h-[78%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255, 255, 255, 0.78) 0%, rgba(247, 250, 255, 0.44) 56%, transparent 84%)",
        }}
      />
    </div>
  );
}
