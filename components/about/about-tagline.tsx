import { SITE_TAGLINE } from "@/lib/site";

export function AboutTagline() {
  return (
    <div className="mt-14 flex items-center justify-start gap-3.5 sm:mt-16 sm:gap-4 lg:mt-20 lg:justify-end">
      <span
        aria-hidden="true"
        className="h-px w-10 bg-signal-blue/70 sm:w-12"
      />
      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-signal-blue sm:text-[13px]">
        {SITE_TAGLINE}
      </p>
    </div>
  );
}
