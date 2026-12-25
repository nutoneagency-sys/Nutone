export function ServicesHeader() {
  return (
    <header className="mx-auto flex max-w-[680px] flex-col items-center text-center">
      <div className="inline-flex items-center gap-4">
        <span aria-hidden="true" className="h-px w-10 bg-navy/20 sm:w-14" />
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-secondary sm:text-[13px]">
          Our Services
        </p>
        <span aria-hidden="true" className="h-px w-10 bg-navy/20 sm:w-14" />
      </div>

      <h2
        id="services-heading"
        className="mt-4 font-display text-[clamp(2.125rem,4.4vw,3.65rem)] font-semibold leading-[1.1] tracking-[-0.026em] text-navy sm:mt-5"
      >
        Websites, Apps
        <br />
        &amp; <span className="text-signal-blue">Digital</span> Systems.
      </h2>

      <p className="mt-4 max-w-[540px] text-[15px] font-medium leading-[1.58] text-ink-secondary sm:mt-5 sm:text-[17.5px]">
        From landing pages and Shopify stores to custom web apps and booking
        systems &mdash; UI/UX design is included in every build, with add-ons
        scoped separately.
      </p>
    </header>
  );
}
