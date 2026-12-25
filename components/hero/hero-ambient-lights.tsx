export function HeroAmbientLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-visible"
    >
      {/* Diagonal luminous sheen on upper-left behind NUTONE logo */}
      <div
        className="nt-ambient-drift absolute -left-[8%] top-[8%] h-[58%] w-[36%] rounded-full blur-[54px]"
        style={{
          background:
            "radial-gradient(ellipse at 55% 45%, rgba(255, 255, 255, 0.72) 0%, rgba(220, 230, 254, 0.28) 54%, transparent 80%)",
          transform: "rotate(-22deg)",
        }}
      />
      {/* Luminous soft lens glow inside upper-right orb */}
      <div
        className="nt-ambient-drift-reverse absolute right-[4%] top-[-4%] h-[48%] w-[30%] rounded-full blur-[48px]"
        style={{
          background:
            "radial-gradient(ellipse at 40% 55%, rgba(255, 255, 255, 0.64) 0%, rgba(206, 220, 254, 0.24) 58%, transparent 82%)",
        }}
      />
      {/* Soft left wave-crest backlight bloom */}
      <div
        className="nt-ambient-drift absolute -left-[6%] bottom-[22%] h-[34%] w-[34%] rounded-full blur-[62px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 133, 237, 0.34) 0%, rgba(162, 189, 252, 0.18) 52%, transparent 80%)",
        }}
      />
      {/* Soft right wave-crest backlight bloom */}
      <div
        className="nt-ambient-drift-reverse absolute -right-[5%] bottom-[26%] h-[38%] w-[36%] rounded-full blur-[64px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 133, 237, 0.36) 0%, rgba(154, 182, 252, 0.20) 52%, transparent 80%)",
        }}
      />
      {/* Bottom-left diffused caustic reflection pool beneath the blue ribbons */}
      <div
        className="nt-ambient-drift absolute bottom-[3%] left-[6%] h-[16%] w-[30%] rounded-full blur-[42px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(65, 105, 225, 0.24) 0%, rgba(142, 172, 245, 0.14) 55%, transparent 80%)",
        }}
      />
      {/* Bottom-center diffused caustic reflection pool beneath the deep ribbon crossing */}
      <div
        className="nt-ambient-drift-reverse absolute bottom-[0%] left-[33%] h-[18%] w-[34%] rounded-full blur-[48px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(65, 105, 225, 0.22) 0%, rgba(142, 172, 245, 0.12) 56%, transparent 82%)",
        }}
      />
      {/* Bottom-right diffused caustic reflection pool beneath the right ribbon sweep */}
      <div
        className="nt-ambient-drift absolute bottom-[2%] right-[5%] h-[17%] w-[30%] rounded-full blur-[44px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(65, 105, 225, 0.26) 0%, rgba(142, 172, 245, 0.14) 54%, transparent 80%)",
        }}
      />
    </div>
  );
}
