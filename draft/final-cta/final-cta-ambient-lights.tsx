export function FinalCtaAmbientLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.05) 12%, rgba(0,0,0,0.18) 24%, rgba(0,0,0,0.44) 38%, rgba(0,0,0,0.78) 52%, black 66%, black 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.05) 12%, rgba(0,0,0,0.18) 24%, rgba(0,0,0,0.44) 38%, rgba(0,0,0,0.78) 52%, black 66%, black 100%)",
      }}
    >
      {/* Top-right soft periwinkle glow easing in smoothly below the section boundary */}
      <div
        className="nt-ambient-drift-reverse absolute -right-[8%] top-[8%] h-[76%] w-[56%] rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at 60% 48%, rgba(164, 192, 253, 0.34) 0%, rgba(202, 220, 254, 0.16) 54%, transparent 82%)",
        }}
      />

      {/* Mid-right soft cobalt atmospheric bloom framing the arch monolith */}
      <div
        className="nt-ambient-drift absolute right-[4%] top-[32%] h-[56%] w-[44%] rounded-full blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, rgba(132, 168, 250, 0.24) 0%, rgba(188, 208, 253, 0.12) 56%, transparent 82%)",
        }}
      />

      {/* Bright bottom-right wash where the arch dissolves smoothly */}
      <div
        className="absolute -bottom-[10%] right-[0%] h-[48%] w-[56%] rounded-full blur-[72px]"
        style={{
          background:
            "radial-gradient(ellipse at 62% 72%, rgba(186, 208, 254, 0.32) 0%, rgba(224, 234, 254, 0.16) 56%, transparent 84%)",
        }}
      />

      {/* Subtle cool upper-left edge wash matching the global canvas edge tint */}
      <div
        className="nt-ambient-drift absolute -left-[12%] top-[8%] h-[56%] w-[40%] rounded-full blur-[86px]"
        style={{
          background:
            "radial-gradient(ellipse at 40% 48%, rgba(196, 214, 254, 0.18) 0%, rgba(224, 234, 254, 0.08) 54%, transparent 82%)",
        }}
      />

      {/* Soft white clearing behind headline & CTAs without creating a hard top band */}
      <div
        className="absolute left-[24%] top-[52%] h-[60%] w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[68px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255, 255, 255, 0.72) 0%, rgba(247, 250, 255, 0.42) 54%, transparent 82%)",
        }}
      />
    </div>
  );
}
