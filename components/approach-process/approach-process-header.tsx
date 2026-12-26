export function ApproachProcessHeader() {
  return (
    <header
      data-process-header=""
      className="mx-auto flex max-w-[680px] flex-col items-center text-center"
    >
      <div className="inline-flex items-center gap-4 sm:gap-5">
        <span aria-hidden="true" className="h-px w-12 bg-navy/15 sm:w-20" />
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-signal-blue sm:text-[12.5px]">
          Six-Stage Workflow
        </p>
        <span aria-hidden="true" className="h-px w-12 bg-navy/15 sm:w-20" />
      </div>

      <h2
        id="approach-process-heading"
        className="mt-4 font-display text-[clamp(2.15rem,4.7vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-navy sm:mt-5"
      >
        One Core Workflow.
        <br />
        Scalable <span className="text-signal-blue">Execution.</span>
      </h2>

      <p className="mt-4 max-w-[460px] text-[15px] font-medium leading-[1.58] text-ink-secondary sm:mt-5 sm:text-[17px]">
        Every project follows six clear stages. Execution begins only after
        written agreement on scope, price, timeline, and the agreed initial
        payment.
      </p>
    </header>
  );
}
