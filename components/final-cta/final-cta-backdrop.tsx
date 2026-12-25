export function FinalCtaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 12%, rgba(0,0,0,0.38) 26%, black 40%, black 62%, rgba(0,0,0,0.34) 80%, rgba(0,0,0,0.06) 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 12%, rgba(0,0,0,0.38) 26%, black 40%, black 62%, rgba(0,0,0,0.34) 80%, rgba(0,0,0,0.06) 92%, transparent 100%)",
      }}
    >
      {/* Subtle cool periwinkle wash along left-center */}
      <div
        className="nt-ambient-drift absolute -left-[10%] top-[8%] h-[60%] w-[46%] rounded-full blur-[96px]"
        style={{
          background:
            "radial-gradient(ellipse at 35% 45%, rgba(186, 206, 253, 0.24) 0%, rgba(220, 232, 254, 0.12) 54%, transparent 82%)",
        }}
      />

      {/* Luminous sky-blue wash centered along the right horizon */}
      <div
        className="nt-ambient-drift-reverse absolute -right-[8%] top-[14%] h-[66%] w-[48%] rounded-full blur-[94px]"
        style={{
          background:
            "radial-gradient(ellipse at 70% 48%, rgba(154, 186, 252, 0.26) 0%, rgba(204, 220, 254, 0.14) 54%, transparent 82%)",
        }}
      />

      {/* Gentle cool bloom beneath bottom-left dome */}
      <div
        className="nt-ambient-drift absolute -left-[6%] bottom-[4%] h-[54%] w-[42%] rounded-full blur-[92px]"
        style={{
          background:
            "radial-gradient(ellipse at 38% 58%, rgba(162, 194, 253, 0.24) 0%, rgba(214, 228, 254, 0.12) 56%, transparent 82%)",
        }}
      />

      {/* Faint lower-right cool tint matching the shared canvas */}
      <div
        className="absolute -right-[4%] bottom-[8%] h-[46%] w-[40%] rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at 65% 60%, rgba(188, 208, 254, 0.18) 0%, rgba(226, 236, 254, 0.08) 56%, transparent 82%)",
        }}
      />

      {/* Soft white clearing behind headline & CTAs without creating a hard band */}
      <div
        className="absolute left-1/2 top-[48%] h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[72px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255, 255, 255, 0.68) 0%, rgba(248, 250, 255, 0.36) 54%, transparent 80%)",
        }}
      />
    </div>
  );
}
