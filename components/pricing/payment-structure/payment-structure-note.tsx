import { FileCheck2 } from "lucide-react";

export interface PaymentStructureNoteProps {
  note: string;
}

export function PaymentStructureNote({ note }: PaymentStructureNoteProps) {
  return (
    <div
      role="note"
      data-pricing-reveal=""
      className="mx-auto mt-14 flex max-w-[820px] flex-col items-center gap-3 border-y border-navy/10 px-4 py-5 text-center sm:mt-16 sm:flex-row sm:justify-center sm:gap-3.5 sm:text-left"
    >
      <FileCheck2
        size={18}
        strokeWidth={1.9}
        aria-hidden="true"
        className="shrink-0 text-signal-blue"
      />
      <p className="text-[14.5px] font-medium leading-[1.6] text-ink-secondary sm:text-[15.5px]">
        {note}
      </p>
    </div>
  );
}
