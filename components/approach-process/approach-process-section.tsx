import { APPROACH_PROCESS_STAGES } from "@/lib/approach-process";
import { ApproachProcessBackdrop } from "./approach-process-backdrop";
import { ApproachProcessFooter } from "./approach-process-footer";
import { ApproachProcessHeader } from "./approach-process-header";
import { ApproachProcessJourney } from "./approach-process-journey";

export function ApproachProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="approach-process-heading"
      className="relative w-full overflow-x-clip bg-transparent py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <ApproachProcessBackdrop />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-8 xl:px-10">
        <ApproachProcessHeader />
        <ApproachProcessJourney stages={APPROACH_PROCESS_STAGES} />
        <ApproachProcessFooter />
      </div>
    </section>
  );
}
