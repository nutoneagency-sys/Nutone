export function ApproachHeader() {
  return (
    <header className="flex max-w-[780px] flex-col items-start text-left">
      <div className="inline-flex items-center gap-3.5">
        <span aria-hidden="true" className="h-px w-10 bg-navy/25 sm:w-12" />
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-secondary sm:text-[13px]">
          Our Approach
        </p>
      </div>

      <h2
        id="approach-heading"
        className="mt-3.5 font-display text-[clamp(2.125rem,4.1vw,3.45rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-navy sm:mt-4"
      >
        From Vision to <span className="text-signal-blue">Reality.</span>
      </h2>

      <p className="mt-3.5 max-w-[470px] text-[15px] font-medium leading-[1.58] text-ink-secondary sm:mt-4 sm:text-[17px]">
        A clear and collaborative process that turns your ideas into impactful
        digital solutions.
      </p>
    </header>
  );
}
