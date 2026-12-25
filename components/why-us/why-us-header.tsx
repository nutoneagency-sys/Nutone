export function WhyUsHeader() {
  return (
    <header className="flex max-w-[660px] flex-col items-start text-left">
      <div
        data-why-us-eyebrow=""
        className="inline-flex items-center gap-3.5 sm:gap-4"
      >
        <span
          aria-hidden="true"
          className="h-px w-10 bg-signal-blue/80 sm:w-12"
        />
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-signal-blue sm:text-[13px]">
          Why NUTONE
        </p>
      </div>

      <h2
        id="why-us-heading"
        data-why-us-heading=""
        className="mt-4 font-display text-[clamp(1.85rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-navy sm:mt-5"
      >
        Values &amp; Policies
        <br />
        Built on <span className="text-signal-blue">Clarity.</span>
      </h2>

      <p
        data-why-us-copy=""
        className="mt-4 max-w-[510px] text-[15px] font-medium leading-[1.58] text-ink-secondary sm:mt-5 sm:text-[17.5px]"
      >
        Five core values, clear client policies, and a hybrid approach combining
        digital agency structure with creative studio craft.
      </p>
    </header>
  );
}
