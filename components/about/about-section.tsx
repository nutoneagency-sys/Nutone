import { AboutDivider } from "./about-divider";
import { AboutIntro } from "./about-intro";
import { AboutNarrative } from "./about-narrative";
import { AboutTagline } from "./about-tagline";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex w-full flex-col bg-transparent pb-8 pt-20 sm:pb-10 sm:pt-32 lg:pb-12 lg:pt-40"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.26fr)_auto_minmax(0,0.85fr)] lg:gap-10 xl:grid-cols-[minmax(0,1.12fr)_auto_minmax(0,0.88fr)] xl:gap-14">
          <AboutIntro />
          <AboutDivider />
          <AboutNarrative />
        </div>

        <AboutTagline />
      </div>
    </section>
  );
}
